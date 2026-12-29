# Distributor-Outlet-Sales--MT-NT-GT-Sales-Channel--Offline_Sales_Report-
Live, password-protected Sales Analytics &amp; Demand Forecasting Web App built with Google Apps Script, Google Sheets (as a real-time database), Chart.js, and SheetJS.

# Offline Sales Live Analytics Dashboard (Google Sheets + Apps Script)

A full-stack, serverless **Business Intelligence & Sales Analytics Web App** built with **Google Apps Script**, **Google Sheets (as a live database)**, **HTML5/CSS3**, **Chart.js**, and **SheetJS**.

Designed for **Alpino Health Foods' Offline Sales Team**, this project transforms a standard 15-column MIS Google Sheet into a live, password-protected, interactive analytics portal—eliminating manual Excel report compilation and giving sales managers real-time visibility with a single click of **Refresh Data**.

---

## 🎯 The Business Problem Solved

Before this dashboard, the Offline Sales department maintained all transaction entries in a master Google Sheet, requiring manual pivot tables, VLOOKUPs, and weekly/monthly Excel consolidation to answer basic business questions.

**This solution solves that by:**
1. **Using Google Sheets as a Live Database:** Sales officers continue entering records into the existing Google Sheet (`SalesData`), with zero change to their daily workflow.
2. **One-Click Live Sync:** Clicking **Refresh Data** in the web app fetches the latest rows directly from Google Sheets via `google.script.run`, recalculating all KPIs, charts, maps, and forecasts in the browser.
3. **Self-Serve Multi-Dimensional Analytics:** Managers can slice data across 9 dimensions (Period, Comparison Period, State, Channel, Category, Zone, Sales Person, SKU, and Party) without touching raw spreadsheet formulas.
4. **Automated Diagnostics & Offline Sharing:** Built-in date validation catches sheet entry errors (e.g., `DD-MM-YYYY` vs. month mismatches), while **Export Excel** and **Snapshot** (self-contained offline HTML) make sharing reports effortless.

---

## ✨ Key Features & Modules

### 1. 9 Interactive Analytics Views
* **📊 Dashboard Overview:** Executive KPIs (Total Sales, Billed Quantity, Active Parties, Products Sold), up to 12-month sales/quantity trend with value labels, Channel contribution donut, Top 5 Parties & Markets, insight strip (leading channel, invoice count, AOV), and **Indian FY (Apr–Mar) Quarter-to-Date (QTD)** performance.
* **🏢 Channel Performance:** Channel-wise KPI cards with period-over-period growth, 12-month channel comparison bars, channel share donut, and month-by-month channel summary table.
* **📈 Sales Trends:** Monthly average, best month, Average Order Value (AOV), and a **Daily Sales Comparison** chart (day-of-month aligned across View & Compare months) with automatic flagging of blank or month-mismatched dates.
* **👤 Sales Team:** Team KPIs (Active Reps, Leading Rep, Sales per Person), Top 10 rep rankings, contribution donut, and expandable deep-dives for **Monthly Sales + MoM%** and **Monthly Unique & New Parties** per sales person.
* **🤝 Party Analysis:** Active, Growing, and Declining party counts; Top 10 parties bar chart & 4-party trend; **Party Order Consistency** classification (*Consistent ≥80%*, *Regular ≥50%*, *Occasional ≥2 mos*, *One-time*) with Active/Missed/Lapsed status strip; Top 15 **Party × Month Heatmap**; and a clickable **Party History Drawer** featuring:
  * Month-wise sales bars, invoice count, AOV, and average order gap (days).
  * **Cross-Sell Opportunity Table** (top company SKUs this party has not purchased yet).
  * Latest order lines and one-click **Party Excel Export**.
* **🗺️ State / Region:** Interactive **India Territory SVG Map** (toggleable between Sales ₹ and Party Count, hover tooltips, click-to-filter), Top 10 states bar chart, Zone contribution donut, and expandable **Monthly Unique & New Parties by State**.
* **📦 SKU Performance:** Product KPIs, Top 10 SKUs by Sales or Quantity, Category mix donut, and an interactive **SKU × Party Coverage Matrix** (Top 10 SKUs × Top 8 Parties with period selector to spot cross-sell gaps).
* **∿ Demand Forecast:** Next-month demand projection engine using a **recent-weighted moving average** adjusted by capped last-month momentum (±15%). Supports forecasting by *SKU, Party, State, Sales Person, or Channel* over a *3, 6, 12, or All-month* lookback window, with **Confidence** ratings (*High / Medium / Low* via coefficient of variation), **Trend** badges, an explanation drawer per row, and **Forecast Excel Export**.
* **ℹ️ About Dashboard:** Built-in documentation explaining metric definitions, QTD rules, and calculation logic.

### 2. Global Filtering, Exports & Security
* **9-Dimension Slicer Bar:** Multi-select *View Period*, *Compare With*, *Channel*, *Category*, and *Sales Person*, plus single-select *State*, *Zone*, *Item/SKU*, and *Party* (dynamically cascaded). Includes click-to-drill from charts/tables and removable filter tokens.
* **Multi-Sheet Excel Export:** Generates a filter-aware `.xlsx` workbook via SheetJS (`xlsx`), plus individual **Export table to Excel** buttons on every report table and heatmap.
* **Frozen HTML Snapshot:** Exports a standalone `.html` file with all loaded data and active filters embedded—ideal for sharing read-only interactive reports via email or WhatsApp.
* **Live Date Diagnostics (`Check dates`):** Inspects stored vs. displayed dates in Google Sheets (`getSalesDateDiagnostics`) to catch formatting mismatches without altering sheet data.
* **Password Protection:** Uses Google Apps Script `PropertiesService` (`DASHBOARD_PASSWORD`) with session-based unlock and a **Lock** button.

---

## 🛠️ Tech Stack

* **Database:** Google Sheets (15-column normalized MIS schema)
* **Backend:** Google Apps Script (`Code.gs`)
* **Frontend:** Vanilla JavaScript (ES6+), HTML5, CSS3 (Sidebar Workspace UI)
* **Visualizations:** [Chart.js v4.4.0](https://www.chartjs.org/) + Custom Interactive India SVG Map
* **Excel Generation:** [SheetJS (`xlsx` v0.18.5)](https://sheetjs.com/)

---

## 📋 Google Sheet Schema (`SalesData`)

The backend reads columns by header name (order-independent) from the `SalesData` sheet:

| # | Column Header | Purpose |
|---|---|---|
| 1 | `Voucher Number` | Invoice / voucher identifier (used for distinct invoice & AOV counts) |
| 2 | `Nature` | Sales channel (normalized: `Horeca`, `GT`, `MT`, `Bulk`, `Institute`, `Nutrition`) |
| 3 | `Date` | Transaction date (supports `DD-MM-YYYY`, Excel serials, and text months) |
| 4 | `Month Name` | Reporting month name (e.g., `July`, `Aug`) |
| 5 | `Year` | Reporting year (e.g., `2026`) |
| 6 | `Party Name` | Customer / distributor name |
| 7 | `Sales Person` | Assigned sales representative |
| 8 | `State` | State / UT name (mapped to canonical names for the India SVG map) |
| 9 | `Zone` | Regional zone (North, South, East, West, etc.) |
| 10 | `Party Type` | Customer classification (e.g., `OLD` vs `NEW`) |
| 11 | `Category of SKU` | Product category |
| 12 | `Item Name` | Product / SKU name |
| 13 | `Billed Quantity` | Units sold |
| 14 | `Rate` | Unit rate |
| 15 | `Amount` | Line sales value (₹) |

---

## 🚀 Setup & Deployment

1. **Prepare your Google Sheet:**
   * Create or open your sales Google Sheet and ensure the data tab is named `SalesData` (or update the sheet GID in `findSalesSheet()` inside `Code.gs`) with the 15 column headers listed above.
2. **Open Apps Script:**
   * In Google Sheets, go to **Extensions → Apps Script**.
3. **Add the Project Files:**
   * Copy the contents of [`Code.gs`](./Code.gs) into the default `Code.gs` file.
   * Create an HTML file named `Dashboard` (`Dashboard.html`) and paste the contents of [`Dashboard.html`](./Dashboard.html).
4. **Set Your Dashboard Password:**
   * In the Apps Script editor, run `setDashboardPassword("YourStrongPassword")` once to store your password securely in `ScriptProperties` (and remove or change any default fallback in `getStoredDashboardPassword()` before publishing).
5. **Deploy as a Web App:**
   * Click **Deploy → New deployment → Web app**.
   * Set *Execute as* to **Me** and *Who has access* to your organization / **Anyone with the link**.
   * Open the deployed Web App URL, enter your password, and start exploring!

---

## 📁 Repository Structure

```text
├── Code.gs            # Google Apps Script backend (auth, sheet normalization, date parser, diagnostics)
├── Dashboard.html     # Frontend SPA (9 analytics views, India SVG map, forecast engine, Excel/Snapshot export)
└── README.md          # Project documentation
```
