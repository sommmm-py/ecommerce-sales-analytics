"""
E-Commerce Sales Analytics — DB Setup + Dashboard Export
Dataset: Sample Superstore (Kaggle)
Author: Som Shivsharan
"""

import mysql.connector
import csv
import json
import os
from datetime import datetime

print("Connecting to MySQL...")
conn = mysql.connector.connect(
    host="localhost", user="root", password="password"
)
cursor = conn.cursor()
cursor.execute("CREATE DATABASE IF NOT EXISTS ecommerce_analytics")
cursor.execute("USE ecommerce_analytics")

# ─── CREATE TABLE ─────────────────────────────────────
print("Creating table...")
cursor.execute("DROP TABLE IF EXISTS orders")
cursor.execute("""
CREATE TABLE orders (
    row_id INT PRIMARY KEY,
    order_id VARCHAR(20),
    order_date DATE,
    ship_date DATE,
    ship_mode VARCHAR(50),
    customer_id VARCHAR(20),
    customer_name VARCHAR(100),
    segment VARCHAR(50),
    country VARCHAR(50),
    city VARCHAR(100),
    state VARCHAR(100),
    postal_code VARCHAR(20),
    region VARCHAR(50),
    product_id VARCHAR(30),
    category VARCHAR(50),
    sub_category VARCHAR(50),
    product_name VARCHAR(255),
    sales DECIMAL(10,4),
    quantity INT,
    discount DECIMAL(5,4),
    profit DECIMAL(10,4)
)""")
conn.commit()

# ─── IMPORT DATA ──────────────────────────────────────
print("Importing superstore.csv...")

def safe_date(d):
    for fmt in ("%m/%d/%Y", "%Y-%m-%d", "%d-%m-%Y"):
        try:
            return datetime.strptime(d.strip(), fmt).date()
        except:
            continue
    return None

def safe(v):
    v = v.strip()
    return None if v in ('', 'NA', 'N/A') else v

sql = """INSERT INTO orders VALUES
    (%s,%s,%s,%s,%s,%s,%s,%s,%s,%s,%s,%s,%s,%s,%s,%s,%s,%s,%s,%s,%s)"""

batch, count = [], 0
with open("superstore.csv", encoding="latin-1") as f:
    reader = csv.DictReader(f)
    for row in reader:
        try:
            batch.append((
                int(row["Row ID"]),
                safe(row["Order ID"]),
                safe_date(row["Order Date"]),
                safe_date(row["Ship Date"]),
                safe(row["Ship Mode"]),
                safe(row["Customer ID"]),
                safe(row["Customer Name"]),
                safe(row["Segment"]),
                safe(row["Country"]),
                safe(row["City"]),
                safe(row["State"]),
                safe(row.get("Postal Code", "")),
                safe(row["Region"]),
                safe(row["Product ID"]),
                safe(row["Category"]),
                safe(row["Sub-Category"]),
                safe(row["Product Name"])[:255],
                float(row["Sales"]),
                int(row["Quantity"]),
                float(row["Discount"]),
                float(row["Profit"]),
            ))
            count += 1
        except Exception as e:
            print(f"  Skip row {count}: {e}")
            continue
        if len(batch) >= 500:
            cursor.executemany(sql, batch)
            batch = []
    if batch:
        cursor.executemany(sql, batch)
conn.commit()
print(f"  {count} rows imported!")

# ─── EXPORT DASHBOARD JSON ────────────────────────────
print("Exporting dashboard data...")
cursor = conn.cursor(dictionary=True)
data = {}

# KPIs
cursor.execute("""
    SELECT
        ROUND(SUM(sales),2) AS total_revenue,
        COUNT(DISTINCT order_id) AS total_orders,
        COUNT(DISTINCT customer_id) AS total_customers,
        ROUND(SUM(profit),2) AS total_profit,
        ROUND(SUM(sales)/COUNT(DISTINCT order_id),2) AS avg_order_value,
        ROUND(SUM(profit)/SUM(sales)*100,2) AS profit_margin
    FROM orders
""")
data["kpis"] = cursor.fetchone()

# Monthly Sales Trend
cursor.execute("""
    SELECT DATE_FORMAT(order_date,'%Y-%m') AS month,
           ROUND(SUM(sales),2) AS revenue,
           ROUND(SUM(profit),2) AS profit,
           COUNT(DISTINCT order_id) AS orders
    FROM orders
    GROUP BY month ORDER BY month
""")
data["monthly_trend"] = cursor.fetchall()

# Sales by Category
cursor.execute("""
    SELECT category,
           ROUND(SUM(sales),2) AS revenue,
           ROUND(SUM(profit),2) AS profit,
           COUNT(DISTINCT order_id) AS orders
    FROM orders GROUP BY category ORDER BY revenue DESC
""")
data["category_sales"] = cursor.fetchall()

# Sales by Sub-Category
cursor.execute("""
    SELECT sub_category,
           ROUND(SUM(sales),2) AS revenue,
           ROUND(SUM(profit),2) AS profit
    FROM orders GROUP BY sub_category ORDER BY revenue DESC LIMIT 10
""")
data["subcategory_sales"] = cursor.fetchall()

# Top 10 Products
cursor.execute("""
    SELECT product_name,
           ROUND(SUM(sales),2) AS revenue,
           SUM(quantity) AS units_sold
    FROM orders GROUP BY product_name ORDER BY revenue DESC LIMIT 10
""")
data["top_products"] = cursor.fetchall()

# Regional Sales
cursor.execute("""
    SELECT region,
           ROUND(SUM(sales),2) AS revenue,
           ROUND(SUM(profit),2) AS profit,
           COUNT(DISTINCT customer_id) AS customers
    FROM orders GROUP BY region ORDER BY revenue DESC
""")
data["region_sales"] = cursor.fetchall()

# Customer Segment
cursor.execute("""
    SELECT segment,
           ROUND(SUM(sales),2) AS revenue,
           COUNT(DISTINCT customer_id) AS customers,
           ROUND(AVG(sales),2) AS avg_order
    FROM orders GROUP BY segment ORDER BY revenue DESC
""")
data["segment_sales"] = cursor.fetchall()

# Ship Mode Analysis
cursor.execute("""
    SELECT ship_mode,
           COUNT(DISTINCT order_id) AS orders,
           ROUND(AVG(DATEDIFF(ship_date, order_date)),1) AS avg_days,
           ROUND(SUM(sales),2) AS revenue
    FROM orders WHERE ship_date IS NOT NULL AND order_date IS NOT NULL
    GROUP BY ship_mode ORDER BY orders DESC
""")
data["ship_analysis"] = cursor.fetchall()

# Top 10 Customers
cursor.execute("""
    SELECT customer_name, customer_id, segment,
           ROUND(SUM(sales),2) AS total_spent,
           COUNT(DISTINCT order_id) AS total_orders
    FROM orders GROUP BY customer_name, customer_id, segment
    ORDER BY total_spent DESC LIMIT 10
""")
data["top_customers"] = cursor.fetchall()

# Yearly Revenue
cursor.execute("""
    SELECT YEAR(order_date) AS year,
           ROUND(SUM(sales),2) AS revenue,
           ROUND(SUM(profit),2) AS profit,
           COUNT(DISTINCT order_id) AS orders,
           COUNT(DISTINCT customer_id) AS customers
    FROM orders GROUP BY year ORDER BY year
""")
data["yearly_stats"] = cursor.fetchall()

os.makedirs("dashboard", exist_ok=True)
with open("dashboard/sales_data.json", "w") as f:
    json.dump(data, f, indent=2, default=str)

print("SUCCESS! dashboard/sales_data.json created")
for k, v in data.items():
    print(f"  {k}: {len(v) if isinstance(v,list) else v}")

cursor.close()
conn.close()
