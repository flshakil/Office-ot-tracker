// QR matrix via the well-tested `qrcode-generator` package (byte mode, ECC level L, UTF-8).
// The original app's hand-written encoder produced unreadable codes for payloads of about 135+ bytes
// (it only handled single-block versions correctly) and silently cut longer text.
import qrcode from 'qrcode-generator';

export const QR_MAX_BYTES = 1200;
const utf8 = (s) => Array.from(new TextEncoder().encode(s));

export function qrMatrix(text) {
  const bytes = utf8(String(text));
  if (bytes.length > QR_MAX_BYTES) throw new Error('QR text too long');
  const q = qrcode(0, 'L');
  q.addData(String.fromCharCode(...bytes), 'Byte');   // already UTF-8 bytes; avoids the library's default (Latin-1) conversion
  q.make();
  const n = q.getModuleCount(), m = [];
  for (let r = 0; r < n; r++) { const row = []; for (let c = 0; c < n; c++) row.push(q.isDark(r, c)); m.push(row); }
  return m;
}

// vCard 3.0 text escaping (RFC 2426). The original inserted raw values, so a restored backup containing
// line breaks or ';' could add or break vCard fields.
// eslint-disable-next-line no-control-regex -- control characters are removed on purpose
const esc = (v) => String(v == null ? '' : v).replace(/[\u0000-\u001f\u007f]+/g, ' ').replace(/\\/g, '\\\\').replace(/;/g, '\\;').replace(/,/g, '\\,').trim();
export function qrVCard(set) {
  const nm = esc(set.name) || 'Office User', rl = esc(set.qrRole), ph = esc(set.qrPhone), em = esc(set.qrEmail), og = esc(set.qrOrg);
  const lines = ['BEGIN:VCARD', 'VERSION:3.0', 'FN:' + nm];
  if (og) lines.push('ORG:' + og);
  if (rl) lines.push('TITLE:' + rl);
  if (ph) lines.push('TEL;TYPE=CELL:' + ph);
  if (em) lines.push('EMAIL:' + em);
  lines.push('END:VCARD');
  return lines.join('\n');
}
