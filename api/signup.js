const { promises: dns } = require('node:dns');

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const DISPOSABLE_DOMAINS = new Set([
  'mailinator.com', 'mailinator.net', 'yopmail.com', 'yopmail.fr',
  'tempmail.com', 'temp-mail.org', 'guerrillamail.com', '10minutemail.com'
]);
const INVALID_MESSAGE = 'Please enter a valid, active global email address.';

function isDisposableDomain(domain) {
  return DISPOSABLE_DOMAINS.has(domain) || domain.endsWith('.mailinator.com');
}

async function hasMxRecords(domain) {
  try {
    return (await dns.resolveMx(domain)).some(record => record && record.exchange);
  } catch {
    return false;
  }
}

async function verifyMailbox(email) {
  const apiKey = process.env.ZEROBOUNCE_API_KEY;
  if (!apiKey) throw new Error('ZEROBOUNCE_API_KEY is not configured');

  const url = new URL('https://api.zerobounce.net/v2/validate');
  url.searchParams.set('api_key', apiKey);
  url.searchParams.set('email', email);
  url.searchParams.set('ip_address', '');

  const response = await fetch(url, { signal: AbortSignal.timeout(10000) });
  if (!response.ok) throw new Error('Email verification service unavailable');
  const result = await response.json();
  const subStatus = String(result.sub_status || '').toLowerCase();
  const disposable = result.disposable === true || result.disposable === 'true' || /disposable|toxic|spamtrap|abuse/.test(subStatus);
  return { deliverable: String(result.status || '').toLowerCase() === 'valid', disposable };
}

module.exports = async function signup(req, res) {
  if (req.method !== 'POST') return res.status(405).json({ ok: false });

  const email = String(req.body && req.body.email || '').trim().toLowerCase();
  const source = String(req.body && req.body.source || 'email');
  if (!EMAIL_PATTERN.test(email)) return res.status(400).json({ ok: false, error: INVALID_MESSAGE });

  const domain = email.slice(email.lastIndexOf('@') + 1);
  try {
    const [hasMx, mailbox, disposable] = await Promise.all([
      hasMxRecords(domain),
      verifyMailbox(email),
      Promise.resolve(isDisposableDomain(domain))
    ]);
    if (!hasMx || !mailbox.deliverable || mailbox.disposable || disposable) {
      return res.status(400).json({ ok: false, error: INVALID_MESSAGE });
    }

    const endpoint = process.env.GOOGLE_APPS_SCRIPT_URL;
    const proxySecret = process.env.SIGNUP_PROXY_SECRET;
    if (!endpoint || !proxySecret) throw new Error('Signup proxy is not configured');

    const payload = new URLSearchParams({
      email,
      source,
      subscribedAt: new Date().toISOString(),
      verifiedEmail: email,
      verificationStatus: 'valid',
      verifiedAt: new Date().toISOString(),
      proxySecret
    });
    const appendResponse = await fetch(endpoint, {
      method: 'POST',
      headers: { 'Content-Type': 'application/x-www-form-urlencoded;charset=UTF-8' },
      body: payload,
      signal: AbortSignal.timeout(10000)
    });
    const appendResult = await appendResponse.json();
    if (!appendResult.ok) throw new Error('Spreadsheet append failed');
    return res.status(200).json({ ok: true, duplicate: Boolean(appendResult.duplicate) });
  } catch (error) {
    console.error('Signup verification failed', error);
    return res.status(503).json({ ok: false, error: 'Unable to verify this email right now.' });
  }
};
