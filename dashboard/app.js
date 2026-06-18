// E-Commerce Sales Analytics Dashboard
// Author: Som Shivsharan | github.com/sommmm-py

let D = null;
const charts = {};

document.addEventListener("DOMContentLoaded", () => {
  initTheme();
  loadData();
  document.getElementById("theme-toggle").addEventListener("click", toggleTheme);
});

// ─── THEME ───────────────────────────────────────────
function initTheme() {
  const t = localStorage.getItem("ec-theme") || "dark";
  applyTheme(t);
}
function toggleTheme() {
  const cur = document.documentElement.getAttribute("data-theme");
  applyTheme(cur === "dark" ? "light" : "dark");
}
function applyTheme(t) {
  document.documentElement.setAttribute("data-theme", t);
  localStorage.setItem("ec-theme", t);
  const btn = document.getElementById("theme-toggle");
  btn.querySelector(".icon-sun").style.display = t === "dark" ? "block" : "none";
  btn.querySelector(".icon-moon").style.display = t === "dark" ? "none" : "block";
  if (D) renderAllCharts();
}
const isDark = () => document.documentElement.getAttribute("data-theme") === "dark";
const cc = () => ({
  text: isDark() ? "#94a3b8" : "#475569",
  grid: isDark() ? "rgba(255,255,255,0.06)" : "rgba(0,0,0,0.05)"
});

// ─── DATA ────────────────────────────────────────────
async function loadData() {
  try {
    const res = await fetch("sales_data.json");
    if (!res.ok) throw new Error("No data");
    D = await res.json();
    renderKPIs();
    renderAllCharts();
    renderTables();
  } catch(e) {
    document.querySelector(".main").insertAdjacentHTML("afterbegin",
      `<div style="background:rgba(239,68,68,.1);border:1px solid rgba(239,68,68,.4);border-radius:12px;padding:1.5rem;margin-bottom:1.5rem;color:#ef4444;">
        <strong>Data not found.</strong> Run: <code>python export_data.py</code> then serve with <code>python -m http.server 8080</code>
      </div>`);
  }
}

// ─── KPIs ────────────────────────────────────────────
function renderKPIs() {
  const k = D.kpis;
  document.getElementById("kpi-revenue").textContent = "$" + Number(k.total_revenue).toLocaleString("en", {maximumFractionDigits:0});
  document.getElementById("kpi-orders").textContent = Number(k.total_orders).toLocaleString();
  document.getElementById("kpi-customers").textContent = Number(k.total_customers).toLocaleString();
  document.getElementById("kpi-profit").textContent = "$" + Number(k.total_profit).toLocaleString("en", {maximumFractionDigits:0});
  document.getElementById("kpi-aov").textContent = "$" + Number(k.avg_order_value).toFixed(2);
  document.getElementById("kpi-margin").textContent = k.profit_margin + "%";
}

// ─── CHARTS ──────────────────────────────────────────
function destroy(id) { if(charts[id]) { charts[id].destroy(); delete charts[id]; } }

function renderAllCharts() {
  renderMonthly();
  renderCategory();
  renderSubCat();
  renderRegion();
  renderSegment();
  renderShip();
  renderYearly();
}

// 1. Monthly Trend
function renderMonthly() {
  destroy("monthly");
  const c = cc(), data = D.monthly_trend;
  charts["monthly"] = new Chart(document.getElementById("monthlyChart"), {
    type: "line",
    data: {
      labels: data.map(d => d.month),
      datasets: [
        { label: "Revenue", data: data.map(d => d.revenue), borderColor: "#10b981", backgroundColor: "rgba(16,185,129,0.1)", fill:true, tension:.4, borderWidth:2.5, pointRadius:2, yAxisID:"y" },
        { label: "Profit",  data: data.map(d => d.profit),  borderColor: "#3b82f6", backgroundColor: "transparent", borderDash:[5,5], tension:.4, borderWidth:2, pointRadius:2, yAxisID:"y1" }
      ]
    },
    options: {
      responsive:true, maintainAspectRatio:false,
      plugins:{ legend:{ labels:{ color:c.text, font:{ family:"Outfit" } } } },
      scales:{
        x:{ grid:{ color:c.grid }, ticks:{ color:c.text, font:{family:"Outfit"}, maxTicksLimit:12 } },
        y:{ position:"left", grid:{ color:c.grid }, ticks:{ color:c.text, font:{family:"Outfit"}, callback:v=>"$"+v.toLocaleString() } },
        y1:{ position:"right", grid:{ drawOnChartArea:false }, ticks:{ color:c.text, font:{family:"Outfit"}, callback:v=>"$"+v.toLocaleString() } }
      }
    }
  });
}

// 2. Category
function renderCategory() {
  destroy("cat");
  const c = cc(), data = D.category_sales;
  charts["cat"] = new Chart(document.getElementById("categoryChart"), {
    type: "doughnut",
    data: {
      labels: data.map(d => d.category),
      datasets:[{ data: data.map(d=>d.revenue), backgroundColor:["#10b981","#3b82f6","#f59e0b"], borderWidth:2, borderColor: isDark()?"#1e293b":"#fff" }]
    },
    options:{
      responsive:true, maintainAspectRatio:false, cutout:"60%",
      plugins:{ legend:{ position:"bottom", labels:{ color:c.text, font:{family:"Outfit"}, padding:14 } } }
    }
  });
}

// 3. Sub-Category
function renderSubCat() {
  destroy("sub");
  const c = cc(), data = [...D.subcategory_sales].reverse();
  charts["sub"] = new Chart(document.getElementById("subCatChart"), {
    type:"bar",
    data:{ labels:data.map(d=>d.sub_category), datasets:[{ label:"Revenue", data:data.map(d=>d.revenue), backgroundColor:"rgba(16,185,129,0.8)", borderColor:"#10b981", borderWidth:1, borderRadius:5 }] },
    options:{ indexAxis:"y", responsive:true, maintainAspectRatio:false,
      plugins:{legend:{display:false}},
      scales:{ x:{ grid:{color:c.grid}, ticks:{color:c.text,font:{family:"Outfit"}, callback:v=>"$"+v.toLocaleString()} }, y:{grid:{display:false},ticks:{color:c.text,font:{family:"Outfit",size:11}}} }
    }
  });
}

// 4. Region
function renderRegion() {
  destroy("region");
  const c = cc(), data = D.region_sales;
  const colors = ["#10b981","#3b82f6","#f59e0b","#8b5cf6"];
  charts["region"] = new Chart(document.getElementById("regionChart"), {
    type:"bar",
    data:{ labels:data.map(d=>d.region), datasets:[
      { label:"Revenue", data:data.map(d=>d.revenue), backgroundColor:colors, borderRadius:8 },
      { label:"Profit",  data:data.map(d=>d.profit),  backgroundColor:colors.map(c=>c+"44"), borderRadius:8 }
    ]},
    options:{ responsive:true, maintainAspectRatio:false,
      plugins:{legend:{labels:{color:c.text,font:{family:"Outfit"}}}},
      scales:{ x:{grid:{display:false},ticks:{color:c.text,font:{family:"Outfit"}}}, y:{grid:{color:c.grid},ticks:{color:c.text,font:{family:"Outfit"},callback:v=>"$"+v.toLocaleString()}} }
    }
  });
}

// 5. Segment
function renderSegment() {
  destroy("seg");
  const c = cc(), data = D.segment_sales;
  charts["seg"] = new Chart(document.getElementById("segmentChart"), {
    type:"pie",
    data:{ labels:data.map(d=>d.segment), datasets:[{ data:data.map(d=>d.revenue), backgroundColor:["#3b82f6","#10b981","#f59e0b"], borderWidth:2, borderColor:isDark()?"#1e293b":"#fff" }] },
    options:{ responsive:true, maintainAspectRatio:false,
      plugins:{legend:{position:"bottom",labels:{color:c.text,font:{family:"Outfit"},padding:12}}}
    }
  });
}

// 6. Ship Mode
function renderShip() {
  destroy("ship");
  const c = cc(), data = D.ship_analysis;
  charts["ship"] = new Chart(document.getElementById("shipChart"), {
    type:"bar",
    data:{ labels:data.map(d=>d.ship_mode), datasets:[{ label:"Orders", data:data.map(d=>d.orders), backgroundColor:["#8b5cf6","#f97316","#10b981","#3b82f6"], borderRadius:8 }] },
    options:{ responsive:true, maintainAspectRatio:false,
      plugins:{legend:{display:false}},
      scales:{ x:{grid:{display:false},ticks:{color:c.text,font:{family:"Outfit",size:10}}}, y:{grid:{color:c.grid},ticks:{color:c.text,font:{family:"Outfit"}}} }
    }
  });
}

// 7. Yearly
function renderYearly() {
  destroy("yearly");
  const c = cc(), data = D.yearly_stats;
  charts["yearly"] = new Chart(document.getElementById("yearlyChart"), {
    type:"bar",
    data:{ labels:data.map(d=>d.year), datasets:[
      { label:"Revenue", data:data.map(d=>d.revenue), backgroundColor:"rgba(249,115,22,0.8)", borderRadius:8 },
      { label:"Profit",  data:data.map(d=>d.profit),  backgroundColor:"rgba(16,185,129,0.8)",  borderRadius:8 }
    ]},
    options:{ responsive:true, maintainAspectRatio:false,
      plugins:{legend:{labels:{color:c.text,font:{family:"Outfit"}}}},
      scales:{ x:{grid:{display:false},ticks:{color:c.text,font:{family:"Outfit"}}}, y:{grid:{color:c.grid},ticks:{color:c.text,font:{family:"Outfit"},callback:v=>"$"+v.toLocaleString()}} }
    }
  });
}

// ─── TABLES ──────────────────────────────────────────
function renderTables() {
  // Top Customers
  const cb = document.getElementById("customers-body");
  D.top_customers.forEach((r,i) => {
    const rc = i===0?"rank-1":i===1?"rank-2":i===2?"rank-3":"rank-other";
    const sc = r.segment==="Consumer"?"seg-consumer":r.segment==="Corporate"?"seg-corporate":"seg-home";
    const pc = Number(r.profit_generated)>=0?"profit-pos":"profit-neg";
    cb.innerHTML += `<tr>
      <td><span class="rank-badge ${rc}">${i+1}</span></td>
      <td><strong>${r.customer_name}</strong></td>
      <td><span class="seg-badge ${sc}">${r.segment}</span></td>
      <td>${r.total_orders}</td>
      <td><strong style="color:var(--green)">$${Number(r.total_spent).toLocaleString("en",{maximumFractionDigits:0})}</strong></td>
      <td class="${pc}">$${Number(r.profit_generated).toLocaleString("en",{maximumFractionDigits:0})}</td>
    </tr>`;
  });

  // Top Products
  const pb = document.getElementById("products-body");
  D.top_products.forEach((r,i) => {
    const rc = i===0?"rank-1":i===1?"rank-2":i===2?"rank-3":"rank-other";
    pb.innerHTML += `<tr>
      <td><span class="rank-badge ${rc}">${i+1}</span></td>
      <td style="max-width:280px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis" title="${r.product_name}">${r.product_name}</td>
      <td><span style="font-size:.8rem;color:var(--t2)">${r.category||""}</span></td>
      <td><strong style="color:var(--orange)">$${Number(r.revenue).toLocaleString("en",{maximumFractionDigits:0})}</strong></td>
      <td>${r.units_sold}</td>
    </tr>`;
  });
}
