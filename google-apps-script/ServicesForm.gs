/**
 * Saves requests from the /services form to the "inquiryform_gtmexamples" spreadsheet.
 * Run setup once to create the spreadsheet and see its link.
 * Deploy as its own Web app: Execute as "Me", Who has access "Anyone".
 * The signup script (Code.gs) is separate and does not need changes.
 */
const SPREADSHEET_NAME = 'inquiryform_gtmexamples';

// Opens the inquiry spreadsheet, creating it the first time.
function inquiryBook() {
  const props = PropertiesService.getScriptProperties();
  const id = props.getProperty('INQUIRY_SHEET_ID');
  if (id) return SpreadsheetApp.openById(id);
  const book = SpreadsheetApp.create(SPREADSHEET_NAME);
  book.getSheets()[0].setName('Requests')
    .appendRow(['Timestamp', 'Name', 'Email', 'Website', 'Message']);
  props.setProperty('INQUIRY_SHEET_ID', book.getId());
  return book;
}

function setup() {
  Logger.log(inquiryBook().getUrl());
}

function reply(payload) {
  return ContentService.createTextOutput(JSON.stringify(payload))
    .setMimeType(ContentService.MimeType.JSON);
}

// Trim, cap, and stop spreadsheet formula injection.
function clean(value, max) {
  const text = String(value || '').trim().slice(0, max);
  return /^[=+\-@]/.test(text) ? "'" + text : text;
}

function doPost(e) {
  const v = (e && e.parameter) || {};
  if (v.fax) return reply({ ok: true, stored: 'services' }); // hidden field only bots fill in

  const name = clean(v.name, 100);
  const email = String(v.email || '').trim().toLowerCase();
  if (!name || email.length > 200 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return reply({ ok: false, error: 'Please enter your name and a valid work email.' });
  }

  const lock = LockService.getScriptLock();
  lock.waitLock(30000);
  try {
    const sheet = inquiryBook().getSheetByName('Requests');
    sheet.appendRow([new Date(), name, clean(email, 200), clean(v.website, 200), clean(v.message, 2000)]);
    SpreadsheetApp.flush();
    return reply({ ok: true, stored: 'services' });
  } finally {
    lock.releaseLock();
  }
}
