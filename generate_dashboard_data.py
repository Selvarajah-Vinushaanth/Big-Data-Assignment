"""
Pre-compute all analysis results for the dashboard.
This generates the JSON data files used by the static HTML dashboard.
"""
import pandas as pd
import numpy as np
import json
from datetime import datetime

# Load data
weather = pd.read_csv('weatherData.csv')
locations = pd.read_csv('locationData.csv')

# Parse dates
weather['parsed_date'] = pd.to_datetime(weather['date'], format='%m/%d/%Y')
weather['year'] = weather['parsed_date'].dt.year
weather['month'] = weather['parsed_date'].dt.month
weather['week'] = weather['parsed_date'].dt.isocalendar().week.astype(int)

# Merge
df = weather.merge(locations, on='location_id', how='left')

# Rename columns for easier access
df.rename(columns={
    'temperature_2m_max (°C)': 'temp_max',
    'temperature_2m_min (°C)': 'temp_min',
    'temperature_2m_mean (°C)': 'temp_mean',
    'wind_speed_10m_max (km/h)': 'wind_speed',
    'precipitation_sum (mm)': 'precipitation',
    'precipitation_hours (h)': 'precip_hours',
    'shortwave_radiation_sum (MJ/m²)': 'radiation',
    'et0_fao_evapotranspiration (mm)': 'evapotranspiration',
    'sunshine_duration (s)': 'sunshine_duration',
    'daylight_duration (s)': 'daylight_duration'
}, inplace=True)

print(f"Total records: {len(df)}")
print(f"Districts: {df['city_name'].nunique()}")
print(f"Date range: {df['parsed_date'].min()} to {df['parsed_date'].max()}")

dashboard_data = {}

# ============================================================
# Task 2.1.1: Average wind speed & max temp per district per quarter (2014-2024)
# ============================================================
decade = df[(df['year'] >= 2014) & (df['year'] <= 2024)].copy()
decade['quarter'] = decade['month'].apply(
    lambda m: 'Q1(Jan-Mar)' if m <= 3 else 'Q2(Apr-Jun)' if m <= 6 else 'Q3(Jul-Sep)' if m <= 9 else 'Q4(Oct-Dec)')

quarterly = decade.groupby(['city_name', 'quarter']).agg(
    avg_wind_speed=('wind_speed', 'mean'),
    max_temperature=('temp_max', 'max'),
    total_days=('temp_max', 'count')
).round(2).reset_index()

dashboard_data['quarterly_stats'] = quarterly.to_dict(orient='records')
print(f"\n[Task 2.1.1] Quarterly stats: {len(quarterly)} records")
print(quarterly.head(10).to_string(index=False))

# ============================================================
# Task 2.1.2: Lowest avg temperature by district/year
# ============================================================
yearly_temp = df.groupby(['city_name', 'year']).agg(
    avg_temp_mean=('temp_mean', 'mean')
).round(2).reset_index()

lowest = yearly_temp.loc[yearly_temp['avg_temp_mean'].idxmin()]
dashboard_data['lowest_avg_temp'] = {
    'district': lowest['city_name'],
    'year': int(lowest['year']),
    'avg_temperature': float(lowest['avg_temp_mean'])
}
print(f"\n[Task 2.1.2] Lowest avg temp: {lowest['city_name']} in {int(lowest['year'])} = {lowest['avg_temp_mean']}°C")

# ============================================================
# Task 2.2.1: Top 10 driest districts
# ============================================================
monthly_precip = df.groupby(['city_name', 'year', 'month']).agg(
    monthly_precipitation=('precipitation', 'sum')
).reset_index()

avg_monthly = monthly_precip.groupby('city_name').agg(
    avg_monthly_precipitation=('monthly_precipitation', 'mean')
).round(2).reset_index().sort_values('avg_monthly_precipitation')

top10_driest = avg_monthly.head(10).reset_index(drop=True)
top10_driest['rank'] = range(1, 11)
dashboard_data['driest_districts'] = top10_driest.to_dict(orient='records')
print(f"\n[Task 2.2.1] Top 10 driest districts:")
print(top10_driest.to_string(index=False))

# ============================================================
# Task 2.2.2: Radiation daylight vs non-daylight
# ============================================================
df['daylight_hours'] = df['daylight_duration'] / 3600
df['radiation_per_daylight_hr'] = df['radiation'] / df['daylight_hours']
radiation_by_district = df.groupby('city_name').agg(
    avg_radiation_daylight=('radiation_per_daylight_hr', 'mean'),
    avg_daily_total_radiation=('radiation', 'mean'),
    avg_daylight_hours=('daylight_hours', 'mean')
).round(4).reset_index()
radiation_by_district['avg_radiation_non_daylight'] = 0.0

dashboard_data['radiation_analysis'] = radiation_by_district.to_dict(orient='records')
print(f"\n[Task 2.2.2] Radiation analysis: {len(radiation_by_district)} districts")

# ============================================================
# Task 2.3.1: Percentage of days with temp fluctuation > 10°C
# ============================================================
df['temp_fluctuation'] = df['temp_max'] - df['temp_min']
df['fluct_gt_10'] = (df['temp_fluctuation'] > 10).astype(int)

fluct_by_district = df.groupby('city_name').agg(
    total_days=('fluct_gt_10', 'count'),
    days_gt_10=('fluct_gt_10', 'sum'),
    avg_fluctuation=('temp_fluctuation', 'mean')
).reset_index()
fluct_by_district['pct_days_gt_10'] = (fluct_by_district['days_gt_10'] / fluct_by_district['total_days'] * 100).round(2)
fluct_by_district = fluct_by_district.sort_values('pct_days_gt_10', ascending=False).round(2)

dashboard_data['temp_fluctuation'] = fluct_by_district.to_dict(orient='records')
print(f"\n[Task 2.3.1] Temperature fluctuation:")
print(fluct_by_district.to_string(index=False))

# ============================================================
# Task 2.3.2: Weekly avg wind speed for windiest months
# ============================================================
monthly_wind = df.groupby('month')['wind_speed'].mean().round(2)
windiest_months = monthly_wind.nlargest(3).index.tolist()

windiest_data = df[df['month'].isin(windiest_months)]
weekly_wind = windiest_data.groupby(['year', 'week', 'month']).agg(
    weekly_avg_wind=('wind_speed', 'mean')
).round(2).reset_index()

dashboard_data['windiest_months'] = windiest_months
dashboard_data['monthly_wind_avg'] = monthly_wind.reset_index().rename(
    columns={'wind_speed': 'avg_wind_speed'}).to_dict(orient='records')
print(f"\n[Task 2.3.2] Windiest months: {windiest_months}")
print(f"  Monthly wind averages:\n{monthly_wind.to_string()}")

# ============================================================
# Task 4.1: Hottest month/season per district
# ============================================================
month_names = {1:'January',2:'February',3:'March',4:'April',5:'May',6:'June',
               7:'July',8:'August',9:'September',10:'October',11:'November',12:'December'}

seasons = {1:'Northeast Monsoon',2:'Northeast Monsoon',3:'First Inter-monsoon',
           4:'First Inter-monsoon',5:'Southwest Monsoon',6:'Southwest Monsoon',
           7:'Southwest Monsoon',8:'Southwest Monsoon',9:'Southwest Monsoon',
           10:'Second Inter-monsoon',11:'Second Inter-monsoon',12:'Northeast Monsoon'}

monthly_temp_district = df.groupby(['city_name', 'month']).agg(
    avg_temp=('temp_mean', 'mean')
).reset_index()

idx = monthly_temp_district.groupby('city_name')['avg_temp'].idxmax()
hottest_month = monthly_temp_district.loc[idx].copy()
hottest_month['avg_temp'] = hottest_month['avg_temp'].round(2)
hottest_month['month_name'] = hottest_month['month'].map(month_names)
hottest_month['season'] = hottest_month['month'].map(seasons)

dashboard_data['hottest_month_district'] = hottest_month[['city_name','month_name','season','avg_temp']].to_dict(orient='records')
print(f"\n[Task 4.1] Hottest month per district:")
print(hottest_month[['city_name','month_name','season','avg_temp']].to_string(index=False))

# ============================================================
# Task 4.2: Top 5 districts by highest mean temperature
# ============================================================
top5 = df.groupby('city_name')['temp_mean'].mean().nlargest(5).round(2).reset_index()
top5.columns = ['city_name', 'overall_avg_temp']
dashboard_data['top5_hottest'] = top5.to_dict(orient='records')
print(f"\n[Task 4.2] Top 5 hottest districts:")
print(top5.to_string(index=False))

# ============================================================
# Task 4.3: Percentage of months with mean precip_hours > 5
# ============================================================
monthly_ph = df.groupby(['year', 'month']).agg(
    mean_precip_hours=('precip_hours', 'mean')
).reset_index()
monthly_ph['above_5'] = (monthly_ph['mean_precip_hours'] > 5).astype(int)

yearly_pct = monthly_ph.groupby('year').agg(
    total_months=('above_5', 'count'),
    months_above_5=('above_5', 'sum')
).reset_index()
yearly_pct['pct_months_above_5'] = (yearly_pct['months_above_5'] / yearly_pct['total_months'] * 100).round(2)

dashboard_data['precip_hours_pct'] = yearly_pct.to_dict(orient='records')
print(f"\n[Task 4.3] Yearly percentage of months with mean precip_hours > 5:")
print(yearly_pct.to_string(index=False))

# ============================================================
# Task 4.4: Extreme weather events
# ============================================================
temp_mean = df['temp_max'].mean()
temp_std = df['temp_max'].std()
et0_mean = df['evapotranspiration'].mean()
et0_std = df['evapotranspiration'].std()

temp_threshold = temp_mean + 2 * temp_std
et0_threshold = et0_mean + 2 * et0_std

df['is_extreme'] = ((df['temp_max'] > temp_threshold) | (df['evapotranspiration'] > et0_threshold)).astype(int)

extreme_district = df.groupby('city_name').agg(
    extreme_days=('is_extreme', 'sum'),
    total_days=('is_extreme', 'count')
).reset_index()
extreme_district['pct_extreme'] = (extreme_district['extreme_days'] / extreme_district['total_days'] * 100).round(2)
extreme_district = extreme_district.sort_values('extreme_days', ascending=False)

extreme_year = df.groupby('year').agg(
    extreme_days=('is_extreme', 'sum'),
    total_days=('is_extreme', 'count')
).reset_index()

dashboard_data['extreme_weather_district'] = extreme_district.to_dict(orient='records')
dashboard_data['extreme_weather_year'] = extreme_year.to_dict(orient='records')
dashboard_data['extreme_thresholds'] = {
    'temp_threshold': round(temp_threshold, 2),
    'et0_threshold': round(et0_threshold, 2)
}
print(f"\n[Task 4.4] Extreme weather thresholds:")
print(f"  Temperature max > {temp_threshold:.2f}°C")
print(f"  Evapotranspiration > {et0_threshold:.2f} mm")
print(f"\n  Extreme days by district (top 5):")
print(extreme_district.head().to_string(index=False))

# ============================================================
# Save all dashboard data as JSON
# ============================================================
# Convert any numpy types to Python native types
class NumpyEncoder(json.JSONEncoder):
    def default(self, obj):
        if isinstance(obj, (np.integer,)):
            return int(obj)
        if isinstance(obj, (np.floating,)):
            return float(obj)
        if isinstance(obj, np.ndarray):
            return obj.tolist()
        return super().default(obj)

with open('dashboard/dashboard_data.json', 'w') as f:
    json.dump(dashboard_data, f, indent=2, cls=NumpyEncoder)

print(f"\n{'='*60}")
print(f"All dashboard data saved to dashboard/dashboard_data.json")
print(f"{'='*60}")
