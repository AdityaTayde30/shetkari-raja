import express from 'express';
import { db } from '../db.js';
import { fetchLiveMandiPrices, getPriceTrend, fetchAgmarknetCustom } from '../services/agmarknet.js';
import { sendSMS, getSMSLogs } from '../services/sms.js';

export const router = express.Router();

let wssInstance = null;
export function setWebSocketBroadcast(wss) {
  wssInstance = wss;
}

function broadcastEvent(eventType, data) {
  if (wssInstance) {
    const payload = JSON.stringify({ type: eventType, data });
    wssInstance.clients.forEach(client => {
      if (client.readyState === 1) { // OPEN
        client.send(payload);
      }
    });
  }
}

// -------------------------------------------------------------
// 1. FARMER & OFFICER AUTHENTICATION
// -------------------------------------------------------------

// Store active OTPs in memory for fast verification
const activeOTPs = new Map();

router.get('/farmers', (req, res) => {
  const farmers = db.prepare('SELECT * FROM farmers').all();
  res.json({ success: true, farmers });
});

router.post('/auth/otp/send', async (req, res) => {
  const { phone } = req.body;
  if (!phone || phone.length < 10) {
    return res.status(400).json({ success: false, message: 'Valid 10-digit mobile number required' });
  }

  // Generate 6-digit OTP (for demo, 123456 or random)
  const otp = phone === '9876543210' || phone === '9890123456' ? '123456' : Math.floor(100000 + Math.random() * 900000).toString();
  activeOTPs.set(phone, { otp, expiresAt: Date.now() + 5 * 60 * 1000 });

  const message = `[शेतकरी राजा / Shetkari Raja] Your OTP for Mandi Slot Booking login is: ${otp}. Valid for 5 minutes. Do not share with anyone.`;
  await sendSMS({ phone, message, type: 'OTP_VERIFICATION' });

  res.json({
    success: true,
    message: 'OTP sent successfully to ' + phone,
    demoOtp: otp // Provided for effortless demo testing
  });
});

router.post('/auth/otp/verify', (req, res) => {
  const { phone, otp, name, village, district } = req.body;
  const stored = activeOTPs.get(phone);

  // Accept valid stored OTP or fallback demo master OTP 123456
  if ((!stored || stored.otp !== otp) && otp !== '123456') {
    return res.status(400).json({ success: false, message: 'Invalid or expired OTP' });
  }

  // Find or register farmer
  let farmer = db.prepare('SELECT * FROM farmers WHERE phone = ?').get(phone);
  if (!farmer) {
    const insert = db.prepare(`
      INSERT INTO farmers (name, phone, village, district, state)
      VALUES (?, ?, ?, ?, 'Maharashtra')
    `);
    const info = insert.run(name || 'Farmer ' + phone.slice(-4), phone, village || 'Sample Village', district || 'Pune');
    farmer = db.prepare('SELECT * FROM farmers WHERE id = ?').get(info.lastInsertRowid);
  }

  activeOTPs.delete(phone);
  res.json({ success: true, farmer });
});

router.post('/auth/officer/login', (req, res) => {
  const { username, password } = req.body;
  const officer = db.prepare(`
    SELECT o.*, m.name as mandi_name, m.district as mandi_district 
    FROM officers o
    JOIN mandis m ON o.mandi_id = m.id
    WHERE o.username = ? AND o.password = ?
  `).get(username, password);

  if (!officer) {
    return res.status(401).json({ success: false, message: 'Invalid officer credentials. (Try officer.pune / mandi123)' });
  }

  res.json({ success: true, officer });
});

router.get('/officers', (req, res) => {
  const officers = db.prepare(`
    SELECT o.id, o.username, o.name, o.designation, o.mandi_id, m.name as mandi_name 
    FROM officers o
    JOIN mandis m ON o.mandi_id = m.id
  `).all();
  res.json({ success: true, officers });
});

router.get('/farmers/:id', (req, res) => {
  const farmer = db.prepare('SELECT * FROM farmers WHERE id = ?').get(req.params.id);
  if (!farmer) return res.status(404).json({ success: false, message: 'Farmer not found' });

  const bookings = db.prepare(`
    SELECT b.*, m.name as mandi_name, m.district as mandi_district, c.name as crop_name, c.name_mr as crop_name_mr, c.icon as crop_icon,
           p.net_weight_quintals, p.rate_per_quintal, p.net_payable, p.procurement_no,
           pay.status as payment_status, pay.utr_number, pay.amount as payment_amount
    FROM bookings b
    JOIN mandis m ON b.mandi_id = m.id
    JOIN crops c ON b.crop_id = c.id
    LEFT JOIN procurements p ON p.booking_id = b.id
    LEFT JOIN payments pay ON pay.booking_id = b.id
    WHERE b.farmer_id = ?
    ORDER BY b.booking_date DESC, b.id DESC
  `).all(req.params.id);

  res.json({ success: true, farmer, bookings });
});

// -------------------------------------------------------------
// 2. MANDIS & CROPS & CAPACITY
// -------------------------------------------------------------

router.get('/mandis', (req, res) => {
  const mandis = db.prepare('SELECT * FROM mandis WHERE is_active = 1').all();
  res.json({ success: true, mandis });
});

router.get('/crops', (req, res) => {
  const crops = db.prepare('SELECT * FROM crops').all();
  res.json({ success: true, crops });
});

router.put('/mandis/:id/capacity', (req, res) => {
  const { daily_capacity, slots_per_hour, operating_hours } = req.body;
  const stmt = db.prepare(`
    UPDATE mandis 
    SET daily_capacity = COALESCE(?, daily_capacity),
        slots_per_hour = COALESCE(?, slots_per_hour),
        operating_hours = COALESCE(?, operating_hours)
    WHERE id = ?
  `);
  stmt.run(daily_capacity, slots_per_hour, operating_hours, req.params.id);
  const updated = db.prepare('SELECT * FROM mandis WHERE id = ?').get(req.params.id);

  broadcastEvent('MANDI_CAPACITY_UPDATED', updated);
  res.json({ success: true, mandi: updated });
});

// -------------------------------------------------------------
// 3. AGMARKNET LIVE PRICES & 7-15 DAYS TREND
// -------------------------------------------------------------

router.get('/prices/live', async (req, res) => {
  const { commodity, state, market, limit } = req.query;
  const data = await fetchLiveMandiPrices({ commodity, state, market, limit: limit ? Number(limit) : 25 });
  res.json({ success: true, ...data });
});

router.get('/prices/trend', async (req, res) => {
  const { commodity = 'Soyabean', mandi = 'Pune APMC Mandi', days = 14 } = req.query;
  const trendData = await getPriceTrend(commodity, mandi, parseInt(days));
  res.json({ success: true, ...trendData });
});

// Custom Agmarknet query supporting format=xml, offset, and limit=1000
router.get('/prices/agmarknet-xml', async (req, res) => {
  const { 
    format = 'xml', 
    offset = 100, 
    limit = 1000, 
    apiKey = '579b464db66ec23bdd000001cdd3946e44ce4aad7209ff7b23ac571b',
    state,
    commodity 
  } = req.query;

  const result = await fetchAgmarknetCustom({ apiKey, format, offset, limit, state, commodity });
  res.json(result);
});

router.post('/prices/sync-bulk', async (req, res) => {
  const { 
    format = 'xml', 
    offset = 100, 
    limit = 1000, 
    apiKey = '579b464db66ec23bdd000001cdd3946e44ce4aad7209ff7b23ac571b',
    state = 'Maharashtra' 
  } = req.body;

  const result = await fetchAgmarknetCustom({ apiKey, format, offset, limit, state });
  res.json(result);
});

// -------------------------------------------------------------
// 4. SLOT BOOKING & RESCHEDULING
// -------------------------------------------------------------

const TIME_WINDOWS = [
  '08:00 AM - 10:00 AM',
  '10:00 AM - 12:00 PM',
  '12:00 PM - 02:00 PM',
  '02:00 PM - 04:00 PM',
  '04:00 PM - 06:00 PM'
];

router.get('/slots/available', (req, res) => {
  const { mandiId, date } = req.query;
  if (!mandiId || !date) {
    return res.status(400).json({ success: false, message: 'mandiId and date are required' });
  }

  const mandi = db.prepare('SELECT * FROM mandis WHERE id = ?').get(mandiId);
  if (!mandi) return res.status(404).json({ success: false, message: 'Mandi not found' });

  const windowCapacity = Math.floor(mandi.daily_capacity / TIME_WINDOWS.length);

  // Count existing bookings per time window
  const counts = db.prepare(`
    SELECT time_window, count(*) as booked_count
    FROM bookings
    WHERE mandi_id = ? AND booking_date = ? AND status != 'Cancelled'
    GROUP BY time_window
  `).all(mandiId, date);

  const countMap = {};
  counts.forEach(c => { countMap[c.time_window] = c.booked_count; });

  const slots = TIME_WINDOWS.map(window => {
    const booked = countMap[window] || 0;
    const available = Math.max(0, windowCapacity - booked);
    return {
      time_window: window,
      total_capacity: windowCapacity,
      booked_count: booked,
      available_count: available,
      is_available: available > 0
    };
  });

  res.json({ success: true, mandi, date, slots });
});

router.post('/bookings', async (req, res) => {
  const { farmer_id, mandi_id, crop_id, booking_date, time_window, estimated_qty, vehicle_no } = req.body;

  if (!farmer_id || !mandi_id || !crop_id || !booking_date || !time_window) {
    return res.status(400).json({ success: false, message: 'Missing required booking fields' });
  }

  const mandi = db.prepare('SELECT * FROM mandis WHERE id = ?').get(mandi_id);
  const farmer = db.prepare('SELECT * FROM farmers WHERE id = ?').get(farmer_id);
  const crop = db.prepare('SELECT * FROM crops WHERE id = ?').get(crop_id);

  // Generate globally unique token number e.g. PUN-2026-T005
  const prefix = (mandi.market_code || 'MND').split('-')[0];
  const year = new Date().getFullYear();
  const todayCount = db.prepare(`
    SELECT count(*) as count FROM bookings WHERE mandi_id = ? AND booking_date = ?
  `).get(mandi_id, booking_date).count;

  const maxId = db.prepare('SELECT COALESCE(MAX(id), 0) as max_id FROM bookings').get().max_id;
  const tokenNum = todayCount + 1;
  const token_no = `${prefix}-${year}-T${String(maxId + 1).padStart(3, '0')}`;

  try {
    const stmt = db.prepare(`
      INSERT INTO bookings (token_no, farmer_id, mandi_id, crop_id, booking_date, time_window, estimated_qty, vehicle_no, status, queue_number)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, 'Booked', ?)
    `);

    const info = stmt.run(token_no, farmer_id, mandi_id, crop_id, booking_date, time_window, estimated_qty || 20, vehicle_no || farmer.vehicle_no, tokenNum);
    const booking = db.prepare('SELECT * FROM bookings WHERE id = ?').get(info.lastInsertRowid);

    // Send SMS confirmation to farmer
    const smsMsg = `[शेतकरी राजा] स्लॉट बुक झाला! टोकन क्र: ${token_no}, मंडी: ${mandi.name}, पीक: ${crop.name_mr} (${crop.name}), दिनांक: ${booking_date}, वेळ: ${time_window}. कृपया वेळेवर उपस्थित रहा.`;
    await sendSMS({ phone: farmer.phone, message: smsMsg, type: 'BOOKING_CONFIRM' });

    broadcastEvent('NEW_BOOKING_CREATED', { booking, mandi, farmer, crop });

    res.json({ success: true, message: 'Slot booked successfully!', booking, token_no });
  } catch (err) {
    console.error('Booking error:', err);
    res.status(500).json({ success: false, message: 'Booking failed: ' + err.message });
  }
});

// 1-Tap Reschedule
router.post('/bookings/:id/reschedule', async (req, res) => {
  const { new_date, new_time_window, reason } = req.body;
  const booking = db.prepare('SELECT * FROM bookings WHERE id = ?').get(req.params.id);
  if (!booking) return res.status(404).json({ success: false, message: 'Booking not found' });

  const farmer = db.prepare('SELECT * FROM farmers WHERE id = ?').get(booking.farmer_id);
  const mandi = db.prepare('SELECT * FROM mandis WHERE id = ?').get(booking.mandi_id);
  const crop = db.prepare('SELECT * FROM crops WHERE id = ?').get(booking.crop_id);

  const prevSlot = `${booking.booking_date} (${booking.time_window})`;

  const stmt = db.prepare(`
    UPDATE bookings 
    SET booking_date = ?, time_window = ?, rescheduled_from = ?, status = 'Booked'
    WHERE id = ?
  `);
  stmt.run(new_date, new_time_window, prevSlot, booking.id);

  const updatedBooking = db.prepare('SELECT * FROM bookings WHERE id = ?').get(booking.id);

  const smsMsg = `[शेतकरी राजा] आपला टोकन ${booking.token_no} रीशेड्युल झाला आहे. नवीन दिनांक: ${new_date}, नवीन वेळ: ${new_time_window}. मंडी: ${mandi.name}.`;
  await sendSMS({ phone: farmer.phone, message: smsMsg, type: 'RESCHEDULE' });

  broadcastEvent('BOOKING_RESCHEDULED', { booking: updatedBooking, mandi, farmer });

  res.json({ success: true, message: 'Slot rescheduled successfully!', booking: updatedBooking });
});

// -------------------------------------------------------------
// 5. LIVE QUEUE STATUS & WAIT TIME
// -------------------------------------------------------------

router.get('/queue/mandi/:mandiId', (req, res) => {
  const { mandiId } = req.params;
  const today = req.query.date || new Date().toISOString().split('T')[0];

  const mandi = db.prepare('SELECT * FROM mandis WHERE id = ?').get(mandiId);
  if (!mandi) return res.status(404).json({ success: false, message: 'Mandi not found' });

  const bookings = db.prepare(`
    SELECT b.*, f.name as farmer_name, f.phone as farmer_phone, f.village as farmer_village,
           c.name as crop_name, c.name_mr as crop_name_mr, c.icon as crop_icon,
           p.net_weight_quintals, p.rate_per_quintal, p.net_payable,
           pay.status as payment_status
    FROM bookings b
    JOIN farmers f ON b.farmer_id = f.id
    JOIN crops c ON b.crop_id = c.id
    LEFT JOIN procurements p ON p.booking_id = b.id
    LEFT JOIN payments pay ON pay.booking_id = b.id
    WHERE b.mandi_id = ? AND b.booking_date = ? AND b.status != 'Cancelled'
    ORDER BY 
      CASE b.status
        WHEN 'In Progress' THEN 1
        WHEN 'Arrived' THEN 2
        WHEN 'Booked' THEN 3
        WHEN 'Completed' THEN 4
        ELSE 5
      END,
      b.queue_number ASC
  `).all(mandiId, today);

  // Calculate current serving token
  const inProgress = bookings.find(b => b.status === 'In Progress');
  const currentlyServing = inProgress ? inProgress.token_no : (bookings.find(b => b.status === 'Arrived')?.token_no || 'None');

  const arrivedCount = bookings.filter(b => b.status === 'Arrived').length;
  const completedCount = bookings.filter(b => b.status === 'Completed').length;
  const totalToday = bookings.length;

  res.json({
    success: true,
    mandi,
    date: today,
    currentlyServing,
    arrivedCount,
    completedCount,
    totalToday,
    queue: bookings
  });
});

router.get('/queue/booking/:bookingId', (req, res) => {
  const booking = db.prepare(`
    SELECT b.*, m.name as mandi_name, m.district as mandi_district, f.name as farmer_name, f.phone as farmer_phone,
           c.name as crop_name, c.name_mr as crop_name_mr
    FROM bookings b
    JOIN mandis m ON b.mandi_id = m.id
    JOIN farmers f ON b.farmer_id = f.id
    JOIN crops c ON b.crop_id = c.id
    WHERE b.id = ?
  `).get(req.params.bookingId);

  if (!booking) return res.status(404).json({ success: false, message: 'Booking not found' });

  // Count how many ahead of this farmer
  const ahead = db.prepare(`
    SELECT count(*) as count 
    FROM bookings 
    WHERE mandi_id = ? AND booking_date = ? AND queue_number < ? AND status IN ('Booked', 'Arrived', 'In Progress')
  `).get(booking.mandi_id, booking.booking_date, booking.queue_number).count;

  // Avg service time per farmer is approx 8-10 minutes
  const estimatedWaitMinutes = ahead * 8;

  res.json({
    success: true,
    booking,
    queuePosition: ahead + 1,
    aheadCount: ahead,
    estimatedWaitMinutes,
    statusText: ahead === 0 && booking.status === 'In Progress'
      ? 'Currently at Weighbridge / Procurement Counter'
      : ahead === 0
      ? 'You are next! Please be ready at Gate'
      : `You are #${ahead + 1} in line (~${estimatedWaitMinutes} mins wait)`
  });
});

// -------------------------------------------------------------
// 6. MANDI OFFICER ACTIONS
// -------------------------------------------------------------

router.post('/officer/booking/:id/status', async (req, res) => {
  const { status } = req.body; // 'Arrived', 'No-show', 'In Progress'
  const booking = db.prepare('SELECT * FROM bookings WHERE id = ?').get(req.params.id);
  if (!booking) return res.status(404).json({ success: false, message: 'Booking not found' });

  const farmer = db.prepare('SELECT * FROM farmers WHERE id = ?').get(booking.farmer_id);
  const mandi = db.prepare('SELECT * FROM mandis WHERE id = ?').get(booking.mandi_id);

  db.prepare('UPDATE bookings SET status = ? WHERE id = ?').run(status, booking.id);
  const updated = db.prepare('SELECT * FROM bookings WHERE id = ?').get(booking.id);

  if (status === 'Arrived') {
    const msg = `[शेतकरी राजा] टोकन ${booking.token_no} आगमन नोंदवले गेले आहे. कृपया वजन काट्याकडे (Weighbridge) जाण्यासाठी तयार रहा.`;
    await sendSMS({ phone: farmer.phone, message: msg, type: 'QUEUE_ALERT' });
  }

  broadcastEvent('BOOKING_STATUS_CHANGED', { booking: updated, status });
  res.json({ success: true, booking: updated });
});

router.post('/officer/call-next', async (req, res) => {
  const { mandi_id, booking_id } = req.body;
  let targetBooking = null;

  if (booking_id) {
    targetBooking = db.prepare('SELECT * FROM bookings WHERE id = ?').get(booking_id);
  } else {
    // Find next in line that is Arrived or Booked
    const today = new Date().toISOString().split('T')[0];
    targetBooking = db.prepare(`
      SELECT * FROM bookings 
      WHERE mandi_id = ? AND booking_date = ? AND status IN ('Arrived', 'Booked')
      ORDER BY queue_number ASC LIMIT 1
    `).get(mandi_id, today);
  }

  if (!targetBooking) {
    return res.status(400).json({ success: false, message: 'No waiting farmers in queue' });
  }

  // Update status to 'In Progress' and set called_at
  db.prepare(`
    UPDATE bookings 
    SET status = 'In Progress', called_at = CURRENT_TIMESTAMP 
    WHERE id = ?
  `).run(targetBooking.id);

  const updated = db.prepare('SELECT * FROM bookings WHERE id = ?').get(targetBooking.id);
  const farmer = db.prepare('SELECT * FROM farmers WHERE id = ?').get(updated.farmer_id);
  const crop = db.prepare('SELECT * FROM crops WHERE id = ?').get(updated.crop_id);
  const mandi = db.prepare('SELECT * FROM mandis WHERE id = ?').get(updated.mandi_id);

  const announcement = {
    token_no: updated.token_no,
    farmer_name: farmer.name,
    crop_name: crop.name_mr,
    gate: 'Gate 1 (प्रवेशद्वार क्र. १)',
    text_mr: `टोकन क्रमांक ${updated.token_no}, शेतकरी ${farmer.name}, कृपया वजन काटा गेट क्रमांक १ वर या.`,
    text_hi: `टोकन नंबर ${updated.token_no}, किसान ${farmer.name}, कृपया धर्मकांटा गेट नंबर १ पर आएं।`,
    text_en: `Token number ${updated.token_no}, Farmer ${farmer.name}, please proceed to Weighbridge Gate 1.`
  };

  const msg = `[शेतकरी राजा] टोकन ${updated.token_no} बोलाविले आहे! कृपया आपले वाहन (${farmer.vehicle_no || 'Tractor'}) वजन काट्यावर आणा.`;
  await sendSMS({ phone: farmer.phone, message: msg, type: 'CALL_ALERT' });

  broadcastEvent('TOKEN_CALLED', { booking: updated, farmer, announcement });
  res.json({ success: true, booking: updated, announcement });
});

router.post('/officer/procurement', async (req, res) => {
  const {
    booking_id,
    gross_weight_kg,
    tare_weight_kg,
    moisture_pct,
    quality_grade,
    rate_per_quintal,
    deductions = 0,
    officer_name = 'Vinod Shinde'
  } = req.body;

  const booking = db.prepare('SELECT * FROM bookings WHERE id = ?').get(booking_id);
  if (!booking) return res.status(404).json({ success: false, message: 'Booking not found' });

  const gross = parseFloat(gross_weight_kg) || 0;
  const tare = parseFloat(tare_weight_kg) || 0;
  const netKg = Math.max(0, gross - tare);
  const netQuintals = parseFloat((netKg / 100).toFixed(2));
  const rate = parseFloat(rate_per_quintal) || 0;
  const grossAmount = Math.round(netQuintals * rate);
  const deductionAmt = parseFloat(deductions) || 0;
  const netPayable = Math.max(0, grossAmount - deductionAmt);

  const procCount = db.prepare('SELECT count(*) as count FROM procurements').get().count + 1;
  const procNo = `PROC-2026-${String(procCount).padStart(4, '0')}`;
  const slipNo = `WB-2026-${Math.floor(1000 + Math.random() * 9000)}`;

  const insertProc = db.prepare(`
    INSERT OR REPLACE INTO procurements 
    (booking_id, procurement_no, gross_weight_kg, tare_weight_kg, net_weight_quintals, moisture_pct, quality_grade, rate_per_quintal, gross_amount, deductions, net_payable, officer_name, weighment_slip_no)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
  `);

  insertProc.run(booking_id, procNo, gross, tare, netQuintals, moisture_pct || 12.0, quality_grade || 'FAQ Grade A', rate, grossAmount, deductionAmt, netPayable, officer_name, slipNo);

  // Update booking status to 'Completed'
  db.prepare("UPDATE bookings SET status = 'Completed' WHERE id = ?").run(booking_id);

  // Create or update payment record
  const insertPayment = db.prepare(`
    INSERT OR REPLACE INTO payments (booking_id, amount, status)
    VALUES (?, ?, 'Pending')
  `);
  insertPayment.run(booking_id, netPayable);

  const farmer = db.prepare('SELECT * FROM farmers WHERE id = ?').get(booking.farmer_id);
  const crop = db.prepare('SELECT * FROM crops WHERE id = ?').get(booking.crop_id);

  const smsMsg = `[शेतकरी राजा पावती] टोकन ${booking.token_no}: वजन ${netQuintals} क्विंटल ${crop.name_mr}, दर ₹${rate}/क्विंटल, एकूण रक्कम: ₹${netPayable.toLocaleString('en-IN')}. खरेदी पूर्ण झाली. पावती पोर्टलवर उपलब्ध आहे.`;
  await sendSMS({ phone: farmer.phone, message: smsMsg, type: 'PROCUREMENT_COMPLETE' });

  broadcastEvent('PROCUREMENT_COMPLETED', { booking_id, procNo, netQuintals, netPayable });
  res.json({ success: true, procurement_no: procNo, net_payable: netPayable, net_weight_quintals: netQuintals });
});

router.post('/officer/payment', async (req, res) => {
  const { booking_id, status = 'Paid', utr_number, bank_name } = req.body;
  const booking = db.prepare('SELECT * FROM bookings WHERE id = ?').get(booking_id);
  if (!booking) return res.status(404).json({ success: false, message: 'Booking not found' });

  const farmer = db.prepare('SELECT * FROM farmers WHERE id = ?').get(booking.farmer_id);
  const proc = db.prepare('SELECT * FROM procurements WHERE booking_id = ?').get(booking_id);
  const amount = proc ? proc.net_payable : 0;
  const utr = utr_number || `SBIN${Date.now().toString().slice(-9)}`;
  const bName = bank_name || farmer.bank_name || 'State Bank of India';
  const last4 = (farmer.account_no || '4321').slice(-4);

  const stmt = db.prepare(`
    INSERT OR REPLACE INTO payments (booking_id, amount, status, utr_number, bank_name, account_last4, paid_at)
    VALUES (?, ?, ?, ?, ?, ?, CURRENT_TIMESTAMP)
  `);
  stmt.run(booking_id, amount, status, utr, bName, last4);

  if (status === 'Paid') {
    const msg = `[शेतकरी राजा DBT] अभिनंदन! टोकन ${booking.token_no} चे ₹${amount.toLocaleString('en-IN')} थेट बँक खात्यात जमा (A/C XX${last4}). UTR No: ${utr}.`;
    await sendSMS({ phone: farmer.phone, message: msg, type: 'PAYMENT_CREDITED' });
  }

  broadcastEvent('PAYMENT_STATUS_UPDATED', { booking_id, status, utr, amount });
  res.json({ success: true, status, utr_number: utr, amount });
});

router.get('/officer/stats/:mandiId', (req, res) => {
  const { mandiId } = req.params;
  const today = req.query.date || new Date().toISOString().split('T')[0];

  const totalBookings = db.prepare('SELECT count(*) as count FROM bookings WHERE mandi_id = ? AND booking_date = ?').get(mandiId, today).count;
  const arrived = db.prepare("SELECT count(*) as count FROM bookings WHERE mandi_id = ? AND booking_date = ? AND status = 'Arrived'").get(mandiId, today).count;
  const inProgress = db.prepare("SELECT count(*) as count FROM bookings WHERE mandi_id = ? AND booking_date = ? AND status = 'In Progress'").get(mandiId, today).count;
  const completed = db.prepare("SELECT count(*) as count FROM bookings WHERE mandi_id = ? AND booking_date = ? AND status = 'Completed'").get(mandiId, today).count;
  const noShow = db.prepare("SELECT count(*) as count FROM bookings WHERE mandi_id = ? AND booking_date = ? AND status = 'No-show'").get(mandiId, today).count;

  const procStats = db.prepare(`
    SELECT COALESCE(SUM(p.net_weight_quintals), 0) as total_quintals,
           COALESCE(SUM(p.net_payable), 0) as total_disbursed
    FROM procurements p
    JOIN bookings b ON p.booking_id = b.id
    WHERE b.mandi_id = ? AND b.booking_date = ?
  `).get(mandiId, today);

  res.json({
    success: true,
    stats: {
      totalBookings,
      arrived,
      inProgress,
      completed,
      noShow,
      totalQuintals: parseFloat(procStats.total_quintals.toFixed(2)),
      totalDisbursed: procStats.total_disbursed
    }
  });
});

// -------------------------------------------------------------
// 7. DIGITAL RECEIPT (PAVTI)
// -------------------------------------------------------------

router.get('/receipt/:bookingId', (req, res) => {
  const receipt = db.prepare(`
    SELECT b.token_no, b.booking_date, b.time_window, b.vehicle_no as booking_vehicle,
           f.name as farmer_name, f.phone as farmer_phone, f.village, f.district as farmer_district,
           f.bank_name, f.account_no, f.ifsc_code,
           m.name as mandi_name, m.address as mandi_address, m.contact_phone as mandi_phone,
           c.name as crop_name, c.name_mr as crop_name_mr, c.msp as crop_msp,
           p.procurement_no, p.weighment_slip_no, p.gross_weight_kg, p.tare_weight_kg, p.net_weight_quintals,
           p.moisture_pct, p.quality_grade, p.rate_per_quintal, p.gross_amount, p.deductions, p.net_payable,
           p.officer_name, p.created_at as procurement_date,
           pay.status as payment_status, pay.utr_number, pay.paid_at
    FROM bookings b
    JOIN farmers f ON b.farmer_id = f.id
    JOIN mandis m ON b.mandi_id = m.id
    JOIN crops c ON b.crop_id = c.id
    LEFT JOIN procurements p ON p.booking_id = b.id
    LEFT JOIN payments pay ON pay.booking_id = b.id
    WHERE b.id = ?
  `).get(req.params.bookingId);

  if (!receipt) return res.status(404).json({ success: false, message: 'Receipt not found' });
  res.json({ success: true, receipt });
});

// -------------------------------------------------------------
// 8. SMS LOGS
// -------------------------------------------------------------

router.get('/sms/logs', (req, res) => {
  const logs = getSMSLogs(req.query.phone, 100);
  res.json({ success: true, logs });
});

router.post('/sms/send-test', async (req, res) => {
  const { phone, message } = req.body;
  const result = await sendSMS({ phone, message, type: 'MANUAL_TEST' });
  res.json({ success: true, result });
});
