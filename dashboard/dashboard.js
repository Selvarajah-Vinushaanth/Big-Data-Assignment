// ========================================
// Sri Lanka Weather Analytics Dashboard
// JavaScript - Chart.js Powered
// ========================================

// Dashboard data (pre-computed from analysis)
const DATA = {
    top5_hottest: [
        { city_name: "Mullaitivu", overall_avg_temp: 27.78 },
        { city_name: "Kilinochchi", overall_avg_temp: 27.76 },
        { city_name: "Trincomalee", overall_avg_temp: 27.73 },
        { city_name: "Jaffna", overall_avg_temp: 27.72 },
        { city_name: "Mannar", overall_avg_temp: 27.63 }
    ],
    lowest_avg_temp: { district: "Nuwara Eliya", year: 2022, avg_temperature: 15.29 },
    driest_districts: [
        { city_name: "Mannar", avg_monthly_precipitation: 87.33, rank: 1 },
        { city_name: "Kilinochchi", avg_monthly_precipitation: 97.25, rank: 2 },
        { city_name: "Hambantota", avg_monthly_precipitation: 97.96, rank: 3 },
        { city_name: "Jaffna", avg_monthly_precipitation: 103.20, rank: 4 },
        { city_name: "Mullaitivu", avg_monthly_precipitation: 111.19, rank: 5 },
        { city_name: "Vavuniya", avg_monthly_precipitation: 112.86, rank: 6 },
        { city_name: "Anuradhapura", avg_monthly_precipitation: 120.43, rank: 7 },
        { city_name: "Polonnaruwa", avg_monthly_precipitation: 123.91, rank: 8 },
        { city_name: "Trincomalee", avg_monthly_precipitation: 124.15, rank: 9 },
        { city_name: "Batticaloa", avg_monthly_precipitation: 139.09, rank: 10 }
    ],
    monthly_wind_avg: [
        { month: 1, avg_wind_speed: 15.11 },
        { month: 2, avg_wind_speed: 15.08 },
        { month: 3, avg_wind_speed: 13.64 },
        { month: 4, avg_wind_speed: 12.62 },
        { month: 5, avg_wind_speed: 17.85 },
        { month: 6, avg_wind_speed: 21.09 },
        { month: 7, avg_wind_speed: 20.62 },
        { month: 8, avg_wind_speed: 20.22 },
        { month: 9, avg_wind_speed: 18.97 },
        { month: 10, avg_wind_speed: 15.06 },
        { month: 11, avg_wind_speed: 12.93 },
        { month: 12, avg_wind_speed: 14.68 }
    ],
    windiest_months: [6, 7, 8],
    hottest_month_district: [
        { city_name: "Ampara", month_name: "July", season: "Southwest Monsoon", avg_temp: 29.38 },
        { city_name: "Anuradhapura", month_name: "April", season: "First Inter-monsoon", avg_temp: 28.14 },
        { city_name: "Badulla", month_name: "July", season: "Southwest Monsoon", avg_temp: 25.17 },
        { city_name: "Bandarawela", month_name: "July", season: "Southwest Monsoon", avg_temp: 21.70 },
        { city_name: "Batticaloa", month_name: "June", season: "Southwest Monsoon", avg_temp: 29.74 },
        { city_name: "Colombo", month_name: "April", season: "First Inter-monsoon", avg_temp: 27.52 },
        { city_name: "Galle", month_name: "April", season: "First Inter-monsoon", avg_temp: 27.31 },
        { city_name: "Gampaha", month_name: "March", season: "First Inter-monsoon", avg_temp: 27.48 },
        { city_name: "Hambantota", month_name: "July", season: "Southwest Monsoon", avg_temp: 28.18 },
        { city_name: "Jaffna", month_name: "May", season: "Southwest Monsoon", avg_temp: 29.36 },
        { city_name: "Kalutara", month_name: "April", season: "First Inter-monsoon", avg_temp: 27.28 },
        { city_name: "Kandy", month_name: "April", season: "First Inter-monsoon", avg_temp: 25.23 },
        { city_name: "Kegalle", month_name: "March", season: "First Inter-monsoon", avg_temp: 26.92 },
        { city_name: "Kilinochchi", month_name: "June", season: "Southwest Monsoon", avg_temp: 29.66 },
        { city_name: "Kurunegala", month_name: "March", season: "First Inter-monsoon", avg_temp: 27.54 },
        { city_name: "Mannar", month_name: "May", season: "Southwest Monsoon", avg_temp: 29.13 },
        { city_name: "Matale", month_name: "April", season: "First Inter-monsoon", avg_temp: 26.23 },
        { city_name: "Matara", month_name: "April", season: "First Inter-monsoon", avg_temp: 27.48 },
        { city_name: "Moneragala", month_name: "July", season: "Southwest Monsoon", avg_temp: 28.24 },
        { city_name: "Mullaitivu", month_name: "June", season: "Southwest Monsoon", avg_temp: 29.84 },
        { city_name: "Nuwara Eliya", month_name: "May", season: "Southwest Monsoon", avg_temp: 17.61 },
        { city_name: "Polonnaruwa", month_name: "June", season: "Southwest Monsoon", avg_temp: 29.32 },
        { city_name: "Puttalam", month_name: "April", season: "First Inter-monsoon", avg_temp: 28.07 },
        { city_name: "Ratnapura", month_name: "April", season: "First Inter-monsoon", avg_temp: 26.22 },
        { city_name: "Trincomalee", month_name: "June", season: "Southwest Monsoon", avg_temp: 29.67 },
        { city_name: "Vavuniya", month_name: "June", season: "Southwest Monsoon", avg_temp: 28.69 },
        { city_name: "Welimada", month_name: "July", season: "Southwest Monsoon", avg_temp: 22.69 }
    ],
    temp_fluctuation: [
        { city_name: "Moneragala", pct_days_gt_10: 27.52, avg_fluctuation: 8.63 },
        { city_name: "Badulla", pct_days_gt_10: 17.31, avg_fluctuation: 7.79 },
        { city_name: "Ampara", pct_days_gt_10: 13.12, avg_fluctuation: 7.26 },
        { city_name: "Kurunegala", pct_days_gt_10: 12.42, avg_fluctuation: 7.00 },
        { city_name: "Kegalle", pct_days_gt_10: 12.08, avg_fluctuation: 6.79 },
        { city_name: "Matale", pct_days_gt_10: 11.44, avg_fluctuation: 6.89 },
        { city_name: "Vavuniya", pct_days_gt_10: 11.42, avg_fluctuation: 7.54 },
        { city_name: "Welimada", pct_days_gt_10: 10.60, avg_fluctuation: 7.35 },
        { city_name: "Polonnaruwa", pct_days_gt_10: 10.30, avg_fluctuation: 7.68 },
        { city_name: "Bandarawela", pct_days_gt_10: 10.09, avg_fluctuation: 7.27 },
        { city_name: "Kandy", pct_days_gt_10: 9.46, avg_fluctuation: 6.80 },
        { city_name: "Anuradhapura", pct_days_gt_10: 8.42, avg_fluctuation: 7.24 },
        { city_name: "Gampaha", pct_days_gt_10: 6.60, avg_fluctuation: 6.12 },
        { city_name: "Nuwara Eliya", pct_days_gt_10: 5.58, avg_fluctuation: 6.23 },
        { city_name: "Batticaloa", pct_days_gt_10: 3.30, avg_fluctuation: 5.90 },
        { city_name: "Kilinochchi", pct_days_gt_10: 3.09, avg_fluctuation: 6.02 },
        { city_name: "Trincomalee", pct_days_gt_10: 2.96, avg_fluctuation: 5.74 },
        { city_name: "Ratnapura", pct_days_gt_10: 2.67, avg_fluctuation: 6.09 },
        { city_name: "Puttalam", pct_days_gt_10: 2.03, avg_fluctuation: 5.03 },
        { city_name: "Mannar", pct_days_gt_10: 1.86, avg_fluctuation: 4.79 },
        { city_name: "Colombo", pct_days_gt_10: 1.37, avg_fluctuation: 5.21 },
        { city_name: "Mullaitivu", pct_days_gt_10: 1.25, avg_fluctuation: 5.52 },
        { city_name: "Kalutara", pct_days_gt_10: 0.34, avg_fluctuation: 4.91 },
        { city_name: "Galle", pct_days_gt_10: 0.23, avg_fluctuation: 4.12 },
        { city_name: "Hambantota", pct_days_gt_10: 0.17, avg_fluctuation: 5.71 },
        { city_name: "Jaffna", pct_days_gt_10: 0.13, avg_fluctuation: 3.64 },
        { city_name: "Matara", pct_days_gt_10: 0.00, avg_fluctuation: 3.45 }
    ],
    precip_hours_pct: [
        { year: 2010, pct_months_above_5: 75.00, months_above_5: 9 },
        { year: 2011, pct_months_above_5: 91.67, months_above_5: 11 },
        { year: 2012, pct_months_above_5: 66.67, months_above_5: 8 },
        { year: 2013, pct_months_above_5: 83.33, months_above_5: 10 },
        { year: 2014, pct_months_above_5: 83.33, months_above_5: 10 },
        { year: 2015, pct_months_above_5: 83.33, months_above_5: 10 },
        { year: 2016, pct_months_above_5: 58.33, months_above_5: 7 },
        { year: 2017, pct_months_above_5: 83.33, months_above_5: 10 },
        { year: 2018, pct_months_above_5: 83.33, months_above_5: 10 },
        { year: 2019, pct_months_above_5: 83.33, months_above_5: 10 },
        { year: 2020, pct_months_above_5: 75.00, months_above_5: 9 },
        { year: 2021, pct_months_above_5: 91.67, months_above_5: 11 },
        { year: 2022, pct_months_above_5: 83.33, months_above_5: 10 },
        { year: 2023, pct_months_above_5: 100.00, months_above_5: 12 },
        { year: 2024, pct_months_above_5: 66.67, months_above_5: 4 }
    ],
    extreme_weather_district: [
        { city_name: "Polonnaruwa", extreme_days: 931, pct_extreme: 17.66 },
        { city_name: "Trincomalee", extreme_days: 738, pct_extreme: 14.00 },
        { city_name: "Mullaitivu", extreme_days: 682, pct_extreme: 12.93 },
        { city_name: "Kilinochchi", extreme_days: 665, pct_extreme: 12.61 },
        { city_name: "Vavuniya", extreme_days: 403, pct_extreme: 7.64 },
        { city_name: "Anuradhapura", extreme_days: 379, pct_extreme: 7.19 },
        { city_name: "Batticaloa", extreme_days: 353, pct_extreme: 6.70 },
        { city_name: "Ampara", extreme_days: 326, pct_extreme: 6.18 },
        { city_name: "Moneragala", extreme_days: 274, pct_extreme: 5.20 },
        { city_name: "Hambantota", extreme_days: 245, pct_extreme: 4.65 },
        { city_name: "Jaffna", extreme_days: 198, pct_extreme: 3.76 },
        { city_name: "Kurunegala", extreme_days: 105, pct_extreme: 1.99 },
        { city_name: "Mannar", extreme_days: 87, pct_extreme: 1.65 },
        { city_name: "Puttalam", extreme_days: 86, pct_extreme: 1.63 },
        { city_name: "Matale", extreme_days: 69, pct_extreme: 1.31 },
        { city_name: "Colombo", extreme_days: 40, pct_extreme: 0.76 },
        { city_name: "Gampaha", extreme_days: 28, pct_extreme: 0.53 },
        { city_name: "Badulla", extreme_days: 22, pct_extreme: 0.42 },
        { city_name: "Kalutara", extreme_days: 18, pct_extreme: 0.34 },
        { city_name: "Kegalle", extreme_days: 12, pct_extreme: 0.23 },
        { city_name: "Kandy", extreme_days: 7, pct_extreme: 0.13 },
        { city_name: "Welimada", extreme_days: 6, pct_extreme: 0.11 },
        { city_name: "Galle", extreme_days: 5, pct_extreme: 0.09 },
        { city_name: "Ratnapura", extreme_days: 3, pct_extreme: 0.06 },
        { city_name: "Matara", extreme_days: 3, pct_extreme: 0.06 },
        { city_name: "Bandarawela", extreme_days: 2, pct_extreme: 0.04 },
        { city_name: "Nuwara Eliya", extreme_days: 0, pct_extreme: 0.00 }
    ],
    extreme_weather_year: [
        { year: 2010, extreme_days: 142 },
        { year: 2011, extreme_days: 199 },
        { year: 2012, extreme_days: 479 },
        { year: 2013, extreme_days: 254 },
        { year: 2014, extreme_days: 407 },
        { year: 2015, extreme_days: 159 },
        { year: 2016, extreme_days: 307 },
        { year: 2017, extreme_days: 551 },
        { year: 2018, extreme_days: 449 },
        { year: 2019, extreme_days: 609 },
        { year: 2020, extreme_days: 385 },
        { year: 2021, extreme_days: 280 },
        { year: 2022, extreme_days: 182 },
        { year: 2023, extreme_days: 465 },
        { year: 2024, extreme_days: 239 }
    ],
    extreme_thresholds: { temp_threshold: 36.00, et0_threshold: 6.47 },
    radiation_analysis: [
        { city_name: "Ampara", avg_radiation_daylight: 1.585, avg_daily_total_radiation: 19.26 },
        { city_name: "Anuradhapura", avg_radiation_daylight: 1.520, avg_daily_total_radiation: 18.46 },
        { city_name: "Badulla", avg_radiation_daylight: 1.559, avg_daily_total_radiation: 18.92 },
        { city_name: "Bandarawela", avg_radiation_daylight: 1.559, avg_daily_total_radiation: 18.91 },
        { city_name: "Batticaloa", avg_radiation_daylight: 1.621, avg_daily_total_radiation: 19.70 },
        { city_name: "Colombo", avg_radiation_daylight: 1.407, avg_daily_total_radiation: 17.06 },
        { city_name: "Galle", avg_radiation_daylight: 1.444, avg_daily_total_radiation: 17.52 },
        { city_name: "Gampaha", avg_radiation_daylight: 1.415, avg_daily_total_radiation: 17.16 },
        { city_name: "Hambantota", avg_radiation_daylight: 1.614, avg_daily_total_radiation: 19.57 },
        { city_name: "Jaffna", avg_radiation_daylight: 1.613, avg_daily_total_radiation: 19.57 },
        { city_name: "Kalutara", avg_radiation_daylight: 1.392, avg_daily_total_radiation: 16.88 },
        { city_name: "Kandy", avg_radiation_daylight: 1.412, avg_daily_total_radiation: 17.13 },
        { city_name: "Kegalle", avg_radiation_daylight: 1.356, avg_daily_total_radiation: 16.45 },
        { city_name: "Kilinochchi", avg_radiation_daylight: 1.612, avg_daily_total_radiation: 19.56 },
        { city_name: "Kurunegala", avg_radiation_daylight: 1.421, avg_daily_total_radiation: 17.24 },
        { city_name: "Mannar", avg_radiation_daylight: 1.602, avg_daily_total_radiation: 19.44 },
        { city_name: "Matale", avg_radiation_daylight: 1.442, avg_daily_total_radiation: 17.50 },
        { city_name: "Matara", avg_radiation_daylight: 1.458, avg_daily_total_radiation: 17.68 },
        { city_name: "Moneragala", avg_radiation_daylight: 1.568, avg_daily_total_radiation: 19.02 },
        { city_name: "Mullaitivu", avg_radiation_daylight: 1.616, avg_daily_total_radiation: 19.60 },
        { city_name: "Nuwara Eliya", avg_radiation_daylight: 1.436, avg_daily_total_radiation: 17.42 },
        { city_name: "Polonnaruwa", avg_radiation_daylight: 1.558, avg_daily_total_radiation: 18.90 },
        { city_name: "Puttalam", avg_radiation_daylight: 1.499, avg_daily_total_radiation: 18.19 },
        { city_name: "Ratnapura", avg_radiation_daylight: 1.360, avg_daily_total_radiation: 16.50 },
        { city_name: "Trincomalee", avg_radiation_daylight: 1.626, avg_daily_total_radiation: 19.72 },
        { city_name: "Vavuniya", avg_radiation_daylight: 1.537, avg_daily_total_radiation: 18.65 },
        { city_name: "Welimada", avg_radiation_daylight: 1.541, avg_daily_total_radiation: 18.69 }
    ]
};

// Color palette
const COLORS = {
    primary: '#1a73e8',
    primaryLight: 'rgba(26, 115, 232, 0.15)',
    accent: '#ff6d00',
    danger: '#dc3545',
    success: '#28a745',
    warning: '#ffc107',
    palette: [
        '#1a73e8', '#ff6d00', '#28a745', '#dc3545', '#6f42c1',
        '#17a2b8', '#fd7e14', '#20c997', '#e83e8c', '#6610f2',
        '#007bff', '#e0a800', '#5a6268', '#c82333', '#138496'
    ],
    gradientBlue: (ctx) => {
        const gradient = ctx.createLinearGradient(0, 0, 0, 400);
        gradient.addColorStop(0, 'rgba(26, 115, 232, 0.8)');
        gradient.addColorStop(1, 'rgba(26, 115, 232, 0.1)');
        return gradient;
    },
    gradientOrange: (ctx) => {
        const gradient = ctx.createLinearGradient(0, 0, 0, 400);
        gradient.addColorStop(0, 'rgba(255, 109, 0, 0.8)');
        gradient.addColorStop(1, 'rgba(255, 109, 0, 0.1)');
        return gradient;
    }
};

const MONTH_NAMES = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

// ===== Tab Navigation =====
function showSection(sectionId) {
    document.querySelectorAll('.section').forEach(s => s.classList.remove('active'));
    document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
    document.getElementById(sectionId).classList.add('active');
    event.target.classList.add('active');
}

// ===== Initialize Dashboard =====
document.addEventListener('DOMContentLoaded', function() {
    populateStats();
    createTop5HottestChart();
    createDriestChart();
    populateHottestMonthTable();
    createTempFluctuationChart();
    createPrecipPctChart();
    createRadiationChart();
    createMonthlyWindChart();
    createExtremeDistrictChart();
    createExtremeYearChart();
    populateWindInfo();
    populateExtremeDefinition();
});

// ===== Populate Stats Cards =====
function populateStats() {
    const low = DATA.lowest_avg_temp;
    document.getElementById('stat-lowest-temp').textContent = low.avg_temperature + '°C';
    document.getElementById('stat-lowest-detail').textContent = `${low.district} in ${low.year}`;

    const dry = DATA.driest_districts[0];
    document.getElementById('stat-driest').textContent = dry.city_name;
    document.getElementById('stat-driest-detail').textContent = `${dry.avg_monthly_precipitation} mm avg monthly precip`;

    const windMonth = DATA.monthly_wind_avg.reduce((a, b) => a.avg_wind_speed > b.avg_wind_speed ? a : b);
    document.getElementById('stat-windiest').textContent = MONTH_NAMES[windMonth.month - 1];
    document.getElementById('stat-windiest-detail').textContent = `${windMonth.avg_wind_speed} km/h avg speed`;

    const ext = DATA.extreme_weather_district[0];
    document.getElementById('stat-extreme').textContent = ext.city_name;
    document.getElementById('stat-extreme-detail').textContent = `${ext.extreme_days} extreme days (${ext.pct_extreme}%)`;
}

// ===== Top 5 Hottest Districts =====
function createTop5HottestChart() {
    const ctx = document.getElementById('chart-top5-hottest').getContext('2d');
    new Chart(ctx, {
        type: 'bar',
        data: {
            labels: DATA.top5_hottest.map(d => d.city_name),
            datasets: [{
                label: 'Average Temperature (°C)',
                data: DATA.top5_hottest.map(d => d.overall_avg_temp),
                backgroundColor: ['#dc3545', '#fd7e14', '#ffc107', '#ff8c42', '#ffab76'],
                borderColor: ['#c82333', '#e0701a', '#d4a000', '#e07536', '#e09562'],
                borderWidth: 2,
                borderRadius: 8,
                barPercentage: 0.6
            }]
        },
        options: {
            responsive: true,
            plugins: {
                legend: { display: false },
                tooltip: {
                    callbacks: {
                        label: (ctx) => `${ctx.parsed.y}°C average temperature`
                    }
                }
            },
            scales: {
                y: {
                    beginAtZero: false,
                    min: 26,
                    title: { display: true, text: 'Temperature (°C)' },
                    grid: { color: 'rgba(0,0,0,0.05)' }
                },
                x: { grid: { display: false } }
            }
        }
    });
}

// ===== Top 10 Driest Districts =====
function createDriestChart() {
    const ctx = document.getElementById('chart-driest').getContext('2d');
    new Chart(ctx, {
        type: 'bar',
        data: {
            labels: DATA.driest_districts.map(d => d.city_name),
            datasets: [{
                label: 'Avg Monthly Precipitation (mm)',
                data: DATA.driest_districts.map(d => d.avg_monthly_precipitation),
                backgroundColor: COLORS.gradientBlue(ctx),
                borderColor: COLORS.primary,
                borderWidth: 2,
                borderRadius: 6,
                barPercentage: 0.65
            }]
        },
        options: {
            indexAxis: 'y',
            responsive: true,
            plugins: {
                legend: { display: false },
                tooltip: {
                    callbacks: {
                        label: (ctx) => `${ctx.parsed.x} mm average monthly precipitation`
                    }
                }
            },
            scales: {
                x: {
                    title: { display: true, text: 'Average Monthly Precipitation (mm)' },
                    grid: { color: 'rgba(0,0,0,0.05)' }
                },
                y: { grid: { display: false } }
            }
        }
    });
}

// ===== Hottest Month Table =====
function populateHottestMonthTable() {
    const tbody = document.querySelector('#table-hottest-month tbody');
    const seasonColors = {
        'Southwest Monsoon': '#dc3545',
        'First Inter-monsoon': '#fd7e14',
        'Northeast Monsoon': '#1a73e8',
        'Second Inter-monsoon': '#28a745'
    };

    DATA.hottest_month_district.forEach(d => {
        const tr = document.createElement('tr');
        const color = seasonColors[d.season] || '#666';
        tr.innerHTML = `
            <td><strong>${d.city_name}</strong></td>
            <td>${d.month_name}</td>
            <td><span style="color:${color}; font-weight:600">${d.season}</span></td>
            <td><strong>${d.avg_temp}°C</strong></td>
        `;
        tbody.appendChild(tr);
    });
}

// ===== Temperature Fluctuation Chart =====
function createTempFluctuationChart() {
    const ctx = document.getElementById('chart-temp-fluctuation').getContext('2d');
    new Chart(ctx, {
        type: 'bar',
        data: {
            labels: DATA.temp_fluctuation.map(d => d.city_name),
            datasets: [{
                label: '% Days with Fluctuation > 10°C',
                data: DATA.temp_fluctuation.map(d => d.pct_days_gt_10),
                backgroundColor: DATA.temp_fluctuation.map(d =>
                    d.pct_days_gt_10 > 10 ? 'rgba(220, 53, 69, 0.7)' :
                    d.pct_days_gt_10 > 5 ? 'rgba(255, 193, 7, 0.7)' :
                    'rgba(40, 167, 69, 0.7)'
                ),
                borderColor: DATA.temp_fluctuation.map(d =>
                    d.pct_days_gt_10 > 10 ? '#dc3545' :
                    d.pct_days_gt_10 > 5 ? '#d4a000' :
                    '#28a745'
                ),
                borderWidth: 1.5,
                borderRadius: 4,
                barPercentage: 0.7
            }]
        },
        options: {
            responsive: true,
            plugins: {
                legend: { display: false },
                tooltip: {
                    callbacks: {
                        afterLabel: (ctx) => {
                            const d = DATA.temp_fluctuation[ctx.dataIndex];
                            return `Avg fluctuation: ${d.avg_fluctuation}°C`;
                        }
                    }
                }
            },
            scales: {
                y: {
                    title: { display: true, text: 'Percentage of Days (%)' },
                    grid: { color: 'rgba(0,0,0,0.05)' }
                },
                x: {
                    ticks: { maxRotation: 90, minRotation: 45, font: { size: 10 } },
                    grid: { display: false }
                }
            }
        }
    });
}

// ===== Precipitation Hours Percentage Chart =====
function createPrecipPctChart() {
    const ctx = document.getElementById('chart-precip-pct').getContext('2d');
    new Chart(ctx, {
        type: 'line',
        data: {
            labels: DATA.precip_hours_pct.map(d => d.year),
            datasets: [{
                label: '% Months with Avg Precip Hours > 5',
                data: DATA.precip_hours_pct.map(d => d.pct_months_above_5),
                fill: true,
                backgroundColor: COLORS.gradientBlue(ctx),
                borderColor: COLORS.primary,
                borderWidth: 3,
                pointBackgroundColor: COLORS.primary,
                pointRadius: 5,
                pointHoverRadius: 8,
                tension: 0.3
            }]
        },
        options: {
            responsive: true,
            plugins: {
                legend: { position: 'top' },
                tooltip: {
                    callbacks: {
                        afterLabel: (ctx) => {
                            const d = DATA.precip_hours_pct[ctx.dataIndex];
                            return `${d.months_above_5} out of 12 months`;
                        }
                    }
                }
            },
            scales: {
                y: {
                    min: 50,
                    max: 105,
                    title: { display: true, text: 'Percentage (%)' },
                    grid: { color: 'rgba(0,0,0,0.05)' }
                },
                x: {
                    title: { display: true, text: 'Year' },
                    grid: { display: false }
                }
            }
        }
    });
}

// ===== Radiation Chart =====
function createRadiationChart() {
    const ctx = document.getElementById('chart-radiation').getContext('2d');
    const sorted = [...DATA.radiation_analysis].sort((a, b) => b.avg_radiation_daylight - a.avg_radiation_daylight);
    new Chart(ctx, {
        type: 'bar',
        data: {
            labels: sorted.map(d => d.city_name),
            datasets: [
                {
                    label: 'Daylight Radiation (MJ/m²/hr)',
                    data: sorted.map(d => d.avg_radiation_daylight),
                    backgroundColor: 'rgba(255, 193, 7, 0.7)',
                    borderColor: '#d4a000',
                    borderWidth: 1.5,
                    borderRadius: 4
                },
                {
                    label: 'Non-Daylight Radiation (MJ/m²/hr)',
                    data: sorted.map(() => 0),
                    backgroundColor: 'rgba(52, 58, 64, 0.3)',
                    borderColor: '#6c757d',
                    borderWidth: 1
                }
            ]
        },
        options: {
            responsive: true,
            plugins: {
                legend: { position: 'top' },
                tooltip: {
                    callbacks: {
                        afterLabel: (ctx) => {
                            if (ctx.datasetIndex === 0) {
                                const d = sorted[ctx.dataIndex];
                                return `Total daily: ${d.avg_daily_total_radiation} MJ/m²`;
                            }
                            return 'Solar radiation is ~0 at night';
                        }
                    }
                }
            },
            scales: {
                y: {
                    title: { display: true, text: 'Radiation (MJ/m²/hr)' },
                    grid: { color: 'rgba(0,0,0,0.05)' }
                },
                x: {
                    ticks: { maxRotation: 90, minRotation: 45, font: { size: 10 } },
                    grid: { display: false }
                }
            }
        }
    });
}

// ===== Monthly Wind Speed Chart =====
function createMonthlyWindChart() {
    const ctx = document.getElementById('chart-monthly-wind').getContext('2d');
    const isWindiest = DATA.monthly_wind_avg.map(d => DATA.windiest_months.includes(d.month));

    new Chart(ctx, {
        type: 'bar',
        data: {
            labels: MONTH_NAMES,
            datasets: [{
                label: 'Avg Wind Speed (km/h)',
                data: DATA.monthly_wind_avg.map(d => d.avg_wind_speed),
                backgroundColor: isWindiest.map(w => w ? 'rgba(220, 53, 69, 0.7)' : 'rgba(26, 115, 232, 0.5)'),
                borderColor: isWindiest.map(w => w ? '#dc3545' : COLORS.primary),
                borderWidth: 2,
                borderRadius: 6,
                barPercentage: 0.65
            }]
        },
        options: {
            responsive: true,
            plugins: {
                legend: { display: false },
                tooltip: {
                    callbacks: {
                        afterLabel: (ctx) => {
                            return isWindiest[ctx.dataIndex] ? '⚡ Windiest month' : '';
                        }
                    }
                }
            },
            scales: {
                y: {
                    beginAtZero: true,
                    title: { display: true, text: 'Average Wind Speed (km/h)' },
                    grid: { color: 'rgba(0,0,0,0.05)' }
                },
                x: { grid: { display: false } }
            }
        }
    });
}

// ===== Wind Info =====
function populateWindInfo() {
    const monthNames = DATA.windiest_months.map(m => MONTH_NAMES[m - 1]);
    document.getElementById('windiest-months-info').innerHTML =
        `The <strong>3 windiest months</strong> across all districts are: <strong>${monthNames.join(', ')}</strong> ` +
        `(June: 21.09 km/h, July: 20.62 km/h, August: 20.22 km/h). ` +
        `These correspond to the <em>Southwest Monsoon</em> season, which brings strong winds from the Indian Ocean. ` +
        `The calmest months are April (12.62 km/h) and November (12.93 km/h) during inter-monsoon periods.`;
}

// ===== Extreme Weather Charts =====
function createExtremeDistrictChart() {
    const ctx = document.getElementById('chart-extreme-district').getContext('2d');
    const top15 = DATA.extreme_weather_district.slice(0, 15);

    new Chart(ctx, {
        type: 'bar',
        data: {
            labels: top15.map(d => d.city_name),
            datasets: [{
                label: 'Extreme Weather Days',
                data: top15.map(d => d.extreme_days),
                backgroundColor: top15.map(d =>
                    d.pct_extreme > 10 ? 'rgba(220, 53, 69, 0.7)' :
                    d.pct_extreme > 5 ? 'rgba(255, 109, 0, 0.7)' :
                    'rgba(255, 193, 7, 0.6)'
                ),
                borderColor: top15.map(d =>
                    d.pct_extreme > 10 ? '#dc3545' :
                    d.pct_extreme > 5 ? '#e0701a' :
                    '#d4a000'
                ),
                borderWidth: 1.5,
                borderRadius: 4
            }]
        },
        options: {
            indexAxis: 'y',
            responsive: true,
            plugins: {
                legend: { display: false },
                tooltip: {
                    callbacks: {
                        afterLabel: (ctx) => {
                            const d = top15[ctx.dataIndex];
                            return `${d.pct_extreme}% of all days recorded`;
                        }
                    }
                }
            },
            scales: {
                x: {
                    title: { display: true, text: 'Number of Extreme Days' },
                    grid: { color: 'rgba(0,0,0,0.05)' }
                },
                y: {
                    ticks: { font: { size: 11 } },
                    grid: { display: false }
                }
            }
        }
    });
}

function createExtremeYearChart() {
    const ctx = document.getElementById('chart-extreme-year').getContext('2d');
    new Chart(ctx, {
        type: 'line',
        data: {
            labels: DATA.extreme_weather_year.map(d => d.year),
            datasets: [{
                label: 'Extreme Weather Days',
                data: DATA.extreme_weather_year.map(d => d.extreme_days),
                fill: true,
                backgroundColor: COLORS.gradientOrange(ctx),
                borderColor: COLORS.accent,
                borderWidth: 3,
                pointBackgroundColor: COLORS.accent,
                pointRadius: 5,
                pointHoverRadius: 8,
                tension: 0.3
            }]
        },
        options: {
            responsive: true,
            plugins: {
                legend: { position: 'top' }
            },
            scales: {
                y: {
                    beginAtZero: true,
                    title: { display: true, text: 'Number of Extreme Days' },
                    grid: { color: 'rgba(0,0,0,0.05)' }
                },
                x: {
                    title: { display: true, text: 'Year' },
                    grid: { display: false }
                }
            }
        }
    });
}

// ===== Extreme Weather Definition =====
function populateExtremeDefinition() {
    const t = DATA.extreme_thresholds;
    document.getElementById('extreme-definition').innerHTML =
        `Extreme weather events are defined when <strong>either</strong> of these conditions is met (mean + 2 standard deviations): ` +
        `<br>• Maximum temperature (temperature_2m_max) exceeds <strong>${t.temp_threshold}°C</strong> ` +
        `<br>• Evapotranspiration (et0_fao_evapotranspiration) exceeds <strong>${t.et0_threshold} mm</strong>`;
}
