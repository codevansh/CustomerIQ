import pandas as pd
import numpy as np

df = pd.read_excel("data/raw/Online Retail.xlsx")
# print(df.shape)
# print("missing values:", df.isnull().sum())
# print("duplicated records:", df.duplicated().sum())

# Step1: remove exact duplicates
df_clean = df.drop_duplicates()
print(len(df_clean))

# Step2: remove cancelled invoices
df_clean = df_clean[~df_clean["InvoiceNo"].astype(str).str.startswith("C")]
print("after removing cancellations: ", len(df_clean))

# Step3: remove invalid quantites
df_clean = df_clean[df_clean["Quantity"] > 0]
print("after removing invalid quantities:  ", len(df_clean))

# Step4: remove invalid prices
df_clean = df_clean[df_clean["UnitPrice"] > 0]
print("After removing invalid prices:", len(df_clean))

# Step 5: Remove transactions without CustomerID
df_clean = df_clean[df_clean["CustomerID"].notna()]
print("After removing missing CustomerIDs:", len(df_clean))
