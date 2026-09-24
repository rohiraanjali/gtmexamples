/**
 * Deploy this as a Web app. The sheet ID is explicit so this works whether the
 * Apps Script project is bound to the spreadsheet or standalone.
 */
const SPREADSHEET_ID = '1eXKJY3olVdqCPfiuqlZifj2fWSporZ5w3y8f_8wzMD0';
const HANDLER_VERSION = 'verified-proxy-v3';

function jsonResponse(payload) {
  return ContentService.createTextOutput(JSON.stringify(payload))
    .setMimeType(ContentService.MimeType.JSON);
}

function doPost(e) {
  const values = e && e.parameter ? e.parameter : {};
  const email = String(values.email || '').trim().toLowerCase();
  const configuredSecret = PropertiesService.getScriptProperties().getProperty('SIGNUP_PROXY_SECRET');

  if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return jsonResponse({ ok: false, status: 400, error: 'A valid email is required.' });
  }

  // Apps Script cannot open raw SMTP sockets. The same-origin serverless proxy
  // performs the MX, mailbox, and disposable-domain checks before this handler
  // is called; this guard ensures unverified clients can never append a row.
  if (!configuredSecret ||
      String(values.proxySecret || '') !== configuredSecret ||
      String(values.verifiedEmail || '').trim().toLowerCase() !== email ||
      String(values.verificationStatus || '').toLowerCase() !== 'valid') {
    return jsonResponse({ ok: false, status: 400, error: 'Please enter a valid, active global email address.' });
  }

  // The lock makes the email check and append atomic, so two fast requests
  // cannot both create a row for the same address.
  const lock = LockService.getScriptLock();
  lock.waitLock(30000);
  try {
    const sheet = SpreadsheetApp.openById(SPREADSHEET_ID).getSheets()[0];
    let lastRow = sheet.getLastRow();
    let lastColumn = Math.max(sheet.getLastColumn(), 4);
    let headers;
    if (lastRow === 0) {
      headers = ['Timestamp', 'Email', 'Source', 'Subscribed At'];
      sheet.getRange(1, 1, 1, headers.length).setValues([headers]);
      lastRow = 1;
      lastColumn = headers.length;
    } else {
      headers = sheet.getRange(1, 1, 1, lastColumn).getDisplayValues()[0];
    }

    const findColumn = (header, fallback) => {
      const target = header.toLowerCase();
      for (let index = 0; index < headers.length; index += 1) {
        if (String(headers[index]).trim().toLowerCase() === target) return index + 1;
      }
      return fallback;
    };
    const timestampColumn = findColumn('Timestamp', 1);
    const emailColumn = findColumn('Email', 2);
    const sourceColumn = findColumn('Source', 3);
    const subscribedAtColumn = findColumn('Subscribed At', 4);

    if (lastRow > 1) {
      const emails = sheet.getRange(2, emailColumn, lastRow - 1, 1).getDisplayValues();
      for (let index = 0; index < emails.length; index += 1) {
        if (String(emails[index][0]).trim().toLowerCase() === email) {
          return jsonResponse({ ok: true, duplicate: true, version: HANDLER_VERSION });
        }
      }
    }

    const row = new Array(Math.max(lastColumn, timestampColumn, emailColumn, sourceColumn, subscribedAtColumn)).fill('');
    row[timestampColumn - 1] = new Date();
    row[emailColumn - 1] = email;
    row[sourceColumn - 1] = String(values.source || 'email');
    row[subscribedAtColumn - 1] = String(values.subscribedAt || '');
    sheet.appendRow(row);
    return jsonResponse({ ok: true, duplicate: false, version: HANDLER_VERSION });
  } finally {
    lock.releaseLock();
  }
}
