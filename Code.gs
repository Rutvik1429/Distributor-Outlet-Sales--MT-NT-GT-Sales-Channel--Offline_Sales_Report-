/**
 * Primary_Offline Sales – MTD Dashboard GAS Backend
 * Serves the web app and acts as the database layer directly reading from Google Sheets.
 * Database: Google Sheet contains the 15-column raw MIS schema.
 * Security: Script Properties password protection.
 */

var DATE_IMPORT_VERSION = "2026-10-26-v3";
var SALES_HEADERS = ["Voucher Number", "Nature", "Date", "Month Name", "Year", "Party Name", "Sales Person", "State", "Zone", "Party Type", "Category of SKU", "Item Name", "Billed Quantity", "Rate", "Amount"];

/**
 * Security: Retrieve the dashboard password from Script Properties.
 * Fallback password '****' is used until configured in Script Properties.
 */
function getStoredDashboardPassword() {
  var props = PropertiesService.getScriptProperties();
  var pass = props.getProperty("DASHBOARD_PASSWORD");
  return pass ? pass : "****";
}

/**
 * Utility function to set or change the password directly from the Apps Script editor.
 * Run this function with your desired password: e.g. setDashboardPassword("MySecretPass");
 */
function setDashboardPassword(newPassword) {
  if (!newPassword || typeof newPassword !== 'string' || !newPassword.trim()) {
    throw new Error("Password cannot be blank.");
  }
  PropertiesService.getScriptProperties().setProperty("DASHBOARD_PASSWORD", newPassword.trim());
  Logger.log("Dashboard password successfully updated in Script Properties!");
  return "Password successfully updated!";
}

/**
 * Verifies if the provided password matches the stored password.
 */
function verifyDashboardPassword(providedPassword) {
  var stored = getStoredDashboardPassword();
  return String(providedPassword || '').trim() === stored.trim();
}

var MONTH_MAP = {
  'january': 'Jan', 'jan': 'Jan',
  'february': 'Feb', 'feb': 'Feb',
  'march': 'Mar', 'mar': 'Mar',
  'april': 'Apr', 'apr': 'Apr',
  'may': 'May',
  'june': 'Jun', 'jun': 'Jun',
  'july': 'Jul', 'jul': 'Jul',
  'august': 'Aug', 'aug': 'Aug', 'agt': 'Aug',
  'september': 'Sep', 'sep': 'Sep',
  'october': 'Oct', 'oct': 'Oct',
  'november': 'Nov', 'nov': 'Nov',
  'december': 'Dec', 'dec': 'Dec', 'des': 'Dec'
};

function formatMonthYearLabel(monthName, year) {
  var m = String(monthName || '').trim().toLowerCase();
  var y = String(year || '').trim();
  if (!m || !y) return '';
  var mm = MONTH_MAP[m] || (m.charAt(0).toUpperCase() + m.slice(1, 3));
  var yy = y.length === 4 ? y.slice(-2) : y;
  return mm + '-' + yy;
}

/** Read either the current sheet or the previous Party Alias layout by header name. */
function normaliseSalesSheetValues(values) {
  if (!values || !values.length || values.every(function(row) {
    return row.every(function(cell) { return cell === '' || cell == null; });
  })) return [SALES_HEADERS.slice()];
  var names = values[0].map(function(name) { return String(name || '').trim().replace(/\s+/g, ' ').toLowerCase(); });
  var indices = SALES_HEADERS.map(function(name) { return names.indexOf(name.toLowerCase()); });
  var missing = SALES_HEADERS.filter(function(name, index) { return indices[index] < 0; });
  if (missing.length) throw new Error('SalesData is missing columns: ' + missing.join(', ') + '.');
  return [SALES_HEADERS.slice()].concat(values.slice(1).map(function(row) {
    return indices.map(function(index) { return row[index] == null ? '' : row[index]; });
  }));
}

function doGet(e) {
  return HtmlService.createHtmlOutputFromFile('Dashboard')
      .setTitle('Primary_Offline Sales – MTD Dashboard')
      .setXFrameOptionsMode(HtmlService.XFrameOptionsMode.ALLOWALL)
      .addMetaTag('viewport', 'width=device-width, initial-scale=1');
}

function findSalesSheet(ss) {
  var sheets = ss.getSheets();
  for (var i = 0; i < sheets.length; i++) {
    if (sheets[i].getSheetId().toString() === "1688144895") {
      return sheets[i];
    }
  }
  return ss.getSheetByName("SalesData");
}

function cleanGasNumber(v) {
  if (v == null || v === '') return 0;
  if (typeof v === 'number') return isFinite(v) ? v : 0;
  var s = String(v).replace(/[^\d.-]/g, '');
  var n = Number(s);
  return isFinite(n) ? n : 0;
}

/**
 * Helper to get the database sheet by GID (1688144895) or name, or create it if missing.
 * Raw 15 columns matching Excel format:
 * "Voucher Number", "Nature", "Date", "Month Name", "Year", "Party Name", "Sales Person", 
 * "State", "Zone", "Party Type", "Category of SKU", "Item Name", "Billed Quantity", "Rate", "Amount"
 */
function getOrCreateSheet() {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var sheet = findSalesSheet(ss);
  
  // Fallback to creating a new sheet
  if (!sheet) {
    sheet = ss.insertSheet("SalesData");
    var headers = [SALES_HEADERS.slice()];
    sheet.getRange(1, 1, 1, SALES_HEADERS.length).setValues(headers);
    
    // Apply styling to header
    var headerRange = sheet.getRange(1, 1, 1, SALES_HEADERS.length);
    headerRange.setFontWeight("bold");
    headerRange.setBackground("#037A3F");
    headerRange.setFontColor("#FFFFFF");
    headerRange.setHorizontalAlignment("left");
    sheet.setFrozenRows(1);
    
    // Auto-resize columns
    sheet.autoResizeColumns(1, SALES_HEADERS.length);
  }
  return sheet;
}

/**
 * Loads all transaction rows directly from the Google Sheet and groups them by month.
 * Extracts day and maps indices from the normalized 15-column layout.
 * Requires valid password authentication.
 */
function getSalesData(password) {
  if (!verifyDashboardPassword(password)) {
    throw new Error("Unauthorized: Invalid dashboard password.");
  }
  
  var sheet = getOrCreateSheet();
  var range = sheet.getDataRange();
  var values = normaliseSalesSheetValues(range.getValues());
  
  var DATA = { months: [], data: {} };
  
  // Return empty data if only header row exists
  if (values.length <= 1) {
    return DATA;
  }
  
  for (var i = 1; i < values.length; i++) {
    var row = values[i];
    var mName = String(row[3] || '').trim();
    var mYear = String(row[4] || '').trim();
    if (!mName || !mYear) continue;
    
    var mLabel = formatMonthYearLabel(mName, mYear);
    if (!mLabel) continue;
    var mm = mLabel.split('-')[0];
    
    if (!DATA.data[mLabel]) {
      DATA.data[mLabel] = { label: mLabel, rows: [] };
      DATA.months.push(mLabel);
    }
    
    // Parse Date to extract the day number
    var parsedD = parseGasDate(row[2]);
    var expectedMonth = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'].indexOf(mm);
    var expectedYear = Number(mYear.length === 2 ? '20' + mYear : mYear);
    var dateIssue = !parsedD ? 'invalid' : (parsedD.getMonth() !== expectedMonth || parsedD.getFullYear() !== expectedYear) ? 'month-mismatch' : '';
    var dayVal = dateIssue ? null : parsedD.getDate();
    
    DATA.data[mLabel].rows.push({
      inv: String(row[0] || '').trim(),
      d: dayVal,
      dateIssue: dateIssue,
      party: String(row[5] || '').trim(),
      sp: String(row[6] || '').trim(),
      state: String(row[7] || '').trim(),
      zone: String(row[8] || '').trim(),
      ptype: String(row[9] || '').trim(),
      nob: normaliseNob(String(row[1] || '').trim()),
      cat: String(row[10] || '').trim(),
      sku: String(row[11] || '').trim(),  // Item Name
      qty: cleanGasNumber(row[12]),       // Billed Quantity
      amt: cleanGasNumber(row[14])        // Amount
    });
  }
  
  // Sort months chronologically
  var sortedMonths = sortMonthsHelper(DATA.months);
  DATA.months = sortedMonths;
  
  return DATA;
}

/** Inspect saved dates without changing the sheet. Requires valid password authentication. */
function getSalesDateDiagnostics(selectedMonths, password) {
  if (!verifyDashboardPassword(password)) {
    throw new Error("Unauthorized: Invalid dashboard password.");
  }
  
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var sheet = findSalesSheet(ss);
  var months = Array.isArray(selectedMonths) ? selectedMonths : [];
  if (!sheet) {
    return {version: DATE_IMPORT_VERSION, sheet: 'SalesData (not found)', months: months, checked: 0, valid: 0, blank: 0, unreadable: 0, mismatch: 0, examples: [], validExamples: []};
  }
  var range = sheet.getDataRange();
  var raw = range.getValues();
  var shown = range.getDisplayValues();
  var values = normaliseSalesSheetValues(raw);
  var dateColumn = (raw[0] || []).map(function(v) { return String(v || '').trim().replace(/\s+/g, ' ').toLowerCase(); }).indexOf('date');
  var report = {version: DATE_IMPORT_VERSION, sheet: sheet.getName(), months: months, checked: 0, valid: 0, blank: 0, unreadable: 0, mismatch: 0, examples: [], validExamples: []};
  for (var i = 1; i < values.length; i++) {
    var row = values[i];
    if (row.every(function(v) { return v === '' || v == null; })) continue;
    var year = String(row[4] || '').trim();
    var label = formatMonthYearLabel(row[3], year);
    if (months.length && months.indexOf(label) === -1) continue;
    report.checked++;
    var value = row[2], date = parseGasDate(value);
    var actualLabel = date ? ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'][date.getMonth()] + '-' + String(date.getFullYear()).slice(-2) : '';
    var expectedYear = Number(year.length === 2 ? '20' + year : year);
    var status = value == null || String(value).trim() === '' ? 'blank' : !date ? 'unreadable' : actualLabel !== label || date.getFullYear() !== expectedYear ? 'mismatch' : 'valid';
    report[status]++;
    var sample = {
      row: i + 1,
      month: label || String(row[3]) + ' ' + year,
      displayed: dateColumn < 0 ? '' : String((shown[i] || [])[dateColumn] || ''),
      stored: value instanceof Date ? (isNaN(value.getTime()) ? 'Invalid Date object' : value.toISOString()) : String(value == null ? '' : value),
      type: value instanceof Date ? 'Date object' : typeof value,
      parsed: date ? String(date.getDate()).padStart(2, '0') + '-' + String(date.getMonth() + 1).padStart(2, '0') + '-' + date.getFullYear() : '',
      day: status === 'valid' ? date.getDate() : null,
      status: status
    };
    if (status === 'valid') { if (report.validExamples.length < 3) report.validExamples.push(sample); }
    else if (report.examples.length < 12) report.examples.push(sample);
  }
  return report;
}

/**
 * Flexible date parser supporting Indian format and text month names for GAS backend.
 */
function parseGasDate(value) {
  if (value == null || value === '') return null;
  if (value instanceof Date) return isNaN(value.getTime()) ? null : value;
  function checked(year, month, day) {
    if (year < 100) year += 2000;
    var date = new Date(year, month - 1, day);
    return date.getFullYear() === year && date.getMonth() === month - 1 && date.getDate() === day ? date : null;
  }
  if (typeof value === 'number') {
    if (!isFinite(value)) return null;
    var serial = new Date((Math.floor(value) - 25569) * 86400000);
    return isNaN(serial.getTime()) ? null : checked(serial.getUTCFullYear(), serial.getUTCMonth() + 1, serial.getUTCDate());
  }
  var text = String(value).trim(), match;
  match = text.match(/^(\d{4})[-\/.](\d{1,2})[-\/.](\d{1,2})(?:[ T].*)?$/);
  if (match) return checked(+match[1], +match[2], +match[3]);
  match = text.match(/^(\d{1,2})[-\/.](\d{1,2})[-\/.](\d{2}|\d{4})(?:[ T].*)?$/);
  if (match) {
    var day = +match[1], month = +match[2];
    // Recognize unambiguous month/day dates, but prefer Indian day/month order.
    if (month > 12 && day <= 12) { var swap = day; day = month; month = swap; }
    return checked(+match[3], month, day);
  }
  match = text.match(/^(\d{1,2})[-\s\/.]([A-Za-z]+)[-\s\/.](\d{2}|\d{4})(?:[ T].*)?$/);
  if (match) {
    var names = ['jan','feb','mar','apr','may','jun','jul','aug','sep','oct','nov','dec'];
    var monthIndex = names.indexOf(match[2].slice(0,3).toLowerCase());
    return monthIndex < 0 ? null : checked(+match[3], monthIndex + 1, +match[1]);
  }
  var fallback = new Date(text);
  return isNaN(fallback.getTime()) ? null : fallback;
}

function normaliseNob(raw) {
  if(!raw) return '';
  var key = String(raw).trim().toLowerCase();
  var NOB_NORM = {
    'horeca'  : 'Horeca',
    'horreca' : 'Horeca',
    'horecca' : 'Horeca',
    'gt'      : 'GT',
    'mt'      : 'MT',
    'bulk'    : 'Bulk',
    'institute': 'Institute',
    'nutrition': 'Nutrition'
  };
  return NOB_NORM[key] || String(raw).trim();
}

/**
 * Sorts month labels chronologically
 */
function sortMonthsHelper(months) {
  if (!months || !months.length) return [];
  var MONTH_NAMES = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];
  return months.slice().sort(function(a, b) {
    var ap = a.split('-');
    var bp = b.split('-');
    var ay = parseInt(ap[1], 10);
    var by = parseInt(bp[1], 10);
    if (ay !== by) return ay - by;
    var am = MONTH_NAMES.indexOf(ap[0]);
    var bm = MONTH_NAMES.indexOf(bp[0]);
    return am - bm;
  });
}
