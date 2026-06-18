# 🛒 E-Commerce Customer & Sales Analytics

[![MySQL](https://img.shields.io/badge/MySQL-8.0-4479A1?style=for-the-badge&logo=mysql&logoColor=white)](https://www.mysql.com/)
[![Python](https://img.shields.io/badge/Python-3.9+-3776AB?style=for-the-badge&logo=python&logoColor=white)](https://www.python.org/)
[![JavaScript](https://img.shields.io/badge/JavaScript-ES6-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)](https://developer.mozilla.org/en-US/docs/Web/JavaScript)
[![Dataset](https://img.shields.io/badge/Dataset-Kaggle-20BEFF?style=for-the-badge&logo=kaggle&logoColor=white)](https://www.kaggle.com/datasets/vivek468/superstore-dataset-final)

An **end-to-end Data Analytics project** on E-Commerce sales data featuring **14 SQL business queries** and a **live interactive web dashboard** — built to showcase real-world data analyst skills.

🚀 **[Live Interactive Dashboard →](https://sommmm-py.github.io/ecommerce-sales-analytics/dashboard/index.html)**

---

## 📊 Dataset

| Detail | Info |
|---|---|
| **Source** | [Sample Superstore — Kaggle](https://www.kaggle.com/datasets/vivek468/superstore-dataset-final) |
| **Records** | 9,994 orders |
| **Period** | 2016 – 2019 (4 Years) |
| **Columns** | Customer, Product, Region, Sales, Profit, Discount |

---

## 📈 Key Business Insights

- 💻 **Technology** is the top revenue-generating category
- 🪑 **Tables & Bookcases** are loss-making sub-categories
- 🌎 **West Region** generates the highest revenue
- ⚠️ **Discounts above 20%** result in negative average profit
- 👥 **Consumer segment** accounts for the majority of orders

---

## 🔍 SQL Analysis (14 Queries)

| # | Analysis | Concept Used |
|---|---|---|
| 1 | Overall Business KPIs | Aggregation |
| 2 | Yearly Revenue Growth | GROUP BY, ORDER BY |
| 3 | Monthly Sales Trend | DATE_FORMAT, GROUP BY |
| 4 | Sales by Category | SUM, Profit Margin % |
| 5 | Top 10 Sub-Categories | GROUP BY, ORDER BY |
| 6 | Loss-Making Sub-Categories | HAVING, Negative Profit |
| 7 | Regional Performance | Multi-metric GROUP BY |
| 8 | Top 10 States | GROUP BY, ORDER BY |
| 9 | Customer Segment Analysis | COUNT DISTINCT, AVG |
| 10 | Top 10 VIP Customers | GROUP BY, ORDER BY |
| 11 | Shipping Mode Analysis | AVG, DATEDIFF, % share |
| 12 | Discount Impact on Profit | CASE WHEN, Bucketing |
| 13 | Most Profitable Products | GROUP BY, ORDER BY |
| 14 | Repeat vs One-Time Buyers | Nested Subquery, CASE WHEN |

---

## 🖥️ Dashboard Features

- 📊 **6 KPI Cards** — Revenue, Orders, Customers, Profit, AOV, Margin
- 📈 **Monthly Revenue & Profit Trend** — Dual axis line chart
- 🍩 **Category Breakdown** — Doughnut chart
- 🏆 **Top Sub-Categories** — Horizontal bar chart
- 🗺️ **Regional Performance** — Grouped bar chart
- 👥 **Customer Segment** — Pie chart
- 🚚 **Shipping Mode** — Bar chart
- 📅 **Yearly Growth** — Bar chart
- 👑 **Top 10 VIP Customers** — Table
- 📦 **Top 10 Products** — Table
- 🌙 **Dark/Light Mode** toggle

---

## 🛠️ Tech Stack

| Layer | Technology |
|---|---|
| Database | MySQL 8.0 |
| Processing | Python, mysql-connector |
| Query | SQL (14 queries) |
| Dashboard | HTML5, CSS3, JavaScript |
| Charts | Chart.js 4.4 |
| Hosting | GitHub Pages |
| Data | Kaggle (Superstore Dataset) |

---

## 🚀 How to Run

```bash
# 1. Clone the repo
git clone https://github.com/sommmm-py/ecommerce-sales-analytics.git
cd ecommerce-sales-analytics

# 2. Download dataset from Kaggle
# Place superstore.csv in project root

# 3. Install dependencies
pip install mysql-connector-python

# 4. Setup DB + Export Data
python export_data.py

# 5. Run SQL Queries
mysql -u root -p ecommerce_analytics < analysis_queries.sql

# 6. View Dashboard Locally
python -m http.server 8080
# Open: http://localhost:8080/dashboard/
```

---

## 👨‍💻 Author

**Som Shivsharan** — Aspiring Data Analyst
📍 Navi Mumbai, Maharashtra | 📧 somshivsharan@gmail.com
🔗 [LinkedIn](https://www.linkedin.com/in/som-shivsharan-ba627636a) | [GitHub](https://github.com/sommmm-py)

---
MIT License
