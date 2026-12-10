import pandas as pd
import numpy as np

customer_segments = pd.read_csv("data/processed/customer_segments.csv")

# Repeat Purchase Behaviour Analysis

customer_segments["Repeat_Customer"] = customer_segments["Frequency"] > 1

repeat_analysis = customer_segments.groupby("Cluster").agg(
    Total_Customers=("CustomerID", "count"),
    Repeat_Customers=("Repeat_Customer", "sum"),
    Average_Frequency=("Frequency", "mean"),
)

repeat_analysis["Repeat_Customer_Percentage"] = (
    repeat_analysis["Repeat_Customers"] / repeat_analysis["Total_Customers"] * 100
).round(2)

print("\n REPEAT PURCHASE ANALYSIS")
print(repeat_analysis)


# print("\n Dataset Shape: ", customer_segments.shape)
# print(customer_segments.head())
# print(customer_segments["Cluster"].value_counts().sort_index())

segment_revenus = (
    customer_segments.groupby("Cluster")
    .agg(
        Customer_Count=("CustomerID", "count"),
        Total_Revenue=("Monetary", "sum"),
        Average_Revenue=("Monetary", "mean"),
        Median_Revenue=("Monetary", "median"),
    )
    .round(2)
)


segment_revenus["Revenue_Percentage"] = (
    segment_revenus["Total_Revenue"] / customer_segments["Monetary"].sum()
) * 100


segment_revenus["Revenue_Percentage"] = segment_revenus["Revenue_Percentage"].round(2)

# print("\n Segment analysis", segment_revenus)
# Average revenue per customer by segment

segment_revenus["Revenue_Per_Customer"] = (
    segment_revenus["Total_Revenue"] / segment_revenus["Customer_Count"]
).round(2)


# print("\n Revenue Per Customer:",segment_revenus[["Revenue_Per_Customer", "Median_Revenue"]])

# Consolidated customer segment profile

segment_profile = (
    customer_segments.groupby("Cluster")
    .agg(
        Customer_Count=("CustomerID", "count"),
        Avg_Recency=("Recency", "mean"),
        Avg_Frequency=("Frequency", "mean"),
        Avg_Monetary=("Monetary", "mean"),
        Median_Monetary=("Monetary", "median"),
    )
    .round(2)
)

segment_profile["Customer_Percentage"] = (
    segment_profile["Customer_Count"] / len(customer_segments) * 100
).round(2)

segment_profile["Total_Revenue"] = segment_revenus["Total_Revenue"]

segment_profile["Revenue_Percentage"] = segment_revenus["Revenue_Percentage"]

# print("\nFINAL CUSTOMER SEGMENT PROFILE:")
# print(segment_profile)
# pd.set_option("display.max_columns", None)
# pd.set_option("display.width", 150)
# print(segment_profile)


# Business recommendations for each segment

segment_recommendations = {
    0: {
        "Segment_Name": "High-Value Customers",
        "Strategy": "Customer Retention and Loyalty Programs",
    },
    1: {
        "Segment_Name": "Inactive / At-Risk Customers",
        "Strategy": "Win-Back Campaigns and Re-engagement Offers",
    },
    2: {
        "Segment_Name": "Regular / Moderate-Value Customers",
        "Strategy": "Cross-Selling and Repeat Purchase Incentives",
    },
}

segment_profile["Segment_Name"] = [
    segment_recommendations[i]["Segment_Name"] for i in segment_profile.index
]

segment_profile["Business_Strategy"] = [
    segment_recommendations[i]["Strategy"] for i in segment_profile.index
]

print(
    "\n Customer Segment Recommendations:",
    segment_profile[
        ["Segment_Name", "Customer_Count", "Revenue_Percentage", "Business_Strategy"]
    ].to_string(),
)

# Export final business intelligence results

segment_profile.to_csv("data/processed/customer_segment_insights.csv", index=True)

print("\n Customer segment insights exported successfully!")


# print("Total customers:", segment_profile["Customer_Count"].sum())
# print("Customers percentage:", segment_profile["Customer_Percentage"].sum())
# print("Revenue percentage:", segment_profile["Revenue_Percentage"].sum())
# print("Missing Values:", segment_profile.isnull().sum())
