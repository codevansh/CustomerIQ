# CustomerIQ – Customer Intelligence & Segmentation System

An end-to-end customer intelligence and segmentation system that leverages RFM analysis and K-Means clustering to identify distinct customer groups, understand purchasing behaviour, analyse revenue contributions, and generate actionable business insights.

**Live Demo: ** https://customer-iq-steel.vercel.app/

## 1. Project Overview

CustomerIQ is a data-driven customer intelligence and segmentation system developed to analyse historical customer purchasing behaviour and identify meaningful customer segments.

The system uses **RFM (Recency, Frequency, Monetary) analysis** combined with the **K-Means clustering algorithm** to group customers based on their transaction history.

The resulting customer segments are integrated into a full-stack application featuring a FastAPI backend and an interactive React dashboard.

CustomerIQ helps businesses understand their customer base, identify high-value customers, recognise inactive or at-risk customers, and make more informed customer-retention and marketing decisions.

## 2. Problem Statement

Businesses often deal with thousands of customers, but not every customer contributes equally to their overall revenue.

Customer purchasing behaviour varies significantly:

- Some customers purchase frequently and contribute a significant portion of business revenue.
- Some customers make occasional purchases and contribute moderate revenue.
- Some customers gradually become inactive, potentially resulting in lost business opportunities.

Without proper customer segmentation, identifying these behavioural patterns and developing targeted marketing strategies becomes challenging.

CustomerIQ addresses this problem by analysing historical transaction data, grouping customers according to their purchasing behaviour, and providing business-oriented insights through an interactive dashboard.

## 3. Project Objectives

The primary objectives of CustomerIQ are:

- Analyse historical customer transaction data.
- Understand customer purchasing behaviour using RFM analysis.
- Apply unsupervised machine learning to identify distinct customer segments.
- Evaluate different clustering approaches and select an appropriate model.
- Identify high-value, regular, and inactive/at-risk customers.
- Analyse customer-level and segment-level revenue contributions.
- Present analytical findings through an interactive web dashboard.

## 4. Key Features

- **Customer Segmentation:** Groups customers into distinct segments using K-Means clustering.
  
- **RFM Analysis:** Evaluates customers based on Recency, Frequency, and Monetary value.
  
- **Customer Intelligence:** Identifies high-value, regular, and inactive/at-risk customer groups.
  
- **Revenue Analytics:** Analyses revenue distribution and customer contributions across different segments.
  
- **Interactive Dashboard:** Provides visual representations of customer behaviour and business performance.
  
- **Customer Explorer:** Enables individual customer-level exploration and analysis.
  
- **Business Insights:** Helps identify customer-retention opportunities and revenue concentration patterns.

## 5. Tech Stack

| Category              | Technologies       |
| --------------------- | ------------------ |
| Programming Languages | Python, JavaScript |
| Machine Learning      | Scikit-learn       |
| Data Processing       | Pandas, NumPy      |
| Backend               | FastAPI            |
| Frontend              | React              |
| Styling               | Tailwind CSS       |
| Data Visualization    | Recharts           |
| Development Tools     | VS Code, Git       |

## 6. Dataset

CustomerIQ uses the **Online Retail Dataset** obtained from the UCI Machine Learning Repository.

**Dataset Source:** https://archive.ics.uci.edu/dataset/352/online+retail

The dataset contains historical transaction records from a UK-based online retail business.

### Dataset Information

| Attribute                 | Details                       |
| ------------------------- | ----------------------------- |
| Original Records          | 541,909                       |
| Original Features         | 8                             |
| Dataset Format            | Excel (.xlsx)                 |
| Transaction Period        | December 2010 – December 2011 |
| Unique Customers Analysed | 4,338                         |

### Important Dataset Features

| Feature     | Description                                |
| ----------- | ------------------------------------------ |
| InvoiceNo   | Unique invoice number for each transaction |
| StockCode   | Product identification code                |
| Description | Product description                        |
| Quantity    | Number of products purchased               |
| InvoiceDate | Date and time of transaction               |
| UnitPrice   | Price per unit                             |
| CustomerID  | Unique customer identification number      |
| Country     | Customer's country                         |

## 7. Data Preprocessing

Before performing customer segmentation, the raw transaction data underwent several preprocessing operations to ensure data quality and consistency.

The following operations were performed:

1. **Duplicate Removal:** Removed duplicate transaction records.
   
3. **Cancellation Filtering:** Excluded cancelled transactions identified through invoice numbers.
   
4. **Invalid Quantity Removal:** Removed transactions with non-positive quantities.
   
5. **Invalid Price Removal:** Removed transactions with non-positive unit prices.
   
6. **Missing CustomerID Removal:** Excluded transactions without a valid customer identifier because they could not be reliably associated with individual customers.

### Data Cleaning Summary

| Processing Stage                 | Remaining Records |
| -------------------------------- | ----------------: |
| Original Dataset                 |           541,909 |
| After Duplicate Removal          |           536,641 |
| After Cancellation Filtering     |           527,390 |
| After Invalid Quantity Removal   |           526,054 |
| After Invalid Price Removal      |           524,878 |
| After Missing CustomerID Removal |           392,692 |

The final cleaned transaction dataset contained **392,692** valid purchase records belonging to 4,338 unique customers.

### Why were only 4,338 customers used?

The original dataset contains transaction-level records rather than one record per customer.

Customer segmentation requires customer-level purchasing information. Therefore, transactions without a valid CustomerID were excluded, and the remaining transactions were aggregated to generate customer-level RFM features.

Consequently, the final segmentation was performed on 4,338 identifiable customers rather than on individual transaction records.

## 8. Exploratory Data Analysis (EDA)

Exploratory Data Analysis was performed to understand customer purchasing patterns, examine the distribution of RFM metrics, and identify revenue concentration.

### RFM Analysis

RFM analysis evaluates customer behaviour using three important metrics:

- **Recency (R):** Number of days since the customer's most recent purchase. Lower values indicate more recent activity.
- **Frequency (F):** Number of distinct purchases made by the customer.
- **Monetary (M):** Total monetary value of purchases made by the customer.

The RFM values were calculated using the cleaned transaction data.

The analysis used **10 December 2011** as the reference date for calculating customer recency.

### RFM Statistical Summary

| Metric    |     Mean | Median | Skewness |
| --------- | -------: | -----: | -------: |
| Recency   |    92.54 |     51 |     1.25 |
| Frequency |     4.27 |      2 |    12.07 |
| Monetary  | 2,048.69 | 668.57 |    19.34 |

The analysis revealed positively skewed distributions, particularly for Frequency and Monetary values, indicating that a relatively small proportion of customers had significantly higher purchase frequency and spending.

Logarithmic transformations were explored to understand and reduce the skewness of the RFM distributions.

### RFM Combination Analysis

The exploratory analysis identified the following patterns:

| Metric                             | Value |
| ---------------------------------- | ----: |
| Total Customers                    | 4,338 |
| Unique RFM Combinations            |    62 |
| Average Customers per Combination  | 69.97 |
| Median Customers per Combination   |    51 |
| Minimum Customers in a Combination |     1 |
| Maximum Customers in a Combination |   489 |

These combinations represent recurring RFM value patterns and are distinct from the final K-Means clusters.

### Revenue Concentration Analysis

The Pareto analysis revealed that approximately **26.05%** of customers contributed **80%** of the total revenue.

This finding highlights the concentration of revenue among a relatively small group of customers and demonstrates the importance of identifying and retaining high-value customers.

## 9. Feature Engineering and Scaling

After calculating the RFM metrics, a customer-level feature dataset was prepared for clustering.

The three selected features were:

- Recency
- Frequency
- Monetary

The RFM features exhibited different numerical scales and distributions.

To ensure that the features contributed comparably during distance-based clustering, StandardScaler from Scikit-learn was applied.

The scaled RFM dataset was then used as input to the clustering algorithms.

## 10. Machine Learning Methodology

CustomerIQ uses unsupervised machine learning to identify customer groups without requiring predefined customer labels.

Three clustering approaches were explored:

- K-Means Clustering
- Agglomerative Clustering
- DBSCAN

### Model Comparison

The clustering approaches were evaluated using the Silhouette Score.

| Algorithm                | Silhouette Score |
| ------------------------ | ---------------: |
| K-Means (k = 3)          |           0.4157 |
| Agglomerative Clustering |           0.4013 |
| DBSCAN                   |           0.3268 |

K-Means achieved the highest silhouette score among the tested approaches.

### Why K-Means?

K-Means was selected as the final clustering algorithm because:

- It achieved the highest silhouette score among the tested clustering approaches.
- It produced three interpretable customer segments.
- It provided a suitable balance between cluster separation and practical business interpretation.
- Its results could be translated into meaningful customer-retention and marketing insights.

### Selecting the Number of Clusters

Different values of K were evaluated, ranging from 2 to 10.
The Silhouette Score was used to compare the clustering quality across these configurations.
The best-performing configuration was:

**K-Means with K = 3**

Final Silhouette Score: **0.4157**

The final model was used to generate three customer segments.

## 11. Customer Segmentation Results

The final K-Means model identified three distinct customer segments among the 4,338 customers.

### Segment 1: High-Value Customers

| Metric                 |      Value |
| ---------------------- | ---------: |
| Cluster                |          0 |
| Customers              |      1,320 |
| Customer Percentage    |     30.43% |
| Average Recency        | 30.10 days |
| Average Frequency      |       9.84 |
| Average Monetary Value |   5,492.04 |
| Revenue Contribution   |     81.57% |

**Interpretation:**

These customers purchase frequently, have relatively recent purchase activity, and contribute the majority of the business's revenue.

**Business Recommendation:**

- Introduce customer loyalty programmes.
- Offer exclusive rewards and personalised promotions.
- Focus on long-term customer retention.
- Encourage continued engagement through targeted marketing.

### Segment 2: Inactive / At-Risk Customers

| Metric                 |       Value |
| ---------------------- | ----------: |
| Cluster                |           1 |
| Customers              |         981 |
| Customer Percentage    |      22.61% |
| Average Recency        | 255.11 days |
| Average Frequency      |        1.39 |
| Average Monetary Value |      397.17 |
| Revenue Contribution   |       4.38% |

**Interpretation:**

These customers have not purchased recently and generally exhibit lower purchase frequency and monetary contribution.

**Business Recommendation:**

- Develop targeted re-engagement campaigns.
- Introduce personalised discounts and incentives.
- Identify opportunities to encourage repeat purchases.
- Monitor customer inactivity to reduce potential customer loss.

### Segment 3: Regular / Moderate-Value Customers

| Metric                 |      Value |
| ---------------------- | ---------: |
| Cluster                |          2 |
| Customers              |      2,037 |
| Customer Percentage    |     46.96% |
| Average Recency        | 54.70 days |
| Average Frequency      |       2.05 |
| Average Monetary Value |     612.71 |
| Revenue Contribution   |     14.04% |

**Interpretation:**

These customers demonstrate moderate purchasing activity and contribute a smaller proportion of total revenue compared with the high-value segment.

**Business Recommendation:**

- Encourage repeat purchases.
- Introduce cross-selling and upselling opportunities.
- Provide personalised product recommendations.
- Develop strategies to increase purchase frequency and customer value.

### Overall Segment Distribution

| Customer Segment         | Customers | Revenue Contribution |
| ------------------------ | --------: | -------------------: |
| High-Value               |     1,320 |               81.57% |
| Inactive / At-Risk       |       981 |                4.38% |
| Regular / Moderate-Value |     2,037 |               14.04% |
| **Total**                | **4,338** |           **99.99%** |

The slight difference from 100% is due to rounding.

### Key Business Insight

One of the most important findings is that approximately 30.43% of customers contribute 81.57% of total revenue.

This demonstrates how customer segmentation can help businesses identify their most valuable customers and prioritise customer-retention strategies.

## 12. System Architecture

CustomerIQ follows a modular architecture consisting of a data processing and machine learning pipeline, a FastAPI backend, and a React frontend.

### System Workflow

```mermaid
flowchart TD
    A["UCI Online Retail Dataset"] --> B["Data Cleaning and Preprocessing"]
    B --> C["RFM Feature Engineering"]
    C --> D["Feature Scaling"]
    D --> E["K-Means Clustering"]
    E --> F["Customer Segments and Insights"]
    F --> G["Processed Data and Results"]
    G --> H["FastAPI Backend"]
    H --> I["REST API Endpoints"]
    I --> J["React Frontend"]
    J --> K["Interactive CustomerIQ Dashboard"]
```

### Architecture Components

**1. Data Processing and Machine Learning**

Python-based scripts handle data cleaning, feature engineering, clustering, and customer insight generation.

**2. Backend**

FastAPI provides REST API endpoints to serve customer statistics, revenue information, and segmentation results.

**3. Frontend**

React provides the user interface and communicates with the backend to retrieve and display analytical information.

**4. Visualization**

Recharts is used to present customer segmentation and revenue-related insights through interactive visualizations.

## 13. Project Structure

The repository is organised into separate directories for data processing, backend development, frontend development, and machine learning scripts.

```text
CustomerIQ/
│
├── backend/
│   ├── app/
│   └── requirements.txt
│
├── data/
│   ├── processed/
│   └── raw/
│
├── frontend/
│   ├── public/
│   ├── src/
│   ├── package.json
│   ├── package-lock.json
│   ├── index.html
│   └── vite.config.js
│
├── output/
│   ├── customer-explorer.png
│   ├── overview.png
│   ├── revenue.png
│   ├── revenue2.png
│   └── segments.png
│
├── scripts/
│   ├── clustering.py
│   ├── data_audit.py
│   ├── feature_engineering.py
│   ├── insights.py
│   └── test_dataset.py
│
└── README.md
```

## 14. Installation and Setup

Follow these instructions to run CustomerIQ locally.

### Prerequisites

Make sure the following are installed:

- Python
- Node.js and npm
- Git

### Step 1: Clone the Repository

```bash
git clone https://github.com/codevansh/CustomerIQ.git
cd CustomerIQ
```

### Step 2: Backend Setup

Navigate to the backend directory:

```bash
cd backend
```

Install the required Python dependencies:

```bash
pip install -r requirements.txt
```

Start the FastAPI development server:

```bash
python -m uvicorn app.main:app --reload
```

The backend server will be available at:

http://127.0.0.1:8000

Interactive API documentation:

http://127.0.0.1:8000/docs

### Step 3: Frontend Setup

Open another terminal from the project root and navigate to the frontend directory:

```bash
cd frontend
```

Install the frontend dependencies:

```bash
npm install
```

Start the React development server:

```bash
npm run dev
```

Open the local URL displayed in your terminal to access the CustomerIQ dashboard.

## 15. Dashboard Screenshots

The CustomerIQ dashboard provides a visual representation of customer intelligence and business performance.

Add screenshots of the following pages:

### Overview Dashboard

![CustomerIQ Overview](output/overview.png)

### Customer Segmentation

![Customer Segments](output/segments.png)

### Revenue Analytics

![Revenue Analytics](output/revenue.png)
![Revenue Analytics](output/revenue2.png)

### Customer Explorer

![Customer Explorer](output/customer-explorer.png)


## 16. Future Improvements

Potential improvements and extensions include:

- **Customer Churn Prediction:** Integrate supervised machine learning models to predict customers who are likely to stop purchasing.
  
- **Customer Lifetime Value (CLV):** Estimate the potential long-term monetary value of individual customers.
  
- **Real-Time Data Integration:** Incorporate continuously updated transaction data for more dynamic customer segmentation.
  
- **Personalised Recommendations:** Develop recommendation strategies based on customer purchasing behaviour.
  
- **Advanced Segmentation:** Explore additional clustering algorithms and customer behavioural features to improve segmentation.

## 17. Limitations

- The analysis is based on historical transaction data from the provided retail dataset.
- Only customers with valid CustomerIDs are included in the final segmentation.
- The final model uses three RFM-based features and does not incorporate additional customer attributes.
- Customer segments represent historical purchasing patterns and may change as new transaction data becomes available.
- Business recommendations are derived from observed customer behaviour and are not guaranteed outcomes.

## 18. Contributing

Contributions, suggestions, and improvements are welcome.

Feel free to fork this repository, explore the implementation, and submit a pull request with improvements.

## 19. License

This project is developed as a data science and full-stack portfolio project.

No open-source license has been specified yet.

## Author

**Vansh Mehta**

**CustomerIQ – Customer Intelligence & Segmentation System**

Developed as an end-to-end project combining data analysis, unsupervised machine learning, backend API development, and frontend visualization.
