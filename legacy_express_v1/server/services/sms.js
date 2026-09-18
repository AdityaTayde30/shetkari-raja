import { db } from '../db.js';

let wssInstance = null;

export function setWebSocketServer(wss) {
  wssInstance = wss;
}

/**
 * Send an SMS (logs to DB, broadcasts via WebSocket to connected clients, and can forward to external gateway)
 */
export async function sendSMS({ phone, message, type = 'NOTIFICATION' }) {
  console.log(`[SMS SENT to ${phone}] [${type}]: ${message}`);

  // Insert into DB
  const stmt = db.prepare(`
    INSERT INTO sms_logs (phone, message, type, status)
    VALUES (?, ?, ?, 'Delivered')
  `);
  const info = stmt.run(phone, message, type);
  const smsRecord = {
    id: info.lastInsertRowid,
    phone,
    message,
    type,
    status: 'Delivered',
    created_at: new Date().toISOString()
  };

  // Broadcast to all connected WebSockets
  if (wssInstance) {
    const payload = JSON.stringify({
      type: 'SMS_RECEIVED',
      data: smsRecord
    });

    wssInstance.clients.forEach(client => {
      if (client.readyState === 1) { // OPEN
        client.send(payload);
      }
    });
  }

  // Fast2SMS integration hook (if FAST2SMS_API_KEY is provided)
  if (process.env.FAST2SMS_API_KEY) {
    try {
      fetch('https://www.fast2sms.com/dev/bulkV2', {
        method: 'POST',
        headers: {
          'authorization': process.env.FAST2SMS_API_KEY,
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          route: 'q',
          message: message,
          flash: 0,
          numbers: phone
        })
      }).catch(e => console.error('Fast2SMS error:', e.message));
    } catch (err) {
      console.warn('Fast2SMS fetch error:', err.message);
    }
  }

  return smsRecord;
}

/**
 * Get recent SMS logs
 */
export function getSMSLogs(phone = null, limit = 50) {
  if (phone) {
    return db.prepare(`
      SELECT * FROM sms_logs WHERE phone = ? ORDER BY created_at DESC LIMIT ?
    `).all(phone, limit);
  }
  return db.prepare(`
    SELECT * FROM sms_logs ORDER BY created_at DESC LIMIT ?
  `).all(limit);
}
