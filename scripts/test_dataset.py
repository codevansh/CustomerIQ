import pandas as pd
from pathlib import Path

# # 1. Load original dataset
# df = pd.read_excel("data/raw/Online Retail.xlsx", engine="openpyxl")

# print("Original shape:", df.shape)

# # 2. Remove exact duplicate rows
# df = df.drop_duplicates().copy()

# print("After removing duplicates:", df.shape)

# # 3. Recover missing descriptions
# description_mapping = (
#     df.dropna(subset=["Description"])
#     .groupby("StockCode")["Description"]
#     .agg(lambda x: x.mode().iloc[0])
# )

# missing_mask = df["Description"].isna()

# df.loc[missing_mask, "Description"] = df.loc[missing_mask, "StockCode"].map(
#     description_mapping
# )

# print("Remaining missing descriptions:", df["Description"].isna().sum())

# # 4. Save cleaned dataset
# output_path = Path("data/processed/online_retail_cleaned.csv")
# output_path.parent.mkdir(parents=True, exist_ok=True)

# df.to_csv(output_path, index=False)

# print("Cleaned dataset saved successfully!")
# print("Final shape:", df.shape)
# print("Duplicate rows:", df.duplicated().sum())
# print("\nMissing values:")
# print(df.isnull().sum())


# df = pd.read_csv("data/processed/online_retail_cleaned.csv")

# cancelled = df["InvoiceNo"].astype(str).str.startswith("C")
# negative_quantity = df["Quantity"] < 0
# zero_quantity = df["Quantity"] == 0
# invalid_price = df["UnitPrice"] <= 0

# print("===================")
# print("\n Cancelled Invoices", cancelled.sum())
# print("\n Negative Quantities", negative_quantity.sum())
# print("\n Zero Quantities", zero_quantity.sum())
# print("\n Zero or Negative prices", invalid_price.sum())


# print(
#     "Cancelled invoices wuth negative quantity: ", (cancelled & negative_quantity).sum()
# )


# print(
#     "Negative quantity examples: ",
#     df.loc[negative_quantity, ["InvoiceNo", "StockCode", "Quantity", "UnitPrice"]].head(
#         10
#     ),
# )

# print(
#     "INvalid prices examples: ",
#     df.loc[invalid_price, ["InvoiceNo", "StockCode", "Quantity", "UnitPrice"]].head(10),
# )


df = pd.read_csv("data/processed/online_retail_cleaned.csv")

cancelled = df["InvoiceNo"].astype(str).str.startswith("C")
negative_quantity = df["Quantity"] < 0
invalid_price = df["UnitPrice"] <= 0

# Negative quantities without cancellation marker
other_returns = df[negative_quantity & ~cancelled]

# print("1. NEGATIVE QUANTITIES WITHOUT CANCELLED INVOICE")
# print("Count:", len(other_returns))
# print(
#     other_returns[
#         ["InvoiceNo", "StockCode", "Quantity", "UnitPrice", "CustomerID", "InvoiceDate"]
#     ].head(20)
# )

# # Separate zero and negative prices
# print("\n 2. PRICE VALIDATION")
# print("Zero prices:", (df["UnitPrice"] == 0).sum())
# print("Negative prices:", (df["UnitPrice"] < 0).sum())

# # Check whether zero-price transactions have positive quantities
# zero_price = df[df["UnitPrice"] == 0]

# print(
#     "\n Zero-price records with positive quantity:", (zero_price["Quantity"] > 0).sum()
# )

# print("Zero-price records with negative quantity:", (zero_price["Quantity"] < 0).sum())

# print("\n Zero-price examples:")
# print(
#     zero_price[
#         ["InvoiceNo", "StockCode", "Description", "Quantity", "CustomerID", "Country"]
#     ].head(20)
# )

# # Check overlap between invalid prices and cancellations
# print("\n 3. OVERLAP")
# print("Invalid-price records in cancelled invoices:", (invalid_price & cancelled).sum())

# print(
#     "Invalid-price records with negative quantities:",
#     (invalid_price & negative_quantity).sum(),
# )

# missing_id = df[df["CustomerID"].isna()]
# print(len(missing_id))

# print("negative vlaues", (missing_id["Quantity"] < 0).sum())
# print("postitive vlaues", (missing_id["Quantity"] > 0).sum())

# print("negative prices", (missing_id["UnitPrice"] < 0).sum())
# print("positive prices", (missing_id["UnitPrice"] > 0).sum())
# print("zero prices", (missing_id["UnitPrice"] == 0).sum())

# print(
#     "cancelled invoices: ",
#     missing_id["InvoiceNo"].astype(str).str.startswith("C").sum(),
# )

# print(missing_id["Country"].value_counts().head(10))

# print("Unique customers: ", df["CustomerID"].nunique())
# print("transactions with customer id: ", df["CustomerID"].notna().sum())
# print("missing customer id: ", df["CustomerID"].isna().sum())

valid_purchases = df[
    (~df["InvoiceNo"].astype(str).str.startswith("C"))
    & (df["Quantity"] > 0)
    & (df["UnitPrice"] > 0)
    & (df["CustomerID"].notna())
].copy()

print("total rows", len(valid_purchases))
print("Unique Customers: ", valid_purchases["CustomerID"].nunique())
print(
    "Total revenue: ",
    (valid_purchases["Quantity"] * valid_purchases["UnitPrice"]).sum(),
)

output_path=Path('data/processed/valid_purchases.csv')
valid_purchases.to_csv(output_path,index=False)
print("dataset saved successfully")