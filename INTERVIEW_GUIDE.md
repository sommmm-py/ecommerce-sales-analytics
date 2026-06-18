# 🎤 INTERVIEW GUIDE — E-Commerce Customer & Sales Analytics
## By Som Shivsharan | Data Analyst Fresher

---

## 📌 PROJECT EK LINE MEIN:
> "Maine Kaggle ke Superstore dataset pe end-to-end sales analytics kiya — MySQL mein 14 SQL queries likhi, Python se data process kiya, aur ek interactive web dashboard banaya jo live hai GitHub Pages pe."

---

## 🔴 PART 1: DATASET EXPLAIN KARO

### Q: "Aapne kaunsa dataset use kiya aur kyun?"

**Answer:**
> "Maine 'Sample Superstore' dataset use kiya jo Kaggle pe freely available hai. Yeh ek popular US retail company ka 4 saal ka sales data hai — 2016 se 2019 tak — jisme 9,994 orders hain. Maine ise isliye choose kiya kyunki:
> 1. Yeh real-world e-commerce data jaisa hai
> 2. Ismein saare important columns hain — Customer, Product, Region, Profit, Discount
> 3. Kaggle pe yeh widely used dataset hai, interviews mein bhi popular hai"

### Dataset Columns (yaad karo):
| Column | Kya hai |
|---|---|
| Order ID | Unique order identifier |
| Customer ID/Name | Customer information |
| Segment | Consumer / Corporate / Home Office |
| Region | East, West, Central, South (US) |
| Category | Furniture, Office Supplies, Technology |
| Sub-Category | Phones, Chairs, Binders etc. |
| Sales | Revenue from that order |
| Profit | Profit/Loss (can be negative!) |
| Discount | Discount applied (0.0 to 1.0) |
| Quantity | Units sold |

---

## 🔴 PART 2: SQL QUERIES EXPLAIN KARO

### Q: "Aapne kya SQL analysis kiya?"

**Answer:**
> "Maine 14 business-driven SQL queries likhi. Main important ones explain karta hoon:"

---

### 1. Overall Business KPIs
```sql
SELECT
    ROUND(SUM(sales), 2) AS total_revenue,
    COUNT(DISTINCT order_id) AS total_orders,
    ROUND(SUM(profit)/SUM(sales)*100, 2) AS profit_margin
FROM orders;
```
**Kya mila:** Revenue = $2.29M, Orders = 5,009, Profit Margin = 12.47%
**Bolo:** *"Pehle maine overall business health dekhi — KPIs nikale."*

---

### 2. Category-wise Sales & Profit
```sql
SELECT category,
       ROUND(SUM(sales), 2) AS revenue,
       ROUND(SUM(profit), 2) AS profit,
       ROUND(SUM(profit)/SUM(sales)*100, 2) AS profit_margin_pct
FROM orders GROUP BY category ORDER BY revenue DESC;
```
**Result:** Technology > Furniture > Office Supplies
**Insight:** *"Technology sabse zyada revenue laata hai. Office Supplies ka profit margin best hai."*

---

### 3. Loss-Making Sub-Categories (IMPORTANT!)
```sql
SELECT sub_category, ROUND(SUM(profit), 2) AS profit
FROM orders GROUP BY sub_category
HAVING profit < 0 ORDER BY profit ASC;
```
**Result:** Tables aur Bookcases negative profit mein hain!
**Insight:** *"Yeh critical finding thi — Tables category mein loss ho raha hai. Company ko pricing ya discount strategy change karni chahiye."*

---

### 4. Discount Impact on Profit
```sql
SELECT
    CASE WHEN discount = 0 THEN 'No Discount'
         WHEN discount <= 0.20 THEN '1-20%'
         ELSE 'Above 20%' END AS bracket,
    ROUND(AVG(profit), 2) AS avg_profit
FROM orders GROUP BY bracket;
```
**Insight:** *"Jahan discount 20% se zyada tha, wahan average profit NEGATIVE tha. Company zyada discount de ke nuksaan utha rahi thi."*

---

### 5. Customer Segmentation
```sql
SELECT
    CASE WHEN order_count = 1 THEN 'One-Time Buyer'
         WHEN order_count <= 5 THEN 'Occasional (2-5)'
         ELSE 'Loyal Customer (6+)' END AS customer_type,
    COUNT(*) AS customers
FROM (
    SELECT customer_id, COUNT(DISTINCT order_id) AS order_count
    FROM orders GROUP BY customer_id
) t GROUP BY customer_type;
```
**Insight:** *"Loyal customers zyada value laate hain. Retention pe focus karna chahiye."*

---

## 🔴 PART 3: KEY INSIGHTS (YEH ZAROOR BOLO)

### Q: "Aapko kya interesting insights mili?"

**4 Key Insights:**

> **1. Technology = Best Performer**
> Phones aur Copiers sabse zyada profit laate hain. Company ko technology products pe zyada focus karna chahiye.

> **2. Furniture = Problem Area**
> Tables aur Bookcases negative profit mein hain — high discount aur high shipping cost ki wajah se. Business recommendation: discount cap lagao ya product line review karo.

> **3. West Region = Top Revenue**
> West US region sabse zyada revenue generate karta hai. Company ko is region mein aur invest karna chahiye.

> **4. Discount Strategy Needs Fix**
> 20% se zyada discount dene par average profit negative ho jaata hai. Company ko maximum 20% discount policy banana chahiye.

---

## 🔴 PART 4: DASHBOARD EXPLAIN KARO

### Q: "Dashboard mein kya dikhaya?"

**Answer:**
> "Maine ek interactive web dashboard banaya jo live hai GitHub Pages pe. Ismein:
> - **6 KPI Cards** — Total Revenue ($2.29M), Orders, Customers, Profit, AOV, Margin
> - **Monthly Trend Chart** — 4 saal ka revenue aur profit trend (line chart)
> - **Category Breakdown** — Doughnut chart se category comparison
> - **Regional Performance** — Bar chart se 4 regions ka comparison
> - **Top 10 VIP Customers Table** — Highest spending customers
> - **Top Products Table** — Best performing products
> - **Dark/Light Mode** toggle feature"

**Live link:** `https://sommmm-py.github.io/ecommerce-sales-analytics/dashboard/`

---

## 🔴 PART 5: TECH STACK

### Q: "Aapne kaunsi technologies use ki?"

> "Maine is project mein:
> - **MySQL** — Database, 14 SQL queries
> - **Python** — mysql-connector se data fetch, JSON export
> - **HTML/CSS/JavaScript** — Interactive dashboard
> - **Chart.js** — Line, Bar, Pie, Doughnut charts
> - **GitHub Pages** — Free hosting
> - **Kaggle** — Dataset source"

---

## 🔴 PART 6: CHALLENGES FACED

### Q: "Koi challenge aaya?"

> "Haan:
> 1. **Date Format** — CSV mein MM/DD/YYYY format tha, Python mein parsing handle ki
> 2. **Discount Column** — 0 to 1 values thi, CASE WHEN se human-readable buckets banaye
> 3. **Negative Profit Discovery** — Pehle assume kiya tha sab profitable hoga, lekin SQL se pata chala Tables category mein loss ho raha hai — yeh unexpected aur valuable insight thi"

---

## 🔴 PART 7: NUMBERS YAAD RAKHO

| Metric | Value |
|---|---|
| Total Rows | 9,994 orders |
| Time Period | 2016 – 2019 (4 years) |
| Total Revenue | $2.29 Million |
| Total Profit | $286,397 |
| Profit Margin | 12.47% |
| Customers | 793 unique |
| Orders | 5,009 |
| Categories | 3 |
| Sub-Categories | 17 |
| Regions | 4 (East, West, Central, South) |
| SQL Queries | 14 |

---

## 🔴 PART 8: TRICKY QUESTIONS

### "Power BI use ki ya nahi?"
> "Mera dashboard HTML/CSS/JavaScript + Chart.js se bana hai jo Power BI ki tarah interactive hai — aur GitHub Pages pe live deploy hota hai. Power BI ke concepts mujhe pata hain — data connections, filters, drill-down — yeh sab maine apne dashboard mein implement kiya hai."

### "Aur kya analysis kar sakte ho?"
> "Haan — Customer Lifetime Value, product recommendation, cohort analysis, aur revenue forecasting bhi is dataset se possible hai."

### "Real company mein yeh kaise use hoga?"
> "Agar main kisi e-commerce company mein hota, toh yeh analysis use hota:
> - Marketing team ko batane ke liye kaun VIP customer hai
> - Finance team ko discount policy tighten karne ke liye
> - Product team ko Tables sub-category review karne ke liye"

---

## ✅ 30-SECOND PROJECT SUMMARY

> *"Maine Kaggle ke Superstore dataset pe ek end-to-end e-commerce sales analytics project kiya. 9,994 orders ka data MySQL mein import karke 14 SQL queries se business insights nikale. Sabse important finding yeh rahi ki Tables sub-category loss-making hai aur 20% se zyada discount profit ko negative kar deta hai. Phir Python se data export karke Chart.js se ek interactive dashboard banaya jo GitHub Pages pe live hai."*

---

*Som Shivsharan | somshivsharan@gmail.com*
*GitHub: https://github.com/sommmm-py*
*LinkedIn: https://linkedin.com/in/som-shivsharan-ba627636a*
