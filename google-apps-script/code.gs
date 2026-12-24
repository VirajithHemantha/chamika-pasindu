const SPREADSHEET_ID = '1STtwuzOKiMnnmdK59bXXCFTrdnqlfX2C6Ll0sNMXNf8';

const TABS = {
  RSVP: { headers: ['Timestamp', 'Full Name', 'Guests'], fields: ['fullName', 'guests'] },
  WISH: { headers: ['Timestamp', 'Name', 'Message'], fields: ['name', 'message'] },
};

// Run this once from the editor: it asks for permission and creates both tabs.
function setup() {
  Object.keys(TABS).forEach(getSheet_);
}

function doPost(e) {
  try {
    const data = (e && e.parameter) || {};
    const key = String(data.sheet || '').toUpperCase();
    if (!TABS[key]) return json_({ ok: false, error: 'Invalid sheet. Use RSVP or WISH.' });

    const values = TABS[key].fields.map(function (field) { return clean_(data[field]); });
    getSheet_(key).appendRow([new Date()].concat(values));
    return json_({ ok: true });
  } catch (error) {
    return json_({ ok: false, error: String(error) });
  }
}

function doGet() {
  return json_({ ok: true, message: 'Wedding form endpoint is running.' });
}

function getSheet_(name) {
  const ss = SpreadsheetApp.openById(SPREADSHEET_ID);
  const sheet = ss.getSheetByName(name) || ss.insertSheet(name);
  if (sheet.getLastRow() === 0) sheet.appendRow(TABS[name].headers);
  return sheet;
}

// Stops text typed by guests from running as a spreadsheet formula.
function clean_(value) {
  const text = String(value || '').trim();
  return /^[=+\-@]/.test(text) ? "'" + text : text;
}

function json_(data) {
  return ContentService
    .createTextOutput(JSON.stringify(data))
    .setMimeType(ContentService.MimeType.JSON);
}
