import dotenv from 'dotenv';
import express, { type Request, type Response } from 'express';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import nodemailer from 'nodemailer';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = Number(process.env.MAIL_SERVER_PORT || process.env.PORT || 3001);
const SMTP_HOST = process.env.SMTP_HOST || 'smtp.gmail.com';
const SMTP_PORT = Number(process.env.SMTP_PORT || 465);
const SMTP_SECURE = (process.env.SMTP_SECURE ?? 'true') === 'true';
const SMTP_USER = (process.env.SMTP_USER || '').trim();
const SMTP_PASS = (process.env.SMTP_PASS || '').replace(/\s+/g, '').trim();
const MAIL_TO = (process.env.MAIL_TO || SMTP_USER).trim();
const MAIL_APP_NAME = (process.env.MAIL_APP_NAME || 'portfolio').trim();

app.use(express.json({ limit: '16kb' }));

// Simple per-IP rate limiter (max 5 requests per 10 minutes)
const RATE_WINDOW_MS = 10 * 60 * 1000;
const RATE_MAX_REQUESTS = 5;
const rateBuckets = new Map<string, { count: number; resetAt: number }>();

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  const entry = rateBuckets.get(ip);
  if (!entry || now > entry.resetAt) {
    rateBuckets.set(ip, { count: 1, resetAt: now + RATE_WINDOW_MS });
    return false;
  }
  if (entry.count >= RATE_MAX_REQUESTS) {
    return true;
  }
  entry.count += 1;
  return false;
}

function stripHeaderBreaks(value: string): string {
  return value.replace(/[\r\n]+/g, ' ').trim();
}

function escapeHtml(input: string): string {
  return input
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function createTransporter() {
  return nodemailer.createTransport({
    host: SMTP_HOST,
    port: SMTP_PORT,
    secure: SMTP_SECURE,
    auth: {
      user: SMTP_USER,
      pass: SMTP_PASS,
    },
  });
}

app.get('/api/health', (_req: Request, res: Response) => {
  res.json({
    ok: true,
    smtpConfigured: Boolean(SMTP_USER && SMTP_PASS),
    appName: MAIL_APP_NAME,
  });
});

app.post('/api/contact', async (req: Request, res: Response) => {
  const clientIp = req.ip || req.socket.remoteAddress || 'unknown';
  if (isRateLimited(clientIp)) {
    res.status(429).json({
      ok: false,
      error: 'Too many messages sent recently. Please try again in a few minutes.',
    });
    return;
  }

  const rawBody = (req.body ?? {}) as Record<string, unknown>;
  const name = typeof rawBody.name === 'string' ? stripHeaderBreaks(rawBody.name) : '';
  const email = typeof rawBody.email === 'string' ? stripHeaderBreaks(rawBody.email) : '';
  const subject = typeof rawBody.subject === 'string' ? stripHeaderBreaks(rawBody.subject) : '';
  const message = typeof rawBody.message === 'string' ? rawBody.message.trim() : '';

  const fieldErrors: Record<string, string> = {};
  if (!name || name.length > 120) {
    fieldErrors.name = 'Please enter a valid full name (1-120 characters).';
  }
  if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || email.length > 180) {
    fieldErrors.email = 'Please enter a valid email address.';
  }
  if (!subject || subject.length > 200) {
    fieldErrors.subject = 'Please enter a subject (1-200 characters).';
  }
  if (!message || message.length < 10 || message.length > 5000) {
    fieldErrors.message = 'Please write a message between 10 and 5000 characters.';
  }

  if (Object.keys(fieldErrors).length > 0) {
    res.status(400).json({
      ok: false,
      error: 'Please check the highlighted form fields.',
      fieldErrors,
    });
    return;
  }

  if (!SMTP_USER || !SMTP_PASS || !MAIL_TO) {
    res.status(503).json({
      ok: false,
      error: 'Email service is not configured on the server.',
    });
    return;
  }

  try {
    const transporter = createTransporter();

    const safeNameHtml = escapeHtml(name);
    const safeEmailHtml = escapeHtml(email);
    const safeSubjectHtml = escapeHtml(subject);
    const safeMessageHtml = escapeHtml(message).replace(/\n/g, '<br />');

    await transporter.sendMail({
      from: `"Priyanshi Kalsariya (${MAIL_APP_NAME})" <${SMTP_USER}>`,
      to: MAIL_TO,
      replyTo: `"${name.replace(/"/g, '')}" <${email}>`,
      subject: `[Portfolio Contact] ${subject}`,
      text: [
        `New message from your ${MAIL_APP_NAME} contact form:`,
        '',
        `Name: ${name}`,
        `Email: ${email}`,
        `Subject: ${subject}`,
        '',
        'Message:',
        message,
      ].join('\n'),
      html: `
        <div style="font-family: Inter, system-ui, -apple-system, sans-serif; max-width: 600px; margin: 0 auto; padding: 24px; background: #F8F7F4; color: #18181B; border-radius: 16px; border: 1px solid #E4E4E7;">
          <div style="margin-bottom: 16px;">
            <span style="display: inline-block; padding: 4px 10px; border-radius: 999px; background: #EAE5F8; color: #7559D9; font-size: 12px; font-weight: 600;">
              New Portfolio Contact
            </span>
          </div>
          <h2 style="margin: 0 0 16px; font-size: 20px; color: #18181B;">${safeSubjectHtml}</h2>
          <div style="background: #FFFFFF; padding: 16px; border-radius: 12px; border: 1px solid #E4E4E7; margin-bottom: 16px;">
            <p style="margin: 0 0 8px; font-size: 14px;"><strong>From:</strong> ${safeNameHtml}</p>
            <p style="margin: 0; font-size: 14px;"><strong>Reply-To:</strong> <a href="mailto:${safeEmailHtml}" style="color: #7559D9;">${safeEmailHtml}</a></p>
          </div>
          <div style="background: #FFFFFF; padding: 16px; border-radius: 12px; border: 1px solid #E4E4E7; font-size: 14px; line-height: 1.6; color: #18181B;">
            ${safeMessageHtml}
          </div>
        </div>
      `,
    });

    res.status(200).json({
      ok: true,
      message: 'Message sent successfully. Thank you for reaching out!',
    });
  } catch (error) {
    console.error('Failed to send contact email:', error);
    res.status(500).json({
      ok: false,
      error: 'Unable to send email right now. Please try again or email directly.',
    });
  }
});

// Serve built production frontend when explicitly started in production mode
const distDir = path.join(__dirname, 'dist');
if (
  (process.env.NODE_ENV === 'production' ||
    process.argv.includes('--serve-dist')) &&
  fs.existsSync(distDir)
) {
  app.use(express.static(distDir));
  app.get('*', (_req: Request, res: Response) => {
    res.sendFile(path.join(distDir, 'index.html'));
  });
}

app.listen(PORT, '127.0.0.1', () => {
  console.log(`Mail API server listening on http://127.0.0.1:${PORT}`);
});
