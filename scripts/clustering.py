import pandas as pd
import numpy as np
import matplotlib.pyplot as plt

from sklearn.cluster import KMeans
from sklearn.metrics import silhouette_score, silhouette_samples
from sklearn.decomposition import PCA

from sklearn.cluster import AgglomerativeClustering
from scipy.cluster.hierarchy import linkage, dendrogram

rfm_scaled = pd.read_csv("data/processed/rfm_scaled.csv")

features = ["Recency", "Frequency", "Monetary"]
X = rfm_scaled[features]

inertia = []
silhouette_scores = []
k_values = range(2, 11)

for k in k_values:
    kmeans = KMeans(n_clusters=k, random_state=42, n_init=10)
    labels = kmeans.fit_predict(X)
    inertia.append(kmeans.inertia_)
    silhouette_scores.append(silhouette_score(X, labels))

results = pd.DataFrame(
    {"K": list(k_values), "Inertia": inertia, "Silhoutte Score": silhouette_scores}
)

# print(results)

# plt.figure(figsize=(12, 5))

# plt.subplot(1, 2, 1)
# plt.plot(results["K"], results["Inertia"], marker="o")
# plt.xlabel("Number of Clusters")
# plt.ylabel("Inertia")
# plt.title("Elbow Method")

# plt.subplot(1, 2, 2)
# plt.plot(results["K"], results["Silhoutte Score"], marker="o")
# plt.xlabel("Number of Clusters")
# plt.ylabel("Silhouette Score")
# plt.title("Silhouette Analysis")

# plt.tight_layout()
# plt.show()


final_kmeans = KMeans(n_clusters=3, random_state=42, n_init=10)
rfm_scaled["Cluster"] = final_kmeans.fit_predict(X)
score = silhouette_score(X, rfm_scaled["Cluster"])

# print("\n Final KMeans Silhouette Score:", score)
# print("\n Cluster Distribution:", rfm_scaled["Cluster"].value_counts().sort_index())

rfm_original = pd.read_csv("data/processed/rfm_customer_features.csv")
rfm_original["Cluster"] = rfm_scaled["Cluster"]

cluster_summary = (
    rfm_original.groupby("Cluster")
    .agg(
        Customer_Count=("CustomerID", "count"),
        Avg_Recency=("Recency", "mean"),
        Avg_Frequency=("Frequency", "mean"),
        Avg_Monetary=("Monetary", "mean"),
    )
    .round(2)
)

# print("\n Cluster RFM Summary:", cluster_summary)


cluster_medians = (
    rfm_original.groupby("Cluster")
    .agg(
        Median_Recency=("Recency", "median"),
        Median_Frequency=("Frequency", "median"),
        Median_Monetary=("Monetary", "median"),
    )
    .round(2)
)


# print("\n Cluster Median Summary:", cluster_medians)


cluster_distribution = (
    rfm_original["Cluster"].value_counts().sort_index().to_frame("Customer_Count")
)

cluster_distribution["Percentage"] = (
    cluster_distribution["Customer_Count"] / len(rfm_original) * 100
).round(2)

# print("\n Cluster Distribution", cluster_distribution)

pca = PCA(n_components=2)
X_pca = pca.fit_transform(X)

pca_df = pd.DataFrame(X_pca, columns=["PC1", "PC2"])
pca_df["Cluster"] = rfm_scaled["Cluster"]
# print("Explained Variance Ratio:", pca.explained_variance_ratio_)
# print("Total Explained Variance:", pca.explained_variance_ratio_.sum())


# plt.figure(figsize=(10, 7))

# for cluster in sorted(pca_df["Cluster"].unique()):
#     cluster_data = pca_df[pca_df["Cluster"] == cluster]

#     plt.scatter(
#         cluster_data["PC1"], cluster_data["PC2"], label=f"Cluster {cluster}", alpha=0.5
#     )

# plt.xlabel("PC 1")
# plt.ylabel("PC 2")
# plt.title("Customer Segmentation using K-Means and PCA")
# plt.legend()
# plt.show()

rfm_final = rfm_original.copy()
rfm_final["Cluster"] = rfm_scaled["Cluster"].values
rfm_final.to_csv("data/processed/customer_segments.csv", index=False)
# print("\n Dataset for customer segmentation stored successfully")

sample_silhouette_values = silhouette_samples(X, rfm_scaled["Cluster"])
y_lower = 10
for i in range(3):
    cluster_values = sample_silhouette_values[rfm_scaled["Cluster"] == i]
    # print(f"Cluster {i} Average Silhouette Score:", round(cluster_values.mean(), 4))

# Identify customers with negative silhouette scores

negative_mask = sample_silhouette_values < 0
negative_customers = rfm_original.loc[negative_mask].copy()
negative_customers["Cluster"] = rfm_scaled.loc[negative_mask, "Cluster"].values
negative_customers["Silhouette_Score"] = sample_silhouette_values[negative_mask]

# print("\n Customers with Negative Silhouette Scores:", len(negative_customers))

# print(
#     "\n Percentage of Negative Scores:",
#     round(len(negative_customers) / len(X) * 100, 2),
#     "%",
# )

# print("\n Sample Negative Customers:",negative_customers.head(10))


negative_X = X.loc[negative_mask]
distances = final_kmeans.transform(negative_X)
distance_df = pd.DataFrame(
    distances,
    columns=["Distance_C0", "Distance_C1", "Distance_C2"],
    index=negative_X.index,
)

negative_customers["Nearest_Cluster"] = distances.argmin(axis=1)
negative_customers["Current_Cluster"] = negative_customers["Cluster"]

# print("\n Negative Customers with Nearest Cluster:")
# print(
#     negative_customers[
#         [
#             "CustomerID",
#             "Recency",
#             "Frequency",
#             "Monetary",
#             "Current_Cluster",
#             "Nearest_Cluster",
#             "Silhouette_Score",
#         ]
#     ]
# )


plt.figure(figsize=(10, 6))
plt.hist(sample_silhouette_values, bins=30, edgecolor="black")
plt.axvline(x=score, color="red", linestyle="--", label=f"Avg:{score:.3f}")
plt.title("Distribution of Customer Silhouette Scores")
plt.xlabel("Silhouette Score")
plt.ylabel("Number of Customers")
plt.legend()
plt.grid(axis="y", alpha=0.3)
plt.show()


# Compare silhouette score distributions across clusters

cluster_silhouette_values = []

for i in range(3):
    values = sample_silhouette_values[rfm_scaled["Cluster"] == i]
    cluster_silhouette_values.append(values)


plt.figure(figsize=(9, 6))

plt.boxplot(
    cluster_silhouette_values,
    tick_labels=["Cluster 0", "Cluster 1", "Cluster 2"],
    showmeans=True,
)

plt.title("Silhouette Score Distribution by Cluster")
plt.xlabel("Customer Segments")
plt.ylabel("Silhouette Score")

plt.grid(axis="y", alpha=0.3)

plt.show()


# for i in range(3):
#     cluster_values = sample_silhouette_values[rfm_scaled["Cluster"] == i]
#     cluster_values.sort()
#     size_cluster = len(cluster_values)
#     y_upper = y_lower + size_cluster
#     plt.fill_between(np.arange(y_lower, y_upper), 0, cluster_values)
#     y_lower = y_upper + 10

# plt.axvline(x=score, linestyle="--")
# plt.title("Silhouette Plot for K-Means Clustering")
# plt.xlabel("Silhouette Coefficient")
# plt.ylabel("Cluster")

# plt.show()


# print("\n AGGLOMERATIVE CLUSTERING -->")

# for k in [2, 3, 4]:
#     model = AgglomerativeClustering(n_clusters=k, linkage="ward")
#     labels = model.fit_predict(X)
#     score = silhouette_score(X, labels)
#     print(f"K = {k}, Silhouette Score = {score:.4f}")

# model = AgglomerativeClustering(n_clusters=3, linkage="ward")
# agglomerative_score = silhouette_score(X, labels)
# print("Agglomerative Silhouette Score:", agglomerative_score)
# print(pd.Series(labels).value_counts().sort_index())

# rfm_original["Agglomerative_Cluster"] = labels

# agg_summary = (
#     rfm_original.groupby("Agglomerative_Cluster")
#     .agg(
#         Customer_Count=("CustomerID", "count"),
#         Avg_Recency=("Recency", "mean"),
#         Avg_Frequency=("Frequency", "mean"),
#         Avg_Monetary=("Monetary", "mean"),
#     )
#     .round(2)
# )

# # print(agg_summary)

# # Z = linkage(X, method="ward")

# # plt.figure(figsize=(15, 7))
# # dendrogram(Z, truncate_mode="lastp", p=30)
# # plt.title("Customer heiarchical clustering dendogram")
# # plt.xlabel("customers")
# # plt.ylabel("euclidean distance")
# # plt.show()


# print("\n DBSCAN ALGORITHM -->")
# from sklearn.cluster import DBSCAN

# dbscan = DBSCAN(eps=0.5, min_samples=5)
# dbscan_labels = dbscan.fit_predict(X)
# # print(pd.Series(dbscan_labels).value_counts().sort_index())

# # for eps_value in [0.3, 0.5, 0.7]:
# #     model = DBSCAN(eps=eps_value, min_samples=5)
# #     labels = model.fit_predict(X)
# #     clusters = len(set(labels)) - (1 if -1 in labels else 0)
# #     noise = list(labels).count(-1)
# #     print(f"eps={eps_value} | " f"Clusters={clusters} | " f"Noise Points={noise}")

# # for min_samples_value in [5, 10, 15]:
# #     model = DBSCAN(eps=0.5, min_samples=min_samples_value)
# #     labels = model.fit_predict(X)
# #     clusters = len(set(labels)) - (1 if -1 in labels else 0)
# #     noise = list(labels).count(-1)
#     # print(
#     #     f"Min Samples={min_samples_value} | "
#     #     f"Clusters={clusters} | "
#     #     f"Noise Points={noise}"
#     # )

# # rfm_original["DBSCAN_Cluster"] = dbscan_labels

# # dbscan_summary = (
# #     rfm_original.groupby("DBSCAN_Cluster")
# #     .agg(
# #         Customer_Count=("CustomerID", "count"),
# #         Avg_Recency=("Recency", "mean"),
# #         Avg_Frequency=("Frequency", "mean"),
# #         Avg_Monetary=("Monetary", "mean"),
# #     )
# #     .round(2)
# # )

# # print(dbscan_summary)


# mask = dbscan_labels != -1

# X_clustered = X[mask]
# labels_clustered = dbscan_labels[mask]

# score = silhouette_score(X_clustered, labels_clustered)

# print("DBSCAN Silhouette Score:", score)
