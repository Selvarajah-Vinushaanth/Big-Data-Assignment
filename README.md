# Sri Lanka Weather Data Analytics Platform

## CMM705 Big Data Programming | Academic Year 2025/26

---

## Table of Contents
1. [Project Overview](#project-overview)
2. [Dataset Description](#dataset-description)
3. [Project Structure](#project-structure)
4. [Task 1: Solution Architecture](#task-1-solution-architecture)
5. [Task 2: Data Analysis](#task-2-data-analysis)
6. [Task 3: Machine Learning Model](#task-3-machine-learning-model)
7. [Task 4: Dashboard Visualization](#task-4-dashboard-visualization)
8. [Setup & Installation](#setup--installation)
9. [How to Run](#how-to-run)
10. [Key Results Summary](#key-results-summary)

---

## Project Overview

This project implements a comprehensive big data analytics solution for analyzing Sri Lanka's historical weather data spanning from **January 2010 to June 2024** across **27 districts**. The solution encompasses:

- **Architecture Design** for a scalable big data pipeline (real-time + batch)
- **Batch Analytics** using Hadoop MapReduce, Apache Hive, and Apache Spark
- **Machine Learning** using Spark MLlib for weather prediction
- **Data Visualization** through an interactive static web dashboard

---

## Dataset Description

### Weather Data (`weatherData.csv`)
- **Records**: 142,371 daily observations
- **Period**: January 1, 2010 – June 8, 2024
- **Coverage**: 27 districts of Sri Lanka
- **Key Fields**:
  - `temperature_2m_max/min/mean (°C)` – Daily temperatures
  - `wind_speed_10m_max (km/h)` – Maximum wind speed
  - `precipitation_sum (mm)` – Daily precipitation
  - `precipitation_hours (h)` – Hours of precipitation
  - `shortwave_radiation_sum (MJ/m²)` – Solar radiation
  - `et0_fao_evapotranspiration (mm)` – Evapotranspiration
  - `sunshine_duration (s)` – Sunshine duration
  - `sunrise/sunset` – Daily sunrise and sunset times

### Location Data (`locationData.csv`)
- **Records**: 27 districts
- **Fields**: `location_id`, `latitude`, `longitude`, `elevation`, `timezone`, `city_name`
- **Districts**: Colombo, Gampaha, Kalutara, Kandy, Matale, Nuwara Eliya, Galle, Matara, Hambantota, Jaffna, Kilinochchi, Mannar, Vavuniya, Mullaitivu, Batticaloa, Ampara, Trincomalee, Kurunegala, Puttalam, Anuradhapura, Polonnaruwa, Badulla, Moneragala, Ratnapura, Kegalle, Welimada, Bandarawela

---

## Project Structure

```
assignment-02/
├── README.md                           # This documentation file
├── weatherData.csv                     # Weather dataset (142,371 records)
├── locationData.csv                    # Location dataset (27 districts)
│
├── requirements.txt                    # Python dependencies
├── Task1_Solution_Architecture.ipynb   # Task 1: Architecture design & documentation
├── Task2_Task3_Spark_Analysis.ipynb    # Tasks 2 & 3: Spark analysis + ML model
├── generate_dashboard_data.py          # Script to pre-compute dashboard data
│
├── mapreduce/                          # Task 2.1: Hadoop MapReduce (Java)
│   └── src/
│       ├── QuarterlyWeatherAnalysis.java   # Q1: Avg wind speed & max temp per quarter
│       └── LowestAvgTemperature.java       # Q2: Lowest avg temp by district/year
│
├── hive_queries.hql                    # Task 2.2: Apache Hive queries
│
└── dashboard/                          # Task 4: Static web dashboard
    ├── index.html                      # Dashboard HTML structure
    ├── styles.css                      # Dashboard styling
    ├── dashboard.js                    # Chart.js visualizations with data
    └── dashboard_data.json             # Pre-computed analysis results
```

---

## Task 1: Solution Architecture

**File**: `Task1_Solution_Architecture.ipynb`

### Architecture Components

The architecture is a **Lambda Architecture** pattern designed to handle both real-time and batch processing:

| Layer | Components | Purpose |
|-------|-----------|---------|
| **Data Ingestion** | Apache Kafka, Apache Sqoop/Flume | Real-time streaming + batch data import |
| **Storage** | HDFS (3-zone: Raw/Processed/Curated), Hive Metastore | Scalable distributed storage with schema management |
| **Batch Processing** | Hadoop MapReduce, Apache Hive, Apache Spark | Historical aggregations and complex analytics |
| **Stream Processing** | Spark Streaming | Real-time alerts and live dashboard updates |
| **Predictive Analytics** | Spark MLlib | ML model training and prediction |
| **Resource Management** | YARN | Cluster resource allocation |
| **Presentation** | Web Dashboard (Chart.js), Jupyter Notebooks, REST API | Visualization and data delivery |

### Non-Functional Requirements
- **Scalability**: HDFS horizontal scaling + Kafka partitioning
- **Availability**: HDFS replication (factor 3) + Kafka multi-broker
- **Fault Tolerance**: Automatic task retry in MapReduce/Spark
- **Security**: Kerberos authentication + Ranger access control
- **Data Deduplication**: Three-zone ETL pipeline architecture

---

## Task 2: Data Analysis

### Task 2.1: Hadoop MapReduce

**Files**: `mapreduce/src/QuarterlyWeatherAnalysis.java`, `mapreduce/src/LowestAvgTemperature.java`

#### 2.1.1 Average Wind Speed & Maximum Temperature per District per Financial Quarter (2014-2024)

**Approach**: 
- **Mapper**: Parses each weather record, extracts district and financial quarter (Q1: Jan-Mar, Q2: Apr-Jun, Q3: Jul-Sep, Q4: Oct-Dec), emits `(district|quarter, windSpeed|maxTemp)`
- **Reducer**: Computes average wind speed and maximum temperature for each key

**Sample Results**:
| District | Quarter | Avg Wind Speed (km/h) | Max Temperature (°C) |
|----------|---------|----------------------|---------------------|
| Ampara | Q1(Jan-Mar) | 14.63 | 34.7 |
| Ampara | Q2(Apr-Jun) | 12.83 | 39.1 |
| Anuradhapura | Q3(Jul-Sep) | 23.46 | 37.4 |
| Jaffna | Q2(Apr-Jun) | 18.14 | 36.5 |

#### 2.1.2 District and Year with Lowest Average Temperature

**Result**: **Nuwara Eliya in 2022** had the lowest average temperature of **15.29°C**

This is expected as Nuwara Eliya is the highest-elevation district at 1,865m with consistently cool temperatures.

---

### Task 2.2: Apache Hive

**File**: `hive_queries.hql`

#### 2.2.1 Top 10 Driest Districts (Lowest Average Monthly Precipitation)

| Rank | District | Avg Monthly Precipitation (mm) |
|------|----------|-------------------------------|
| 1 | Mannar | 87.33 |
| 2 | Kilinochchi | 97.25 |
| 3 | Hambantota | 97.96 |
| 4 | Jaffna | 103.20 |
| 5 | Mullaitivu | 111.19 |
| 6 | Vavuniya | 112.86 |
| 7 | Anuradhapura | 120.43 |
| 8 | Polonnaruwa | 123.91 |
| 9 | Trincomalee | 124.15 |
| 10 | Batticaloa | 139.09 |

The driest districts are concentrated in the **Northern and North-Central dry zones** of Sri Lanka.

#### 2.2.2 Average Shortwave Radiation: Daylight vs Non-Daylight

Since shortwave radiation is solar radiation, it occurs **exclusively during daylight hours**. Non-daylight radiation is essentially 0 MJ/m²/hr. The highest daylight radiation districts include Trincomalee (1.626 MJ/m²/hr), Batticaloa (1.621 MJ/m²/hr), and Mullaitivu (1.616 MJ/m²/hr) – all eastern/northern coastal districts.

---

### Task 2.3: Apache Spark

**File**: `Task2_Task3_Spark_Analysis.ipynb`

#### 2.3.1 Percentage of Days with Temperature Fluctuation > 10°C

| District | % Days > 10°C | Avg Fluctuation |
|----------|--------------|----------------|
| Moneragala | 27.52% | 8.63°C |
| Badulla | 17.31% | 7.79°C |
| Ampara | 13.12% | 7.26°C |
| Kurunegala | 12.42% | 7.00°C |
| Kegalle | 12.08% | 6.79°C |

Inland districts show higher temperature fluctuations, while coastal districts like Matara (0%), Jaffna (0.13%), and Galle (0.23%) have minimal fluctuation due to oceanic moderating effects.

#### 2.3.2 Weekly Average Wind Speed for Windiest Months

The **windiest months** are:
1. **June** – 21.09 km/h average
2. **July** – 20.62 km/h average
3. **August** – 20.22 km/h average

All three correspond to the **Southwest Monsoon** season, which brings strong winds from the Indian Ocean.

---

## Task 3: Machine Learning Model

**File**: `Task2_Task3_Spark_Analysis.ipynb` (Cells in the ML section)

### Objective
Predict the mean evapotranspiration, sunshine, and wind_speed during May 2026 to achieve precipitation_hours lower than 2.

### Steps Followed

1. **Data Preparation**: Filtered 14+ years of May data across 27 districts. Selected features: `evapotranspiration`, `sunshine_duration`, `wind_speed`. Target: `precipitation_hours`.

2. **Feature Engineering**: Converted sunshine_duration from seconds to hours. Assembled features into vectors using `VectorAssembler`. Applied `StandardScaler` for normalization.

3. **Train-Validation Split**: 80% training / 20% validation (random seed 42).

4. **Model Training** – Three models evaluated:
   - **Linear Regression**
   - **Random Forest Regressor** (100 trees)
   - **Gradient Boosted Tree (GBT) Regressor** (100 iterations)

5. **Model Selection**: Selected best model based on RMSE metric.

6. **Cross-Validation**: 5-fold cross-validation on the best model with hyperparameter tuning:
   - `maxIter`: [50, 100]
   - `maxDepth`: [3, 5, 7]
   - `stepSize`: [0.05, 0.1]

7. **Prediction**: Generated scenarios with varying evapotranspiration, sunshine, and wind speed values. Used the cross-validated model to predict precipitation_hours. Identified conditions achieving precipitation_hours < 2.

### Key Findings
Historical analysis of May data shows that low precipitation hours (< 2) are associated with:
- **Higher evapotranspiration** (~4-5 mm)
- **Longer sunshine duration** (~9-11 hours)
- **Moderate wind speeds** (~12-18 km/h)

---

## Task 4: Dashboard Visualization

**Files**: `dashboard/index.html`, `dashboard/styles.css`, `dashboard/dashboard.js`

### Dashboard Sections

1. **Overview**: Key statistics cards + Top 5 hottest districts + Top 10 driest districts
2. **Temperature**: Hottest month/season per district table + Temperature fluctuation analysis
3. **Precipitation**: Monthly precipitation hours trends + Shortwave radiation comparison
4. **Wind Analysis**: Monthly average wind speed chart with windiest months highlighted
5. **Extreme Events**: Extreme weather days by district and year

### Features
- Responsive design (mobile + desktop)
- Interactive Chart.js visualizations with tooltips
- Color-coded data for easy interpretation
- Tabbed navigation for organized presentation
- All data pre-computed and hard-coded (no dynamic fetching required)

---

## Setup & Installation

### Prerequisites
- Python 3.8+ (tested with 3.12)
- Java 8+ (tested with OpenJDK 21) — for MapReduce compilation
- Apache Hadoop — for MapReduce execution on a cluster
- Apache Hive — for running HQL queries
- Apache Spark / PySpark — for Spark analysis and MLlib

### Python Environment Setup
```bash
# Create and activate virtual environment
python3 -m venv .venv
source .venv/bin/activate

# Install all dependencies from requirements.txt
pip install -r requirements.txt
```

> **requirements.txt** is located in the project root and pins all Python package versions needed to run the notebooks and scripts.

---

## How to Run

### 1. Generate Dashboard Data
```bash
python generate_dashboard_data.py
```
This pre-computes all analysis results and saves them to `dashboard/dashboard_data.json`.

### 2. Run Jupyter Notebooks
```bash
jupyter notebook
```
Open `Task2_Task3_Spark_Analysis.ipynb` and run all cells.

### 3. Compile MapReduce Java Files
```bash
# Download Hadoop JARs (if not present)
mkdir -p mapreduce/lib
wget -q -P mapreduce/lib https://repo1.maven.org/maven2/org/apache/hadoop/hadoop-common/3.3.6/hadoop-common-3.3.6.jar
wget -q -P mapreduce/lib https://repo1.maven.org/maven2/org/apache/hadoop/hadoop-mapreduce-client-core/3.3.6/hadoop-mapreduce-client-core-3.3.6.jar

# Compile
mkdir -p mapreduce/build
javac -classpath "mapreduce/lib/hadoop-common-3.3.6.jar:mapreduce/lib/hadoop-mapreduce-client-core-3.3.6.jar" \
  -d mapreduce/build mapreduce/src/*.java

# Package into JARs
cd mapreduce/build
jar cf ../QuarterlyWeatherAnalysis.jar QuarterlyWeatherAnalysis*.class
jar cf ../LowestAvgTemperature.jar LowestAvgTemperature*.class
cd ../..
```

### 4. Run MapReduce on Hadoop Cluster
```bash
# Run Quarterly Analysis
hadoop jar mapreduce/QuarterlyWeatherAnalysis.jar QuarterlyWeatherAnalysis /input/weatherData.csv /output/quarterly

# Run Lowest Temperature Analysis
hadoop jar mapreduce/LowestAvgTemperature.jar LowestAvgTemperature /input/weatherData.csv /output/lowest_temp
```

### 5. Run Hive Queries
```bash
hive -f hive_queries.hql
```

### 6. View Dashboard
```bash
# Option A: Open directly in browser
open dashboard/index.html

# Option B: Serve via local HTTP server
cd dashboard && python3 -m http.server 8080
# Then open http://localhost:8080 in your browser
```

---

## Quick Test — Verify All Tasks

Run these commands to quickly verify each task works on your local machine:

```bash
# 0. Activate the virtual environment first
cd ~/assignment-02 && source .venv/bin/activate

# Task 1 — Solution Architecture (view notebook)
jupyter notebook Task1_Solution_Architecture.ipynb

# Task 2 — MapReduce (compile Java sources)
cd mapreduce && javac -classpath "lib/*" -d build src/*.java && echo "PASS"
cd ..

# Task 3 — Hive Queries (review HQL syntax)
cat hive_queries.hql

# Task 4 & 5 — Spark Analysis + ML Model (run notebook)
jupyter notebook Task2_Task3_Spark_Analysis.ipynb   # Run All Cells

# Task 6 — Dashboard (serve locally)
cd dashboard && python3 -m http.server 8080
# Open http://localhost:8080 in your browser
```

---

## Key Results Summary

| Analysis | Key Finding |
|----------|-------------|
| **Lowest Temperature** | Nuwara Eliya, 2022 – 15.29°C |
| **Driest District** | Mannar – 87.33 mm avg monthly precipitation |
| **Highest Fluctuation** | Moneragala – 27.52% days with >10°C swing |
| **Windiest Month** | June – 21.09 km/h average |
| **Hottest District** | Mullaitivu – 27.78°C overall average |
| **Most Extreme Events** | Polonnaruwa – 931 extreme days (17.66%) |
| **2019 Extreme Peak** | 609 extreme weather days across all districts |
| **2023 Precipitation** | 100% of months had mean precip_hours > 5 |

---

*CMM705 Big Data Programming | Sri Lanka Weather Data Analytics Platform | 2025/26*
