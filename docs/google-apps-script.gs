/**
 * NetPoint CBT & Cyber Cafe — private Google Sheets web app.
 *
 * This script must be bound to the destination spreadsheet. Set the
 * NETPOINT_API_TOKEN script property before deploying the web app.
 */
const API_TOKEN_PROPERTY = "NETPOINT_API_TOKEN";
const HEADERS = ["Timestamp", "Name", "Email", "Phone", "Service", "Message", "Label"];

function doPost(e) {
  if (!isAuthorized_(e)) {
    return jsonResponse_({ ok: false, error: "Unauthorized." });
  }

  try {
    var data = JSON.parse((e && e.postData && e.postData.contents) || "{}");
    if (!data || typeof data !== "object" || Array.isArray(data)) {
      throw new Error("Expected an enquiry object.");
    }

    var sheet = getSheet_();
    ensureHeaders_(sheet);
    sheet.appendRow([
      safeCell_(data.Timestamp, 80),
      safeCell_(data.Name, 200),
      safeCell_(data.Email, 320),
      safeCell_(data.Phone, 50) || "N/A",
      safeCell_(data.Service, 120),
      safeCell_(data.Message, 5000),
      normalizeLabel_(data.Label),
    ]);

    return jsonResponse_({ ok: true });
  } catch (err) {
    console.error("Enquiry append failed: " + String(err));
    return jsonResponse_({ ok: false, error: "Could not save the enquiry." });
  }
}

function doGet(e) {
  if (!isAuthorized_(e)) {
    return jsonResponse_({ ok: false, error: "Unauthorized." });
  }

  try {
    var sheet = getSheet_();
    ensureHeaders_(sheet);
    var rows = sheet.getDataRange().getDisplayValues();
    var csv = rows.map(function (row) {
      return row.map(csvCell_).join(",");
    }).join("\r\n");

    return ContentService.createTextOutput(csv)
      .setMimeType(ContentService.MimeType.CSV);
  } catch (err) {
    console.error("Enquiry read failed: " + String(err));
    return jsonResponse_({ ok: false, error: "Could not read enquiries." });
  }
}

function isAuthorized_(e) {
  var expected = PropertiesService.getScriptProperties()
    .getProperty(API_TOKEN_PROPERTY);
  var received = e && e.parameter && e.parameter.token;
  return Boolean(expected && received && expected === received);
}

function getSheet_() {
  var spreadsheet = SpreadsheetApp.getActiveSpreadsheet();
  if (!spreadsheet) throw new Error("Bind this script to the enquiry spreadsheet.");
  return spreadsheet.getSheets()[0];
}

function ensureHeaders_(sheet) {
  if (sheet.getLastRow() === 0) sheet.appendRow(HEADERS);
}

function safeCell_(value, maxLength) {
  var text = value == null ? "" : String(value).trim().slice(0, maxLength);
  // Stop submitted values from being interpreted as spreadsheet formulas.
  return /^[=+@-]/.test(text) ? "'" + text : text;
}

function normalizeLabel_(value) {
  var label = String(value || "").toUpperCase();
  return label === "HOT" || label === "CHECK" ? label : "WARM";
}

function csvCell_(value) {
  return '"' + String(value == null ? "" : value).replace(/"/g, '""') + '"';
}

function jsonResponse_(value) {
  return ContentService.createTextOutput(JSON.stringify(value))
    .setMimeType(ContentService.MimeType.JSON);
}
