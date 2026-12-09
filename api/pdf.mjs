/**
 * GET /api/pdf?t=TOKEN  →  the client's proposal as a PDF.
 *
 * Called by the Apps Script (MANNORR Database) after a Work With Me enquiry.
 * The token is checked against the sheet first, so the PDF is only made for a
 * real enquiry. The page it prints is /proposal on this same site, so the
 * design and the packages live in proposal.html.
 */
import chromium from '@sparticuz/chromium';
import puppeteer from 'puppeteer-core';

const DB = process.env.DB_URL || 'https://script.google.com/macros/s/AKfycbwkaHoaKJr2C98juyAmhcGF6GqiTQVnZ9B70Ezws0HBSpldg9Uod5BbwGTvxAGfidCeNQ/exec';

export default async function handler(req, res) {
  const t = String((req.query && req.query.t) || new URL(req.url, 'http://x').searchParams.get('t') || '');
  if (!/^[A-Za-z0-9_-]{20,64}$/.test(t)) return res.status(400).json({ ok: false, error: 'Missing or invalid token.' });

  let proposal;
  try {
    const r = await fetch(`${DB}?action=proposal&t=${encodeURIComponent(t)}`, { redirect: 'follow' });
    const j = await r.json();
    if (!j.ok || !j.proposal) return res.status(404).json({ ok: false, error: 'Proposal not found.' });
    proposal = j.proposal;
  } catch (e) {
    return res.status(502).json({ ok: false, error: 'Could not reach the database.' });
  }

  const site = process.env.SITE_URL || `https://${req.headers['x-forwarded-host'] || req.headers.host}`;
  let browser;
  try {
    browser = await puppeteer.launch({
      args: chromium.args,
      defaultViewport: { width: 1123, height: 794 },
      executablePath: process.env.CHROME_PATH || await chromium.executablePath(),
      headless: true
    });
    const page = await browser.newPage();
    await page.evaluateOnNewDocument(d => { window.__PROPOSAL = d; }, proposal);
    await page.goto(`${site}/proposal`, { waitUntil: 'networkidle0', timeout: 30000 });
    await page.waitForFunction('window.__ready || window.__error', { timeout: 20000 });
    const err = await page.evaluate('window.__error');
    if (err) throw new Error(err);
    const pdf = await page.pdf({ width: '297mm', height: '210mm', printBackground: true, preferCSSPageSize: true });
    const name = `MANNORR_Proposal_${String(proposal.company || proposal.name || 'Client').replace(/[^A-Za-z0-9]+/g, '-').replace(/^-|-$/g, '')}.pdf`;
    res.setHeader('Content-Type', 'application/pdf');
    res.setHeader('Content-Disposition', `inline; filename="${name}"`);
    res.setHeader('Cache-Control', 'no-store');
    res.status(200).send(Buffer.from(pdf));
  } catch (e) {
    console.error('pdf', e);
    res.status(500).json({ ok: false, error: 'Could not make the PDF.' });
  } finally {
    if (browser) await browser.close().catch(() => {});
  }
}
