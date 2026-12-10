import pandas as pd
import numpy as np
import matplotlib.pyplot as plt
import seaborn as sns

from pathlib import Path
from sklearn.preprocessing import StandardScaler

df = pd.read_csv("data/processed/valid_purchases.csv")

df["InvoiceDate"] = pd.to_datetime(df["InvoiceDate"])
# print(df.shape)
# print(df["CustomerID"].nunique())
# print("Date Range: ", df["InvoiceDate"].min(), "to", df["InvoiceDate"].max())

df["TotalPrice"] = df["Quantity"] * df["UnitPrice"]
# print(df["TotalPrice"].sum())

snapshot_date = df["InvoiceDate"].max() + pd.Timedelta(days=1)
# print(snapshot_date)

# recency --> how many days have passed since a customer's most recent purchase
# frequency --> How often did the customer purchase?
# monetary --> How much money did the customer spend?
# snapshot_date - x.max() --> Calculates the time difference between the reference date and the customer's last purchase.
rfm = (
    df.groupby("CustomerID")
    .agg(
        Recency=("InvoiceDate", lambda x: (snapshot_date - x.max()).days),
        Frequency=("InvoiceNo", "nunique"),
        Monetary=("TotalPrice", "sum"),
    )
    .reset_index()
)
# print("RFM dataset")
# print("Shape", rfm.shape)
# print(rfm.head(10))
# print(rfm[["Recency", "Frequency", "Monetary"]].describe())

# print(rfm["Frequency"].skew())
# print(rfm["Frequency"].quantile([0.90, 0.95, 0.99]))
# print(
#     rfm[["CustomerID", "Frequency", "Monetary"]]
#     .sort_values(by="Frequency", ascending=False)
#     .head(10)
# )

# plt.figure(figsize=(10, 5))
# plt.hist(rfm["Frequency"], bins=50, edgecolor="black")
# plt.title("customer purchase frequency distribution")
# plt.xlabel("No of unique invoices")
# plt.ylabel("No of customers")
# plt.show()

# plt.hist(np.log1p(rfm["Frequency"]), bins=40, edgecolor="black")
# plt.title("Log-Transformed Customer Frequency Distribution")
# plt.xlabel("log(1 + Frequency)")
# plt.ylabel("Number of Customers")

# plt.show()

# print("Frequency skewness:", rfm["Frequency"].skew())

# print("\nFrequency percentiles:")
# print(rfm["Frequency"].quantile([0.90, 0.95, 0.99]))

# print("\nTop 10 customers:")
# print(rfm.nlargest(10, "Frequency")[["CustomerID", "Frequency", "Monetary"]])

# print("Recency:", rfm["Recency"].skew())
# print("Frequency:", rfm["Frequency"].skew())
# print("Monetary:", rfm["Monetary"].skew())


# print("RFM - Recency", rfm["Recency"].describe())
# print("RFM - Monetary", rfm["Monetary"].describe())

# fig, axes = plt.subplots(1, 2, figsize=(14, 5))

# axes[0].hist(rfm["Recency"], bins=40, edgecolor="black")
# axes[0].set_title("Customer Recency Distribution")
# axes[0].set_xlabel("Recency (Days)")
# axes[0].set_ylabel("Number of Customers")

# axes[1].hist(rfm["Monetary"], bins=40, edgecolor="black")
# axes[1].set_title("Customer Monetary Distribution")
# axes[1].set_xlabel("Total Spending (£)")
# axes[1].set_ylabel("Number of Customers")

# plt.tight_layout()
# plt.show()

# based on the graphs this is what the output is:
# A. Recency
# - Mean: 92.54 days
# - Median: 51 days
# - Maximum: 374 days
# - Skewness: 1.246
# Recency is positively skewed, but its skewness is much lower than the other two features.

# Decision: Keep Recency unchanged for now.
# B. Frequency
# - Mean: 4.27 orders
# - Median: 2 orders
# - Maximum: 209 orders
# - Skewness: 12.067
# A small number of customers place significantly more orders than the majority.

# Decision: Apply logarithmic transformation.
# C. Monetary
# - Mean: 2,048.69
# - Median: 668.57
# - Maximum: 280,206.02
# - Skewness: 19.339
# This is our most heavily skewed feature.

# The maximum customer spending is approximately 420 times the median spending.

# Decision: Apply logarithmic transformation


rfm_model = rfm.copy()
rfm_model["Frequency"] = np.log1p(rfm_model["Frequency"])
rfm_model["Monetary"] = np.log1p(rfm_model["Monetary"])
# print("\n SKEWNESS AFTER TRANSFORMATION")
# print("\n Recency", rfm_model["Recency"].skew())
# print("\n Frequency", rfm_model["Frequency"].skew())
# print("\n Monetary", rfm_model["Monetary"].skew())

scaler = StandardScaler()
features = ["Recency", "Frequency", "Monetary"]
rfm_scaled = rfm_model.copy()
rfm_scaled[features] = scaler.fit_transform(rfm_model[features])
# print("\n Scaled RFM Data", rfm_scaled[features])
# print("\n mean rfm score: \n", rfm_scaled[features].mean().round(3))
# print("\n sd rfm score: \n", rfm_scaled[features].std().round(3))

# plt.figure(figsize=(14, 5))
# for i, col in enumerate(features, 1):
#     plt.subplot(1, 3, i)
#     sns.histplot(rfm[col], bins=40, kde=True)
#     plt.title(f"{col} Distribution")
#     plt.xlabel(col)
# plt.tight_layout()
# plt.show()

correlation = rfm[features].corr()
# print(correlation.round(3))
# plt.figure(figsize=(7, 5))

# sns.heatmap(correlation, annot=True, cmap="coolwarm", fmt=".2f")

# plt.title("RFM Feature Correlation")
# plt.tight_layout()
# plt.show()


top_customers = rfm.sort_values(by="Monetary", ascending=False).head(10)
# print(top_customers[["CustomerID", "Monetary", "Frequency", "Recency"]])

total_revenue = rfm["Monetary"].sum()
top_10_revenue = top_customers["Monetary"].sum()
# print(round(total_revenue, 2))
# print(round(top_10_revenue, 2))
# print("Contribution:", round((top_10_revenue / total_revenue) * 100, 2), "%")


# Pareto Analysis
customer_revenue = rfm.sort_values(by="Monetary", ascending=False).copy()
customer_revenue["CumulativeRevenue"] = customer_revenue["Monetary"].cumsum()
customer_revenue["CumulativePercentage"] = (
    customer_revenue["CumulativeRevenue"] / customer_revenue["Monetary"].sum()
) * 100

customers_for_80 = (customer_revenue["CumulativePercentage"] < 80).sum() + 1

customer_percentage = (customers_for_80 / len(customer_revenue)) * 100

# print("\nPARETO ANALYSIS")
# print("Customers generating 80% revenue:", customers_for_80)
# print("Percentage of customer base:", round(customer_percentage, 2), "%")  # --> 26.05%


rfm_quartiles = rfm.copy()
rfm_quartiles["R_Quartile"] = pd.qcut(rfm_quartiles["Recency"], 4, labels=[4, 3, 2, 1])
rfm_quartiles["F_Quartile"] = pd.qcut(
    rfm_quartiles["Frequency"].rank(method="first"), 4, labels=[4, 3, 2, 1]
)
rfm_quartiles["M_Quartile"] = pd.qcut(
    rfm_quartiles["Monetary"].rank(method="first"), 4, labels=[4, 3, 2, 1]
)

# for col in ["R_Quartile", "F_Quartile", "M_Quartile"]:
# print(f"\n{col}")
# print(rfm_quartiles[col].value_counts().sort_index())

# Combined RFM Score

rfm_quartiles["RFM_Score"] = (
    rfm_quartiles["R_Quartile"].astype(int).astype(str)
    + rfm_quartiles["F_Quartile"].astype(int).astype(str)
    + rfm_quartiles["M_Quartile"].astype(int).astype(str)
)

# print(rfm_quartiles["RFM_Score"].value_counts().head(10))
# print(rfm_quartiles["RFM_Score"].nunique())
# print(rfm_quartiles["RFM_Score"].value_counts().describe())


rfm.to_csv("data/processed/rfm_customer_features.csv", index=False)
rfm_model.to_csv("data/processed/rfm_log_transformed.csv", index=False)
rfm_scaled.to_csv("data/processed/rfm_scaled.csv", index=False)
print("Datasets saved successfully")