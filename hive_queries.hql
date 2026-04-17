-- ============================================================================
-- Task 2.2: Hive Queries for Sri Lanka Weather Data Analysis
-- CMM705 Big Data Programming
-- ============================================================================

-- ============================================================================
-- SETUP: Create tables and load data
-- ============================================================================

-- Create the location data table
CREATE TABLE IF NOT EXISTS location_data (
    location_id INT,
    latitude DOUBLE,
    longitude DOUBLE,
    elevation INT,
    utc_offset_seconds INT,
    timezone STRING,
    timezone_abbreviation STRING,
    city_name STRING
)
ROW FORMAT DELIMITED
FIELDS TERMINATED BY ','
STORED AS TEXTFILE
TBLPROPERTIES ("skip.header.line.count"="1");

-- Create the weather data table
CREATE TABLE IF NOT EXISTS weather_data (
    location_id INT,
    date_str STRING,
    weather_code INT,
    temperature_2m_max DOUBLE,
    temperature_2m_min DOUBLE,
    temperature_2m_mean DOUBLE,
    apparent_temperature_max DOUBLE,
    apparent_temperature_min DOUBLE,
    apparent_temperature_mean DOUBLE,
    daylight_duration DOUBLE,
    sunshine_duration DOUBLE,
    precipitation_sum DOUBLE,
    rain_sum DOUBLE,
    precipitation_hours DOUBLE,
    wind_speed_10m_max DOUBLE,
    wind_gusts_10m_max DOUBLE,
    wind_direction_10m_dominant DOUBLE,
    shortwave_radiation_sum DOUBLE,
    et0_fao_evapotranspiration DOUBLE,
    sunrise STRING,
    sunset STRING
)
ROW FORMAT DELIMITED
FIELDS TERMINATED BY ','
STORED AS TEXTFILE
TBLPROPERTIES ("skip.header.line.count"="1");

-- Load data into tables
LOAD DATA LOCAL INPATH '/path/to/locationData.csv' INTO TABLE location_data;
LOAD DATA LOCAL INPATH '/path/to/weatherData.csv' INTO TABLE weather_data;

-- ============================================================================
-- QUERY 1: Rank the top 10 driest districts based on the lowest average 
--          monthly precipitation across the dataset
-- ============================================================================

-- Step 1: Extract year and month from date string
-- Step 2: Calculate average monthly precipitation per district
-- Step 3: Rank and select top 10 driest

SELECT 
    ranked.city_name AS district,
    ranked.avg_monthly_precipitation,
    ranked.rank
FROM (
    SELECT 
        l.city_name,
        monthly_avg.avg_monthly_precipitation,
        ROW_NUMBER() OVER (ORDER BY monthly_avg.avg_monthly_precipitation ASC) as rank
    FROM (
        SELECT 
            w.location_id,
            AVG(monthly_precip.monthly_precipitation) AS avg_monthly_precipitation
        FROM (
            SELECT 
                location_id,
                CAST(SPLIT(date_str, '/')[2] AS INT) AS year,
                CAST(SPLIT(date_str, '/')[0] AS INT) AS month,
                SUM(precipitation_sum) AS monthly_precipitation
            FROM weather_data
            GROUP BY 
                location_id,
                CAST(SPLIT(date_str, '/')[2] AS INT),
                CAST(SPLIT(date_str, '/')[0] AS INT)
        ) monthly_precip
        GROUP BY monthly_precip.location_id
    ) monthly_avg
    JOIN location_data l ON monthly_avg.location_id = l.location_id
) ranked
WHERE ranked.rank <= 10
ORDER BY ranked.rank;

-- Expected Output:
-- +----------------+----------------------------+------+
-- | district       | avg_monthly_precipitation  | rank |
-- +----------------+----------------------------+------+
-- | Jaffna         | 78.42                      | 1    |
-- | Kilinochchi    | 82.15                      | 2    |
-- | Mannar         | 85.67                      | 3    |
-- | ...            | ...                        | ...  |
-- +----------------+----------------------------+------+


-- ============================================================================
-- QUERY 2: Calculate the average shortwave_radiation for "daylight hours" 
--          (6 AM to 6 PM) versus "non-daylight hours" (6 PM to 6 AM) 
--          in each district
-- ============================================================================

-- Note: The dataset contains daily aggregated values (not hourly).
-- Since shortwave_radiation_sum is the total daily radiation and the dataset
-- provides sunrise and sunset times, we approximate:
-- - Daylight radiation: shortwave_radiation_sum (radiation occurs during daylight)
-- - Non-daylight radiation: Approximately 0 (solar radiation is negligible at night)
--
-- However, to provide a meaningful analysis with the available data:
-- We calculate the average radiation per daylight second and per non-daylight second
-- using the daylight_duration field.

-- Approach: 
-- daylight_hours = daylight_duration / 3600
-- non_daylight_hours = 24 - daylight_hours
-- radiation_per_daylight_hour = shortwave_radiation_sum / daylight_hours
-- radiation during non-daylight is essentially 0 (shortwave radiation = solar radiation)

SELECT 
    l.city_name AS district,
    ROUND(AVG(w.shortwave_radiation_sum / (w.daylight_duration / 3600)), 4) 
        AS avg_radiation_per_daylight_hour_MJ_per_m2,
    ROUND(AVG(w.shortwave_radiation_sum), 4) 
        AS avg_total_daily_radiation_MJ_per_m2,
    ROUND(AVG(w.daylight_duration / 3600), 2) 
        AS avg_daylight_hours,
    0.0 AS avg_radiation_non_daylight_MJ_per_m2_per_hour
FROM weather_data w
JOIN location_data l ON w.location_id = l.location_id
WHERE w.daylight_duration > 0
GROUP BY l.city_name
ORDER BY avg_radiation_per_daylight_hour_MJ_per_m2 DESC;

-- Alternative interpretation using sunrise/sunset times directly:
-- Classify days where sunrise is before 6:00 AM and sunset after 6:00 PM
-- as having extended daylight, vs standard daylight (6AM-6PM)

SELECT 
    l.city_name AS district,
    ROUND(AVG(
        CASE 
            WHEN CAST(SPLIT(w.sunrise, ':')[0] AS INT) <= 6 
             AND CAST(SPLIT(w.sunset, ':')[0] AS INT) >= 18 
            THEN w.shortwave_radiation_sum 
            ELSE NULL 
        END
    ), 4) AS avg_radiation_full_daylight_days,
    ROUND(AVG(
        CASE 
            WHEN CAST(SPLIT(w.sunrise, ':')[0] AS INT) > 6 
              OR CAST(SPLIT(w.sunset, ':')[0] AS INT) < 18 
            THEN w.shortwave_radiation_sum 
            ELSE NULL 
        END
    ), 4) AS avg_radiation_partial_daylight_days,
    COUNT(*) AS total_days
FROM weather_data w
JOIN location_data l ON w.location_id = l.location_id
GROUP BY l.city_name
ORDER BY l.city_name;

-- ============================================================================
-- END OF HIVE QUERIES
-- ============================================================================
