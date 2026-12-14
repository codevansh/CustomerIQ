import pandas as pd

from pathlib import Path
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from fastapi import FastAPI, HTTPException

BASE_DIR = Path(__file__).resolve().parents[2]
CUSTOMER_DATA_PATH = BASE_DIR / "data" / "processed" / "customer_segments.csv"
INSIGHTS_DATA_PATH = BASE_DIR / "data" / "processed" / "customer_segment_insights.csv"

app = FastAPI(
    title="CustomerIQ API",
    description="Customer Intelligence and Segmentation System",
    version="1.0.0",
)


app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173", "https://customer-iq-steel.vercel.app"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

customer_data = pd.read_csv(CUSTOMER_DATA_PATH)


@app.get("/")
def health_check():
    return {"status": "healthy", "msg": "Customer Intelligence and Segmentation System"}


@app.get("/api/overview")
def get_overview():
    # customer_data = pd.read_csv(CUSTOMER_DATA_PATH)

    total_customers = customer_data["CustomerID"].nunique()
    total_revenue = customer_data["Monetary"].sum()
    total_segments = customer_data["Cluster"].nunique()

    average_recency = customer_data["Recency"].mean()
    average_frequency = customer_data["Frequency"].mean()

    return {
        "total_customers": int(total_customers),
        "total_revenue": round(float(total_revenue), 2),
        "average_recency": round(float(average_recency), 2),
        "average_frequency": round(float(average_frequency), 2),
        "total_segments": int(total_segments),
    }


@app.get("/api/segments")
def segments():
    # customer_data = pd.read_csv(CUSTOMER_DATA_PATH)
    segment_profile = (
        customer_data.groupby("Cluster")
        .agg(
            customer_count=("CustomerID", "count"),
            avg_recency=("Recency", "mean"),
            avg_frequency=("Frequency", "mean"),
            average_monetary=("Monetary", "mean"),
            median_monetary=("Monetary", "median"),
        )
        .round(2)
        .reset_index()
    )

    total_customers = len(customer_data)

    segment_profile["customer_percentage"] = (
        segment_profile["customer_count"] / total_customers * 100
    ).round(2)

    segment_names = {
        0: "High-Value Customers",
        1: "Inactive / At-Risk Customers",
        2: "Regular / Moderate-Value Customers",
    }

    segment_profile["segment_name"] = segment_profile["Cluster"].map(segment_names)

    return segment_profile.to_dict(orient="records")


@app.get("/api/revenue")
def revenue():
    revenue_analysis = (
        customer_data.groupby("Cluster")
        .agg(
            total_revenue=("Monetary", "sum"),
            avg_revenue=("Monetary", "mean"),
            customer_count=("CustomerID", "count"),
        )
        .round(2)
        .reset_index()
    )

    overall_revenue = customer_data["Monetary"].sum()
    revenue_analysis["revenue_percentage"] = (
        revenue_analysis["total_revenue"] / overall_revenue * 100
    ).round(2)

    return revenue_analysis.to_dict(orient="records")


@app.get("/api/customers/{customer_id}")
def customer(customer_id: int):
    customer = customer_data[customer_data["CustomerID"] == customer_id]
    if customer.empty:
        raise HTTPException(status_code=404, detail="Customer not found")
    customer = customer.iloc[0]

    segment_name = {
        0: "High Values Customers",
        1: "Inactive / At Risk Customers",
        2: "Regular / Moderate-Values customers",
    }

    strategies = {
        0: "Customer Retention and Loyality Programs",
        1: "Win-Back Campaigns and Re-engagement Offers",
        2: "Cross-Selling and Repeat Purchase Incentives",
    }

    cluster = int(customer["Cluster"])

    return {
        "cluster": cluster,
        "customer_id": int(customer["CustomerID"]),
        "recency": int(customer["Recency"]),
        "frequency": int(customer["Frequency"]),
        "monetary": round(float(customer["Monetary"]), 2),
        "segment_name": segment_name[cluster],
        "recommended_strategy": strategies[cluster],
    }


@app.get("/api/recommendations")
def recommendation():
    segment_counts = customer_data.groupby("Cluster").size().to_dict()

    recommendations = {
        0: {
            "segment_name": "High-Value Customers",
            "strategy": "Customer Retention and Loyalty Programs",
            "objective": "Retain valuable customers and strengthen loyalty.",
        },
        1: {
            "segment_name": "Inactive / At-Risk Customers",
            "strategy": "Win-Back Campaigns and Re-engagement Offers",
            "objective": "Encourage inactive customers to purchase again.",
        },
        2: {
            "segment_name": "Regular / Moderate-Value Customers",
            "strategy": "Cross-Selling and Repeat Purchase Incentives",
            "objective": "Increase purchase frequency and customer spending.",
        },
    }

    result = []

    for cluster, details in recommendations.items():
        result.append(
            {
                "cluster": cluster,
                "customer_count": int(segment_counts.get(cluster, 0)),
                **details,
            }
        )

    return result
