# Distributor-Outlet-Sales--MT-NT-GT-Sales-Channel--Offline_Sales_Report-
Live, password-protected Sales Analytics &amp; Demand Forecasting Web App built with Google Apps Script, Google Sheets (as a real-time database), Chart.js, and SheetJS.

# Offline Sales Live Analytics Dashboard (Google Sheets + Apps Script)

A full-stack, serverless **Business Intelligence & Sales Analytics Web App** built with **Google Apps Script**, **Google Sheets (as a live database)**, **HTML5/CSS3**, **Chart.js**, and **SheetJS**.

Originally built for **Alpino Health Foods' Offline Sales Team**, this solution turns a standard 15-column MIS Google Sheet into a live, password-protected analytics portal—eliminating manual Excel reporting and giving sales teams, management, and company owners real-time visibility on any device.

---

## 🎯 The Problem Solved & Automation Impact

### Before This Dashboard
* Sales officers entered daily transactions into a master Google Sheet, but turning that raw data into insights required hours of manual Excel downloads, VLOOKUPs, pivot tables, and chart formatting.
* Reports were static and outdated the moment a new invoice was added to the sheet.
* Management and company owners had to wait for analysts to send weekly or monthly PDFs/Excels just to check QTD growth, rep performance, or customer retention.

### What This Automation Solves
1. **Google Sheets as a Live Database:** Sales officers continue entering records into the exact same Google Sheet (`SalesData`)—zero change to their daily workflow.
2. **One-Click Live Sync:** Clicking **Refresh Data** in the dashboard pulls the latest sheet entries in real time via `google.script.run` and recalculates every KPI, chart, map, and forecast automatically.
3. **Automated Data Cleaning & Normalization:** The backend (`Code.gs`) automatically reads columns by header name, normalizes channel spellings (e.g., `Horeca`, `GT`, `MT`, `Bulk`, `Institute`, `Nutrition`), and parses mixed date formats (Indian `DD-MM-YYYY`, Excel serials, text months).
4. **Automated Insights & Forecasting:** Automatically computes Indian Financial Year (Apr–Mar) Quarter-to-Date (QTD) metrics, Month-over-Month (MoM%) growth, party buying consistency, SKU cross-sell gaps, and next-month demand forecasts.

---

## 👥 Value for Stakeholders, Management & Company Owners

* **For Sales Officers (Data Entry):** Zero extra work—just keep updating the Google Sheet as usual.
* **For Sales Managers & Stakeholders:** Self-serve filtering across 9 dimensions (*Period, Comparison Period, State, Channel, Category, Zone, Sales Person, SKU, Party*). Drill down into any rep, state, or party in seconds without asking an analyst for a custom report.
* **For Management & Company Owners:** Instant executive visibility into revenue, billed units, active/growing/declining parties, territory coverage on an interactive India map, and demand projections—available 24/7 from a laptop or phone, with one-click **Export Excel** and offline **Snapshot** sharing for review meetings.

---

## ⚖️ Why This Dashboard vs. Excel or Paid BI Tools

| Feature | This Apps Script Dashboard | Manual Excel Spreadsheets | Paid BI Tools (Power BI / Tableau) |
|---|---|---|---|
| **Cost** | **₹0 / Free** (runs on Google Workspace / Gmail) | Free / Office license | Paid per-user licenses for sharing |
| **Live Data Sync** | **One-click Refresh Data** directly from Google Sheets | Static; breaks or goes stale after download | Requires scheduled refresh / gateways |
| **Accessibility** | **Any device** (PC, tablet, mobile) via Web App URL | File sharing / version chaos (`Final_v3.xlsx`) | Requires app/workspace setup |
| **Security** | **Google Account + Password Overlay** (`ScriptProperties`) | Easy to accidentally edit/delete formulas | Complex workspace permissions |
| **Custom FMCG Logic** | Built-in Indian FY QTD, Party Consistency, SKU × Party Matrix & Forecast | Must be rebuilt manually every month | Requires DAX / custom modeling |
| **Offline Sharing** | **Frozen HTML Snapshot** (interactive offline file) + **Multi-sheet Excel** | Static workbook only | Requires paid export / PDF |

---

## 🔄 How It Works (Architecture & Data Flow)

```mermaid
flowchart LR
    A["Sales Officers<br/>(Enter Daily Sales)"] -->|"Update Rows"| B["Google Sheet: SalesData<br/>(15-Column Live Database)"]
    B -->|"Read & Normalize<br/>(Header Map, Dates, Channels)"| C["Google Apps Script<br/>(Code.gs Backend)"]
    C -->|"Password Check<br/>(ScriptProperties)"| D["Web App UI<br/>(Dashboard.html)"]
    D -->|"9 Analytics Views, Filters,<br/>India Map, Forecast & Exports"| E["Management, Owners &<br/>Sales Team (Any Device)"]
    E -->|"Click 'Refresh Data'"| C
```

---

## 🔐 Deployment, Security & How Users Access It

This dashboard is deployed as a **Google Apps Script Web App**, which means:
* **Cross-Device Access:** Works on any desktop, laptop, tablet, or smartphone with a browser and a Google account—no software installation required.
* **Two-Layer Security:**
  1. **Google Account Access:** Hosted securely on Google Apps Script with access controlled by your deployment settings.
  2. **Dashboard Password Lock:** Protected by a custom password screen backed by `PropertiesService.getScriptProperties()` (`DASHBOARD_PASSWORD`) and a **Lock** button to end a session.

### How End Users Access the Dashboard
1. **Open the Web App Link** shared by the admin on any browser (mobile or desktop).
2. **Sign in with a Google Account** (if prompted by Google Workspace/deployment permissions).
3. **Enter the Dashboard Password** on the lock screen and click **Unlock Dashboard**.
4. **Explore & Refresh:** View live metrics across all 9 tabs. Whenever new entries are added to the Google Sheet, click **Refresh Data** in the top bar to pull the latest numbers immediately.
5. **Share or Lock:** Use **Export Excel** for `.xlsx` reports, **Snapshot** to download a frozen interactive HTML copy, or **Lock** when finished.

---

## ✨ Complete Dashboard Functionality

### 9 Interactive Analytics Views
1. **📊 Dashboard Overview:** Executive KPIs (Total Sales, Billed Quantity, Active Parties, Products Sold), up to 12-month sales/quantity trend with value labels, Channel contribution donut, Top 5 Parties & Markets, insight strip (leading channel, invoice count, AOV), and **Indian FY (Apr–Mar) Quarter-to-Date (QTD)** performance.
2. **🏢 Channel Performance:** Channel-wise KPI cards with comparison growth, 12-month channel comparison bars, channel share donut, and month-by-month channel summary table.
3. **📈 Sales Trends:** Monthly average, best month, Average Order Value (AOV), and a **Daily Sales Comparison** chart (day-of-month aligned across View & Compare months) with automatic flagging of blank or month-mismatched dates.
4. **👤 Sales Team:** Team KPIs (Active Reps, Leading Rep, Sales per Person), Top 10 rep rankings, contribution donut, and expandable deep-dives for **Monthly Sales + MoM%** and **Monthly Unique & New Parties** per sales person.
5. **🤝 Party Analysis:** Active, Growing, and Declining party counts; Top 10 parties bar chart & 4-party trend; **Party Order Consistency** classification (*Consistent ≥80%*, *Regular ≥50%*, *Occasional ≥2 mos*, *One-time*) with Active/Missed/Lapsed status strip; Top 15 **Party × Month Heatmap**; and a clickable **Party History Drawer** featuring:
   * Month-wise sales bars, invoice count, AOV, and average order gap (days).
   * **Cross-Sell Opportunity Table** (top company SKUs this party has not purchased yet).
   * Latest order lines and one-click **Party Excel Export**.
6. **🗺️ State / Region:** Interactive **India Territory SVG Map** (toggleable between Sales ₹ and Party Count, hover tooltips, click-to-filter), Top 10 states bar chart, Zone contribution donut, and expandable **Monthly Unique & New Parties by State**.
7. **📦 SKU Performance:** Product KPIs, Top 10 SKUs by Sales or Quantity, Category mix donut, and an interactive **SKU × Party Coverage Matrix** (Top 10 SKUs × Top 8 Parties with period selector to spot cross-sell gaps).
8. **∿ Demand Forecast:** Next-month demand projection engine using a **recent-weighted moving average** adjusted by capped last-month momentum (±15%). Supports forecasting by *SKU, Party, State, Sales Person, or Channel* over a *3, 6, 12, or All-month* lookback window, with **Confidence** ratings (*High / Medium / Low* via coefficient of variation), **Trend** badges, an explanation drawer per row, and **Forecast Excel Export**.
9. **ℹ️ About Dashboard:** Built-in user guide explaining metric definitions, QTD rules, and calculation logic.

### Additional Tools & Controls
* **9-Dimension Slicer Bar:** Multi-select *View Period*, *Compare With*, *Channel*, *Category*, and *Sales Person*, plus single-select *State*, *Zone*, *Item/SKU*, and *Party* (dynamically cascaded). Includes click-to-drill from charts/tables and removable filter tokens.
* **Multi-Sheet & Table Excel Export:** Filter-aware `.xlsx` workbook export via SheetJS (`xlsx`), plus **Export table to Excel** buttons on every table and heatmap.
* **Frozen HTML Snapshot:** Exports a standalone `.html` file with all loaded data and active filters embedded for offline viewing.
* **Live Date Diagnostics (`Check dates`):** Inspects stored vs. displayed dates in Google Sheets (`getSalesDateDiagnostics`) to catch formatting mismatches without altering sheet data.

---

## 🛠️ Tech Stack

* **Database:** Google Sheets (15-column normalized MIS schema)
* **Backend:** Google Apps Script (`Code.gs`)
* **Frontend:** Vanilla JavaScript (ES6+), HTML5, CSS3 (Sidebar Workspace UI)
* **Visualizations:** [Chart.js v4.4.0](https://www.chartjs.org/) + Custom Interactive India SVG Map
* **Excel Generation:** [SheetJS (`xlsx` v0.18.5)](https://sheetjs.com/)

---

## 🚀 Universal Setup Guide (For Any FMCG Company or Offline Sales Team)

Any FMCG company or offline sales team can plug their own sales data into this template and launch their live dashboard in under 10 minutes:

### Step 1: Prepare Your Google Sheet (`SalesData`)
Create a Google Sheet with a tab named **`SalesData`** (or update the sheet GID in `findSalesSheet()` inside `Code.gs`). Ensure Row 1 contains these exact **15 column headers** (order does not matter, as `Code.gs` maps columns by header name):

| # | Column Header | Example / Purpose |
|---|---|---|
| 1 | `Voucher Number` | Invoice / voucher ID (e.g., `INV-1042`) — used for invoice & AOV counts |
| 2 | `Nature` | Sales channel (e.g., `GT`, `MT`, `Horeca`, `Bulk`, `Institute`, `Nutrition`) |
| 3 | `Date` | Transaction date (`DD-MM-YYYY`, Google Sheet Date, or text month) |
| 4 | `Month Name` | Reporting month (e.g., `July`, `Aug`) |
| 5 | `Year` | Reporting year (e.g., `2026`) |
| 6 | `Party Name` | Customer / distributor / retailer name |
| 7 | `Sales Person` | Assigned sales officer / rep |
| 8 | `State` | State / UT name (automatically mapped onto the India SVG map) |
| 9 | `Zone` | Sales zone (e.g., `North`, `West`, `South`, `East`) |
| 10 | `Party Type` | Customer status (e.g., `OLD` or `NEW` for new-party tracking) |
| 11 | `Category of SKU` | Product category (e.g., `Peanut Butter`, `Oats`) |
| 12 | `Item Name` | Product / SKU name |
| 13 | `Billed Quantity` | Units sold |
| 14 | `Rate` | Unit rate |
| 15 | `Amount` | Line sales value (₹) |

*(Tip: If `SalesData` does not exist yet, running `getOrCreateSheet()` in `Code.gs` will automatically create and style the 15-column header row for you.)*

### Step 2: Add the Apps Script Files
1. In your Google Sheet, click **Extensions → Apps Script**.
2. Replace the contents of `Code.gs` with [`Code.gs`](./Code.gs) from this repository.
3. Click **+ (Add a file) → HTML**, name it `Dashboard` (creating `Dashboard.html`), and paste the contents of [`Dashboard.html`](./Dashboard.html).
4. *(Optional)* Customize the brand title/footer in `Dashboard.html` for your company name.

### Step 3: Configure Your Dashboard Password
1. In the Apps Script editor, run `setDashboardPassword("YourStrongPassword")` once (or call it from a temporary test function) to save your password in `ScriptProperties`.
2. Remove or replace the default fallback string in `getStoredDashboardPassword()` inside `Code.gs` before sharing the repository.

### Step 4: Deploy as a Live Web App
1. Click **Deploy → New deployment**.
2. Select **Web app** as the deployment type.
3. Set **Execute as:** `Me` (so the script reads your Google Sheet).
4. Set **Who has access:** `Anyone with a Google account` (or restrict to your company's Google Workspace domain).
5. Click **Deploy**, authorize the permissions, and copy the **Web App URL**.
6. Share the Web App URL and password with your sales team, management, and company owners!

---

## 📁 Repository Structure

```text
├── Code.gs            # Google Apps Script backend (auth, sheet normalization, date parser, diagnostics)
├── Dashboard.html     # Frontend SPA (9 analytics views, India SVG map, forecast engine, Excel/Snapshot export)
└── README.md          # Project documentation, architecture diagram & universal setup guide
```

