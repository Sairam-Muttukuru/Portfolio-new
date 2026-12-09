import nodemailer from 'nodemailer'

const OWNER_EMAIL_DEFAULT = 'sairammuttukuru@gmail.com'

function escapeHtml(value = '') {
  return String(value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;')
}

function sendJson(res, statusCode, payload) {
  if (typeof res.status === 'function' && typeof res.json === 'function') {
    return res.status(statusCode).json(payload)
  }
  res.statusCode = statusCode
  res.setHeader('Content-Type', 'application/json')
  res.end(JSON.stringify(payload))
}

async function readJsonBody(req) {
  if (req.body && typeof req.body === 'object') {
    return req.body
  }
  if (typeof req.body === 'string') {
    return JSON.parse(req.body || '{}')
  }
  return new Promise((resolve, reject) => {
    let raw = ''
    req.on('data', (chunk) => {
      raw += chunk
      if (raw.length > 1e6) reject(new Error('Payload too large'))
    })
    req.on('end', () => {
      try {
        resolve(raw ? JSON.parse(raw) : {})
      } catch (err) {
        reject(err)
      }
    })
    req.on('error', reject)
  })
}

function buildOwnerInquiryHtml({ name, email, subject, projectType, message, portfolioUrl }) {
  const safeName = escapeHtml(name)
  const safeEmail = escapeHtml(email)
  const safeSubject = escapeHtml(subject)
  const safeProjectType = escapeHtml(projectType)
  const safeMessage = escapeHtml(message).replace(/\n/g, '<br />')
  const replyHref = `mailto:${encodeURIComponent(email)}?subject=${encodeURIComponent(`Re: ${subject}`)}`

  return `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>New Portfolio Inquiry</title>
</head>
<body style="margin:0;padding:0;background-color:#f1f5f9;font-family:'Segoe UI',Roboto,Helvetica,Arial,sans-serif;color:#0f172a;">
  <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="background-color:#f1f5f9;padding:28px 14px;">
    <tr>
      <td align="center">
        <table role="presentation" width="600" cellspacing="0" cellpadding="0" style="max-width:600px;width:100%;background-color:#ffffff;border-radius:20px;overflow:hidden;border:1px solid #e2e8f0;box-shadow:0 14px 36px rgba(15,23,42,0.08);">
          <!-- Header -->
          <tr>
            <td style="padding:24px 28px 18px;background:linear-gradient(135deg,#020617 0%,#0b1938 100%);border-bottom:2px solid #38bdf8;">
              <table role="presentation" width="100%" cellspacing="0" cellpadding="0">
                <tr>
                  <td align="left" style="vertical-align:middle;">
                    <span style="display:inline-block;font-size:18px;font-weight:800;color:#38bdf8;font-family:monospace;margin-right:8px;">&lt;/&gt;</span>
                    <span style="font-size:18px;font-weight:800;color:#ffffff;letter-spacing:-0.02em;">Sairam<span style="color:#38bdf8;">.dev</span></span>
                    <div style="font-size:12px;color:#94a3b8;margin-top:2px;">Full-Stack Developer</div>
                  </td>
                  <td align="right" style="vertical-align:middle;">
                    <span style="display:inline-block;padding:6px 14px;border-radius:999px;background-color:rgba(56,189,248,0.14);border:1px solid rgba(56,189,248,0.45);color:#7dd3fc;font-size:12px;font-weight:700;">
                      New Inquiry &bull;
                    </span>
                  </td>
                </tr>
              </table>
            </td>
          </tr>

          <!-- Hero Intro -->
          <tr>
            <td style="padding:28px 28px 18px;">
              <div style="font-size:11px;font-weight:800;letter-spacing:0.14em;color:#0284c7;text-transform:uppercase;margin-bottom:8px;">
                NEW PROJECT INQUIRY
              </div>
              <h1 style="margin:0 0 10px;font-size:26px;line-height:1.22;font-weight:800;color:#0f172a;">
                Someone wants to <span style="color:#0284c7;">connect</span> with you!
              </h1>
              <p style="margin:0;font-size:14px;line-height:1.6;color:#475569;">
                You&apos;ve received a new message directly through your portfolio contact form.
              </p>
            </td>
          </tr>

          <!-- Inquiry Details Box -->
          <tr>
            <td style="padding:0 28px 18px;">
              <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="background-color:#f8fafc;border:1px solid #e2e8f0;border-radius:14px;padding:18px 20px;">
                <tr>
                  <td colspan="2" style="padding-bottom:12px;font-size:15px;font-weight:800;color:#0f172a;border-bottom:1px solid #e2e8f0;">
                    Inquiry Details
                  </td>
                </tr>
                <tr>
                  <td style="padding:10px 8px 6px 0;width:120px;font-size:13px;font-weight:700;color:#475569;vertical-align:top;">From</td>
                  <td style="padding:10px 0 6px;font-size:14px;font-weight:600;color:#0f172a;">${safeName}</td>
                </tr>
                <tr>
                  <td style="padding:6px 8px 6px 0;width:120px;font-size:13px;font-weight:700;color:#475569;vertical-align:top;">Email</td>
                  <td style="padding:6px 0;font-size:14px;font-weight:600;color:#0284c7;">
                    <a href="mailto:${safeEmail}" style="color:#0284c7;text-decoration:none;">${safeEmail}</a>
                  </td>
                </tr>
                <tr>
                  <td style="padding:6px 8px 6px 0;width:120px;font-size:13px;font-weight:700;color:#475569;vertical-align:top;">Subject</td>
                  <td style="padding:6px 0;font-size:14px;font-weight:600;color:#0f172a;">${safeSubject}</td>
                </tr>
                <tr>
                  <td style="padding:6px 8px 2px 0;width:120px;font-size:13px;font-weight:700;color:#475569;vertical-align:top;">Project Type</td>
                  <td style="padding:6px 0 2px;font-size:13px;font-weight:700;color:#0369a1;">
                    <span style="display:inline-block;padding:3px 10px;border-radius:999px;background-color:#e0f2fe;border:1px solid #bae6fd;">${safeProjectType}</span>
                  </td>
                </tr>
              </table>
            </td>
          </tr>

          <!-- Message Card -->
          <tr>
            <td style="padding:0 28px 24px;">
              <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="background-color:#f8fafc;border:1px solid #e2e8f0;border-left:4px solid #0ea5e9;border-radius:14px;padding:18px 20px;">
                <tr>
                  <td style="font-size:14px;font-weight:800;color:#0f172a;padding-bottom:8px;">Message</td>
                </tr>
                <tr>
                  <td style="font-size:14px;line-height:1.68;color:#334155;">${safeMessage}</td>
                </tr>
              </table>
            </td>
          </tr>

          <!-- Reply CTA -->
          <tr>
            <td align="center" style="padding:0 28px 26px;">
              <a href="${replyHref}" style="display:inline-block;padding:13px 28px;border-radius:999px;background:linear-gradient(135deg,#0ea5e9 0%,#2563eb 100%);color:#ffffff;font-size:14px;font-weight:800;text-decoration:none;box-shadow:0 8px 20px rgba(37,99,235,0.28);">
                &crarr; Reply to this Message
              </a>
              <div style="margin-top:12px;font-size:12px;color:#64748b;">
                This inquiry was sent from your portfolio contact form.
              </div>
            </td>
          </tr>

          <!-- Footer -->
          <tr>
            <td style="padding:18px 28px;background-color:#020617;color:#94a3b8;font-size:12px;">
              <table role="presentation" width="100%" cellspacing="0" cellpadding="0">
                <tr>
                  <td align="left">
                    <strong style="color:#ffffff;">SairamDev</strong> &bull; Full-Stack Developer
                  </td>
                  <td align="right">
                    <a href="https://github.com/sairammuttukuru" style="color:#38bdf8;text-decoration:none;margin-right:12px;">GitHub</a>
                    <a href="${escapeHtml(portfolioUrl)}" style="color:#38bdf8;text-decoration:none;">Portfolio</a>
                  </td>
                </tr>
              </table>
            </td>
          </tr>
        </table>
      </td>
    </tr>
  </table>
</body>
</html>`
}

function buildSenderAutoReplyHtml({ name, subject, projectType, message, portfolioUrl }) {
  const firstName = escapeHtml(String(name).trim().split(/\s+/)[0] || 'there')
  const safeSubject = escapeHtml(subject)
  const safeProjectType = escapeHtml(projectType)
  const safeMessage = escapeHtml(message).replace(/\n/g, '<br />')

  return `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Thanks for reaching out to Sairam!</title>
</head>
<body style="margin:0;padding:0;background-color:#f1f5f9;font-family:'Segoe UI',Roboto,Helvetica,Arial,sans-serif;color:#0f172a;">
  <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="background-color:#f1f5f9;padding:28px 14px;">
    <tr>
      <td align="center">
        <table role="presentation" width="600" cellspacing="0" cellpadding="0" style="max-width:600px;width:100%;background-color:#ffffff;border-radius:20px;overflow:hidden;border:1px solid #e2e8f0;box-shadow:0 14px 36px rgba(15,23,42,0.08);">
          <!-- Header -->
          <tr>
            <td style="padding:24px 28px 18px;background:linear-gradient(135deg,#020617 0%,#0b1938 100%);border-bottom:2px solid #38bdf8;">
              <table role="presentation" width="100%" cellspacing="0" cellpadding="0">
                <tr>
                  <td align="left" style="vertical-align:middle;">
                    <span style="display:inline-block;font-size:18px;font-weight:800;color:#38bdf8;font-family:monospace;margin-right:8px;">&lt;/&gt;</span>
                    <span style="font-size:18px;font-weight:800;color:#ffffff;letter-spacing:-0.02em;">Sairam<span style="color:#38bdf8;">.dev</span></span>
                    <div style="font-size:12px;color:#94a3b8;margin-top:2px;">Full-Stack Developer</div>
                  </td>
                  <td align="right" style="vertical-align:middle;">
                    <span style="display:inline-block;padding:6px 14px;border-radius:999px;background-color:rgba(16,185,129,0.16);border:1px solid rgba(52,211,153,0.45);color:#6ee7b7;font-size:12px;font-weight:700;">
                      Message Received &#10003;
                    </span>
                  </td>
                </tr>
              </table>
            </td>
          </tr>

          <!-- Hero Greeting -->
          <tr>
            <td style="padding:28px 28px 18px;">
              <h1 style="margin:0 0 12px;font-size:26px;line-height:1.24;font-weight:800;color:#0f172a;">
                Hi <span style="color:#0284c7;">${firstName}</span>,<br />Thank you for reaching out!
              </h1>
              <p style="margin:0;font-size:14px;line-height:1.62;color:#475569;">
                I&apos;ve received your message and I&apos;ll review it and get back to you as soon as possible.
              </p>
            </td>
          </tr>

          <!-- Message Summary Box -->
          <tr>
            <td style="padding:0 28px 22px;">
              <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="background-color:#f8fafc;border:1px solid #e2e8f0;border-radius:14px;padding:18px 20px;">
                <tr>
                  <td style="padding-bottom:12px;font-size:14px;font-weight:800;color:#0f172a;border-bottom:1px solid #e2e8f0;">
                    &#10003;&nbsp; Here&apos;s a quick summary of your message:
                  </td>
                </tr>
                <tr>
                  <td style="padding-top:12px;">
                    <table role="presentation" width="100%" cellspacing="0" cellpadding="0">
                      <tr>
                        <td style="width:115px;padding:4px 8px 6px 0;font-size:13px;font-weight:700;color:#475569;vertical-align:top;">Subject</td>
                        <td style="padding:4px 0 6px;font-size:14px;font-weight:600;color:#0f172a;">${safeSubject}</td>
                      </tr>
                      <tr>
                        <td style="width:115px;padding:4px 8px 10px 0;font-size:13px;font-weight:700;color:#475569;vertical-align:top;">Project Type</td>
                        <td style="padding:4px 0 10px;font-size:13px;font-weight:700;color:#0369a1;">${safeProjectType}</td>
                      </tr>
                      <tr>
                        <td style="width:115px;padding:4px 8px 0 0;font-size:13px;font-weight:700;color:#475569;vertical-align:top;">Your Message</td>
                        <td style="padding:8px 12px;font-size:13px;line-height:1.6;color:#334155;background-color:#ffffff;border-left:3px solid #0ea5e9;border-radius:6px;">
                          &ldquo;${safeMessage}&rdquo;
                        </td>
                      </tr>
                    </table>
                  </td>
                </tr>
              </table>
            </td>
          </tr>

          <!-- What Happens Next -->
          <tr>
            <td style="padding:0 28px 24px;">
              <h2 style="margin:0 0 8px;font-size:16px;font-weight:800;color:#0f172a;">What Happens Next?</h2>
              <p style="margin:0 0 18px;font-size:14px;line-height:1.62;color:#475569;">
                I typically respond within 24 hours. In the meantime, feel free to explore my portfolio, live project demos, and architecture blueprints.
              </p>
              <table role="presentation" cellspacing="0" cellpadding="0" align="center">
                <tr>
                  <td align="center">
                    <a href="${escapeHtml(portfolioUrl)}" style="display:inline-block;padding:12px 26px;border-radius:999px;background:linear-gradient(135deg,#020617 0%,#0b1938 100%);border:1.5px solid #38bdf8;color:#ffffff;font-size:14px;font-weight:700;text-decoration:none;">
                      Visit My Portfolio &rarr;
                    </a>
                  </td>
                </tr>
              </table>
            </td>
          </tr>

          <!-- Sign-off & Footer -->
          <tr>
            <td style="padding:18px 28px;background-color:#020617;color:#cbd5e1;font-size:13px;">
              <table role="presentation" width="100%" cellspacing="0" cellpadding="0">
                <tr>
                  <td align="left">
                    <div style="font-style:italic;color:#7dd3fc;margin-bottom:6px;">Let&apos;s turn great ideas into reality!</div>
                    <div style="color:#94a3b8;font-size:12px;">Best regards,</div>
                    <div style="color:#ffffff;font-weight:800;font-size:14px;">Sairam Muttukuru</div>
                    <div style="color:#64748b;font-size:12px;">Full-Stack Developer</div>
                  </td>
                  <td align="right" style="vertical-align:bottom;font-size:12px;">
                    <a href="https://github.com/sairammuttukuru" style="color:#38bdf8;text-decoration:none;margin-right:12px;">GitHub</a>
                    <a href="${escapeHtml(portfolioUrl)}" style="color:#38bdf8;text-decoration:none;">Portfolio</a>
                  </td>
                </tr>
              </table>
            </td>
          </tr>
        </table>
      </td>
    </tr>
  </table>
</body>
</html>`
}

export default async function handler(req, res) {
  if (req.method === 'OPTIONS') {
    res.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS')
    res.setHeader('Access-Control-Allow-Headers', 'Content-Type')
    return sendJson(res, 200, { ok: true })
  }

  if (req.method !== 'POST') {
    return sendJson(res, 405, { error: 'Method not allowed. Use POST.' })
  }

  try {
    const body = await readJsonBody(req)
    const name = String(body.name || '').trim()
    const email = String(body.email || '').trim()
    const subject = String(body.subject || '').trim()
    const projectType = String(body.projectType || 'Full-Stack Development').trim()
    const message = String(body.message || '').trim()

    if (!name || !email || !subject || !message) {
      return sendJson(res, 400, { error: 'Please fill in your name, email, subject, and message.' })
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    if (!emailRegex.test(email)) {
      return sendJson(res, 400, { error: 'Please enter a valid email address.' })
    }

    const gmailUser = process.env.GMAIL_USER || process.env.EMAIL_USER || OWNER_EMAIL_DEFAULT
    const gmailPass = process.env.GMAIL_APP_PASSWORD || process.env.EMAIL_PASS

    if (!gmailPass) {
      return sendJson(res, 500, {
        error: 'Email service is not configured yet. Set GMAIL_USER and GMAIL_APP_PASSWORD in your environment variables.'
      })
    }

    const hostHeader = req.headers?.host
    const proto = req.headers?.['x-forwarded-proto'] || (hostHeader?.includes('localhost') ? 'http' : 'https')
    const inferredOrigin = hostHeader ? `${proto}://${hostHeader}` : 'https://sairam-portfolio.vercel.app'
    const portfolioUrl = process.env.PORTFOLIO_URL || req.headers?.origin || inferredOrigin

    const transporter = nodemailer.createTransport({
      host: 'smtp.gmail.com',
      port: 465,
      secure: true,
      auth: {
        user: gmailUser,
        pass: gmailPass
      }
    })

    const ownerMail = {
      from: `"Sairam.dev Portfolio" <${gmailUser}>`,
      to: gmailUser,
      replyTo: `"${name}" <${email}>`,
      subject: `[Portfolio Inquiry] ${subject} — from ${name}`,
      text: `New Portfolio Inquiry\nFrom: ${name} (${email})\nSubject: ${subject}\nProject Type: ${projectType}\n\nMessage:\n${message}`,
      html: buildOwnerInquiryHtml({ name, email, subject, projectType, message, portfolioUrl })
    }

    const senderAutoReply = {
      from: `"Sairam Muttukuru" <${gmailUser}>`,
      to: email,
      replyTo: gmailUser,
      subject: `Thanks for reaching out, ${name.split(/\s+/)[0]}! — Sairam.dev`,
      text: `Hi ${name},\n\nThank you for reaching out! I've received your message ("${subject}") and will reply as soon as possible.\n\nYour message:\n"${message}"\n\nBest regards,\nSairam Muttukuru\nFull-Stack Developer`,
      html: buildSenderAutoReplyHtml({ name, subject, projectType, message, portfolioUrl })
    }

    await Promise.all([
      transporter.sendMail(ownerMail),
      transporter.sendMail(senderAutoReply)
    ])

    return sendJson(res, 200, {
      ok: true,
      message: 'Message delivered! A confirmation email has also been sent to your inbox.'
    })
  } catch (err) {
    console.error('[contact-api] Failed to send email:', err)
    return sendJson(res, 500, {
      error: 'Unable to send email right now. Please try again or email sairammuttukuru@gmail.com directly.'
    })
  }
}
