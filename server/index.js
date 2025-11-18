const express = require('express');
const cors = require('cors');
const fs = require('fs');
const path = require('path');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 5000;

const logFilePath = path.join(__dirname, 'messages.log');

app.use(cors({
  origin: process.env.CLIENT_ORIGIN || 'http://localhost:5173',
}));
app.use(express.json());

app.get('/', (_req, res) => {
  res.json({ status: 'ok', message: 'Asmita portfolio backend running' });
});

app.get('/admin/messages', (_req, res) => {
  let rows = [];

  try {
    if (fs.existsSync(logFilePath)) {
      const content = fs.readFileSync(logFilePath, 'utf8');
      rows = content
        .split('\n')
        .filter(Boolean)
        .map((line) => {
          try {
            return JSON.parse(line);
          } catch {
            return null;
          }
        })
        .filter(Boolean)
        .reverse();
    }
  } catch (err) {
    console.error('Failed to read messages log:', err);
  }

  const htmlRows = rows
    .map(
      (m) => `
        <tr>
          <td>${(m.receivedAt || '').replace('T', ' ').replace('Z', '')}</td>
          <td>${m.name || ''}</td>
          <td>${m.email || ''}</td>
          <td>${(m.message || '').replace(/</g, '&lt;').replace(/>/g, '&gt;')}</td>
        </tr>`
    )
    .join('');

  res.send(`<!DOCTYPE html>
    <html lang="en">
      <head>
        <meta charset="UTF-8" />
        <title>Asmita Portfolio – Messages</title>
        <style>
          body { font-family: system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif; background:#020617; color:#e5e7eb; padding:24px; }
          h1 { font-size:20px; margin-bottom:16px; }
          table { width:100%; border-collapse:collapse; font-size:13px; }
          th, td { border-bottom:1px solid #1f2933; padding:8px 6px; text-align:left; vertical-align:top; }
          th { background:#020617; position:sticky; top:0; }
          tr:nth-child(even) td { background:#02081b; }
          code { color:#e5e7eb; }
        </style>
      </head>
      <body>
        <h1>Contact Messages</h1>
        <p style="margin-bottom:12px; font-size:12px; color:#9ca3af;">Showing latest messages first. This page is meant for your own admin view.</p>
        <table>
          <thead>
            <tr>
              <th style="width:160px;">Received At</th>
              <th style="width:140px;">Name</th>
              <th style="width:200px;">Email</th>
              <th>Message</th>
            </tr>
          </thead>
          <tbody>
            ${htmlRows || '<tr><td colspan="4" style="padding:12px 6px; color:#9ca3af;">No messages yet.</td></tr>'}
          </tbody>
        </table>
      </body>
    </html>`);
});

app.post('/api/contact', (req, res) => {
  const { name, email, message } = req.body || {};

  if (!name || !email || !message) {
    return res.status(400).json({ error: 'All fields are required.' });
  }

  const payload = {
    name,
    email,
    message,
    receivedAt: new Date().toISOString(),
  };

  console.log('New contact message:', payload);

  try {
    fs.appendFileSync(logFilePath, `${JSON.stringify(payload)}\n`, 'utf8');
  } catch (err) {
    console.error('Failed to write message to log file:', err);
  }

  return res.json({ success: true, message: 'Message received (logged on server).' });
});

app.listen(PORT, () => {
  console.log(`Server listening on port ${PORT}`);
});
