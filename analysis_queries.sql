-- ============================================================
-- E-COMMERCE CUSTOMER & SALES ANALYTICS — SQL QUERIES
-- Dataset: Sample Superstore (Kaggle)
-- Author : Som Shivsharan | github.com/sommmm-py
-- ============================================================

USE ecommerce_analytics;

-- ============================================================
-- 1. OVERALL BUSINESS KPIs
-- ============================================================
SELECT
    ROUND(SUM(sales), 2)                              AS total_revenue,
    COUNT(DISTINCT order_id)                           AS total_orders,
    COUNT(DISTINCT customer_id)                        AS total_customers,
    ROUND(SUM(profit), 2)                             AS total_profit,
    ROUND(SUM(profit)/SUM(sales)*100, 2)              AS profit_margin_pct,
    ROUND(SUM(sales)/COUNT(DISTINCT order_id), 2)     AS avg_order_value
FROM orders;

-- ============================================================
-- 2. YEARLY REVENUE & GROWTH TREND
-- ============================================================
SELECT
    YEAR(order_date)           AS year,
    ROUND(SUM(sales), 2)       AS revenue,
    ROUND(SUM(profit), 2)      AS profit,
    COUNT(DISTINCT order_id)   AS total_orders,
    COUNT(DISTINCT customer_id) AS customers
FROM orders
GROUP BY year
ORDER BY year;

-- ============================================================
-- 3. MONTHLY SALES TREND (Best & Worst Months)
-- ============================================================
SELECT
    DATE_FORMAT(order_date, '%Y-%m')  AS month,
    ROUND(SUM(sales), 2)              AS revenue,
    ROUND(SUM(profit), 2)             AS profit,
    COUNT(DISTINCT order_id)          AS orders
FROM orders
GROUP BY month
ORDER BY month;

-- ============================================================
-- 4. SALES & PROFIT BY CATEGORY
-- ============================================================
SELECT
    category,
    ROUND(SUM(sales), 2)              AS revenue,
    ROUND(SUM(profit), 2)             AS profit,
    SUM(quantity)                      AS units_sold,
    ROUND(SUM(profit)/SUM(sales)*100, 2) AS profit_margin_pct
FROM orders
GROUP BY category
ORDER BY revenue DESC;

-- ============================================================
-- 5. TOP 10 BEST-SELLING SUB-CATEGORIES
-- ============================================================
SELECT
    sub_category,
    category,
    ROUND(SUM(sales), 2)   AS revenue,
    ROUND(SUM(profit), 2)  AS profit,
    SUM(quantity)           AS units_sold
FROM orders
GROUP BY sub_category, category
ORDER BY revenue DESC
LIMIT 10;

-- ============================================================
-- 6. LOSS-MAKING SUB-CATEGORIES (Negative Profit)
-- ============================================================
SELECT
    sub_category,
    category,
    ROUND(SUM(sales), 2)   AS revenue,
    ROUND(SUM(profit), 2)  AS profit,
    SUM(quantity)           AS units_sold
FROM orders
GROUP BY sub_category, category
HAVING profit < 0
ORDER BY profit ASC;

-- ============================================================
-- 7. REGIONAL SALES PERFORMANCE
-- ============================================================
SELECT
    region,
    ROUND(SUM(sales), 2)               AS revenue,
    ROUND(SUM(profit), 2)              AS profit,
    COUNT(DISTINCT customer_id)         AS customers,
    COUNT(DISTINCT order_id)            AS orders,
    ROUND(SUM(profit)/SUM(sales)*100, 2) AS profit_margin_pct
FROM orders
GROUP BY region
ORDER BY revenue DESC;

-- ============================================================
-- 8. TOP 10 STATES BY REVENUE
-- ============================================================
SELECT
    state,
    region,
    ROUND(SUM(sales), 2)   AS revenue,
    ROUND(SUM(profit), 2)  AS profit
FROM orders
GROUP BY state, region
ORDER BY revenue DESC
LIMIT 10;

-- ============================================================
-- 9. CUSTOMER SEGMENT ANALYSIS
-- ============================================================
SELECT
    segment,
    COUNT(DISTINCT customer_id)          AS customers,
    COUNT(DISTINCT order_id)             AS orders,
    ROUND(SUM(sales), 2)                 AS revenue,
    ROUND(AVG(sales), 2)                 AS avg_order_value,
    ROUND(SUM(profit)/SUM(sales)*100, 2) AS profit_margin_pct
FROM orders
GROUP BY segment
ORDER BY revenue DESC;

-- ============================================================
-- 10. TOP 10 CUSTOMERS BY REVENUE (VIP Customers)
-- ============================================================
SELECT
    customer_name,
    customer_id,
    segment,
    state,
    COUNT(DISTINCT order_id)   AS total_orders,
    ROUND(SUM(sales), 2)       AS total_spent,
    ROUND(SUM(profit), 2)      AS profit_generated
FROM orders
GROUP BY customer_name, customer_id, segment, state
ORDER BY total_spent DESC
LIMIT 10;

-- ============================================================
-- 11. SHIPPING MODE ANALYSIS
-- ============================================================
SELECT
    ship_mode,
    COUNT(DISTINCT order_id)                              AS orders,
    ROUND(AVG(DATEDIFF(ship_date, order_date)), 1)        AS avg_delivery_days,
    ROUND(SUM(sales), 2)                                  AS revenue,
    ROUND(SUM(sales)*100/(SELECT SUM(sales) FROM orders), 2) AS revenue_share_pct
FROM orders
WHERE ship_date IS NOT NULL
GROUP BY ship_mode
ORDER BY orders DESC;

-- ============================================================
-- 12. DISCOUNT IMPACT ON PROFIT
-- ============================================================
SELECT
    CASE
        WHEN discount = 0       THEN 'No Discount'
        WHEN discount <= 0.10   THEN '1-10%'
        WHEN discount <= 0.20   THEN '11-20%'
        WHEN discount <= 0.30   THEN '21-30%'
        ELSE 'Above 30%'
    END AS discount_bracket,
    COUNT(*)                    AS orders,
    ROUND(AVG(profit), 2)       AS avg_profit,
    ROUND(SUM(profit), 2)       AS total_profit,
    ROUND(SUM(sales), 2)        AS total_sales
FROM orders
GROUP BY discount_bracket
ORDER BY total_profit DESC;

-- ============================================================
-- 13. TOP 10 MOST PROFITABLE PRODUCTS
-- ============================================================
SELECT
    product_name,
    category,
    sub_category,
    ROUND(SUM(profit), 2)  AS total_profit,
    ROUND(SUM(sales), 2)   AS total_sales,
    SUM(quantity)           AS units_sold
FROM orders
GROUP BY product_name, category, sub_category
ORDER BY total_profit DESC
LIMIT 10;

-- ============================================================
-- 14. REPEAT CUSTOMERS vs ONE-TIME BUYERS
-- ============================================================
SELECT
    CASE
        WHEN order_count = 1 THEN 'One-Time Buyer'
        WHEN order_count BETWEEN 2 AND 5 THEN 'Occasional Buyer (2-5)'
        WHEN order_count BETWEEN 6 AND 10 THEN 'Regular Buyer (6-10)'
        ELSE 'Loyal Buyer (10+)'
    END AS customer_type,
    COUNT(*) AS customers,
    ROUND(AVG(total_spent), 2) AS avg_spent
FROM (
    SELECT
        customer_id,
        COUNT(DISTINCT order_id) AS order_count,
        SUM(sales) AS total_spent
    FROM orders
    GROUP BY customer_id
) cust_summary
GROUP BY customer_type
ORDER BY customers DESC;
