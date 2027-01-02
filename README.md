# 🛒 AuraCart – Automated E-Commerce Data Pipeline

An end-to-end e-commerce data engineering project that connects a React-based shopping application with Supabase Storage and Databricks to collect, process, clean, and transform order data using the **Medallion Architecture (Bronze → Silver → Gold)**.

## 🚀 Project Overview

AuraCart is an e-commerce application integrated with a data engineering pipeline. Whenever order data is uploaded from the React application, it is stored in Supabase Storage. Databricks fetches the raw data, processes it through multiple layers, and exports the cleaned results back to Supabase.

The goal is to demonstrate how application data can move through a modern data pipeline and become structured, reliable, and analytics-ready.

## 🏗️ Architecture

```text
React E-Commerce Application
          |
          v
     Supabase Storage
       (Raw Orders)
          |
          v
  Databricks Fetch Notebook
          |
          v
     Bronze Layer
   (Raw Data Ingestion)
          |
          v
      Silver Layer
  (Data Cleaning & Validation)
          |
          v
       Gold Layer
 (Deduplicated & Analytics-Ready)
          |
          v
  Databricks Export Notebook
          |
          v
     Supabase Storage
    (Cleaned Orders)
          |
          v
    React Clean Data Page
```

## 🛠️ Technologies Used

| Technology | Purpose |
|---|---|
| React.js | E-commerce frontend |
| JavaScript | Application logic |
| Redux Toolkit | State management |
| Tailwind CSS | UI styling |
| Supabase Storage | Raw and cleaned data storage |
| Databricks | Data engineering and processing |
| PySpark | Data transformation |
| Delta Tables | Structured data storage |
| Lakeflow Spark Declarative Pipelines | Pipeline processing |
| Python | Data ingestion and export |
| AWS S3-compatible API (Boto3) | Supabase Storage integration |

## ⚙️ Data Pipeline Workflow

### 1. Data Generation – React Application
- Customers place orders through the AuraCart application.
- Order details are collected, including customer ID, product, quantity, price, location, and timestamp.
- Order data is converted into JSON format.
- Raw JSON files are uploaded to Supabase Storage.

**Storage path:**
```text
ecommerce-data/
└── raw/
    └── orders/
```

### 2. Data Ingestion – Databricks
- Databricks connects to Supabase Storage using its S3-compatible API.
- Raw JSON files are fetched from the storage bucket.
- Files are downloaded into a Databricks Unity Catalog Volume.
- Ingestion timestamps are maintained for pipeline tracking.

### 3. Bronze Layer – Raw Data
The Bronze layer stores the ingested order data.

Operations:
- Read raw JSON files.
- Apply the expected data schema.
- Generate a record ID when required.
- Capture the Bronze ingestion timestamp.

### 4. Silver Layer – Data Cleaning
The Silver layer prepares data for reliable downstream processing.

Operations:
- Clean and trim text columns.
- Convert columns into appropriate data types.
- Handle invalid or missing customer IDs.
- Calculate order totals.
- Capture cleaning and Silver processing timestamps.

### 5. Gold Layer – Final Data
The Gold layer contains processed and analytics-ready order data.

Operations:
- Remove duplicate records using record IDs.
- Retain the latest relevant record.
- Add the Gold completion timestamp.
- Prepare final data for export and analysis.

### 6. Export – Supabase Storage
- Databricks reads the processed Gold table.
- Final records are converted into JSON.
- The cleaned JSON file is uploaded to Supabase Storage.
- The React application reads the cleaned data and displays it on the Clean Data page.

**Output path:**
```text
ecommerce-data/
└── cleaned/
    └── orders/
        └── orders_cleaned.json
```

## ⏱️ Pipeline Timestamp Tracking

The project tracks important stages of data movement and processing.

| Column | Description |
|---|---|
| `react_to_S3_Supabase` | Time when React uploads data to Supabase |
| `Fetch_for_databricks` | Time when Databricks fetches the data |
| `Bronze_recived` | Bronze layer processing timestamp |
| `Silver_table_time` | Silver layer processing timestamp |
| `clean_time` | Data cleaning timestamp |
| `Gold_completed` | Gold layer completion timestamp |
| `Databricks_to_S3` | Time when processed data is exported to Supabase |

These timestamps help track data movement and understand processing delays between pipeline stages.

## 📂 Project Structure

```text
AuraCart/
│
├── src/
│   ├── components/
│   ├── pages/
│   │   └── Clean_Data.js
│   ├── store/
│   │   └── orders.js
│   ├── config/
│   │   └── supabase.js
│   └── data/
│
├── databricks/
│   ├── 01_Fetch_Supabase_Raw
│   ├── 02_Bronze_Silver_Gold_Pipeline
│   └── 03_Export_Gold_To_Supabase
│
├── public/
├── package.json
└── README.md
```

## 🔧 Setup & Installation

### 1. Clone the Repository

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
cd AuraCart
```

### 2. Install Dependencies

```bash
npm install
```

### 3. Configure Supabase

Create a Supabase project and configure the required environment variables.

Example `.env`:

```env
VITE_SUPABASE_URL=YOUR_SUPABASE_URL
VITE_SUPABASE_ANON_KEY=YOUR_SUPABASE_ANON_KEY
```

Create a Storage bucket named:

```text
ecommerce-data
```

### 4. Run the React Application

```bash
npm run dev
```

### 5. Configure Databricks

- Configure the Supabase S3-compatible storage credentials securely using Databricks secrets.
- Configure the Unity Catalog catalog, schema, and Volume.
- Add the three pipeline notebooks to your Databricks workspace.
- Configure the Lakeflow pipeline to process the Bronze, Silver, and Gold layers.
- Configure the Databricks job to execute the ingestion, pipeline, and export workflow in the correct order.

**Important:** Keep access keys and secret keys out of GitHub. Use environment variables or Databricks secret scopes.

## 📊 Expected Output

The final cleaned data is available in Supabase Storage and displayed in the React Clean Data page.

Each record contains customer and order information along with pipeline processing timestamps.

## 🎯 Project Objectives

- Build an end-to-end data engineering workflow.
- Integrate a React application with cloud storage.
- Ingest JSON data into Databricks.
- Implement the Medallion Architecture.
- Perform data cleaning and deduplication using PySpark.
- Track data processing timestamps.
- Export analytics-ready data back to cloud storage.
- Demonstrate practical data engineering concepts.

## 🔮 Future Improvements

- Automate pipeline execution when new files arrive.
- Implement incremental data processing.
- Add pipeline failure alerts and monitoring.
- Build dashboards for sales and customer analytics.
- Improve data quality checks and validation.
- Optimize processing performance for larger datasets.

## 👨‍💻 Author

**Sourav Jangra**

Frontend Development | React.js | Databricks | PySpark | Data Engineering

---

⭐ If you find this project useful, consider giving it a star!