import Database from 'better-sqlite3';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const dbPath = path.join(__dirname, 'shetkari_raja.db');

export const db = new Database(dbPath);
db.pragma('journal_mode = WAL');
db.pragma('foreign_keys = ON');

// Initialize schema
export function initDB() {
  db.exec(`
    CREATE TABLE IF NOT EXISTS farmers (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT NOT NULL,
      phone TEXT UNIQUE NOT NULL,
      village TEXT,
      district TEXT,
      state TEXT DEFAULT 'Maharashtra',
      bank_name TEXT,
      account_no TEXT,
      ifsc_code TEXT,
      vehicle_type TEXT DEFAULT 'Tractor',
      vehicle_no TEXT,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP
    );

    CREATE TABLE IF NOT EXISTS officers (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      username TEXT UNIQUE NOT NULL,
      password TEXT NOT NULL,
      name TEXT NOT NULL,
      designation TEXT NOT NULL,
      mandi_id INTEGER NOT NULL
    );

    CREATE TABLE IF NOT EXISTS mandis (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT NOT NULL,
      state TEXT NOT NULL,
      district TEXT NOT NULL,
      market_code TEXT,
      address TEXT,
      contact_phone TEXT,
      daily_capacity INTEGER DEFAULT 60,
      slots_per_hour INTEGER DEFAULT 10,
      operating_hours TEXT DEFAULT '08:00 AM - 05:00 PM',
      is_active INTEGER DEFAULT 1
    );

    CREATE TABLE IF NOT EXISTS crops (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT NOT NULL,
      name_mr TEXT NOT NULL,
      name_hi TEXT NOT NULL,
      category TEXT NOT NULL,
      msp REAL NOT NULL,
      unit TEXT DEFAULT 'Quintal',
      icon TEXT
    );

    CREATE TABLE IF NOT EXISTS bookings (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      token_no TEXT UNIQUE NOT NULL,
      farmer_id INTEGER NOT NULL,
      mandi_id INTEGER NOT NULL,
      crop_id INTEGER NOT NULL,
      booking_date TEXT NOT NULL,
      time_window TEXT NOT NULL,
      estimated_qty REAL NOT NULL,
      vehicle_no TEXT,
      status TEXT DEFAULT 'Booked',
      queue_number INTEGER,
      called_at DATETIME,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
      rescheduled_from TEXT,
      FOREIGN KEY (farmer_id) REFERENCES farmers(id),
      FOREIGN KEY (mandi_id) REFERENCES mandis(id),
      FOREIGN KEY (crop_id) REFERENCES crops(id)
    );

    CREATE TABLE IF NOT EXISTS procurements (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      booking_id INTEGER UNIQUE NOT NULL,
      procurement_no TEXT UNIQUE NOT NULL,
      gross_weight_kg REAL NOT NULL,
      tare_weight_kg REAL NOT NULL,
      net_weight_quintals REAL NOT NULL,
      moisture_pct REAL DEFAULT 12.0,
      quality_grade TEXT DEFAULT 'FAQ Grade A',
      rate_per_quintal REAL NOT NULL,
      gross_amount REAL NOT NULL,
      deductions REAL DEFAULT 0.0,
      net_payable REAL NOT NULL,
      officer_name TEXT,
      weighment_slip_no TEXT,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
      FOREIGN KEY (booking_id) REFERENCES bookings(id)
    );

    CREATE TABLE IF NOT EXISTS payments (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      booking_id INTEGER UNIQUE NOT NULL,
      amount REAL NOT NULL,
      status TEXT DEFAULT 'Pending',
      utr_number TEXT,
      bank_name TEXT,
      account_last4 TEXT,
      paid_at DATETIME,
      FOREIGN KEY (booking_id) REFERENCES bookings(id)
    );

    CREATE TABLE IF NOT EXISTS sms_logs (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      phone TEXT NOT NULL,
      message TEXT NOT NULL,
      type TEXT NOT NULL,
      status TEXT DEFAULT 'Delivered',
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP
    );

    CREATE TABLE IF NOT EXISTS price_cache (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      commodity TEXT NOT NULL,
      market TEXT NOT NULL,
      date TEXT NOT NULL,
      min_price REAL,
      max_price REAL,
      modal_price REAL,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
      UNIQUE(commodity, market, date)
    );
  `);

  seedData();
}

function seedData() {
  // Check if mandis exist
  const count = db.prepare('SELECT count(*) as count FROM mandis').get().count;
  if (count > 0) return;

  console.log('Seeding initial data for Shetkari Raja...');

  // 1. Mandis
  const insertMandi = db.prepare(`
    INSERT INTO mandis (name, state, district, market_code, address, contact_phone, daily_capacity, slots_per_hour, operating_hours)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
  `);

  const mandisData = [
    ['Pune APMC Mandi (Market Yard)', 'Maharashtra', 'Pune', 'PUN-01', 'Gultekdi, Market Yard, Pune - 411037', '020-24261234', 80, 15, '08:00 AM - 05:00 PM'],
    ['Lasalgaon APMC (Asia Largest Onion Mandi)', 'Maharashtra', 'Nashik', 'NSK-02', 'Station Road, Lasalgaon, Nashik - 422306', '02550-266222', 120, 20, '07:30 AM - 06:00 PM'],
    ['Nagpur APMC Mandi (Kalamna Market)', 'Maharashtra', 'Nagpur', 'NGP-03', 'Kalamna Market Yard, Nagpur - 440026', '0712-2680456', 90, 15, '08:00 AM - 05:30 PM'],
    ['Latur APMC Mandi (Pulse & Oilseed Capital)', 'Maharashtra', 'Latur', 'LTR-04', 'Near Railway Station, Latur - 413512', '02382-243120', 100, 18, '08:00 AM - 05:00 PM'],
    ['Akola APMC Mandi (Cotton & Soybean)', 'Maharashtra', 'Akola', 'AKL-05', 'APMC Complex, Station Road, Akola - 444001', '0724-2435678', 75, 12, '08:00 AM - 05:00 PM'],
    ['Amravati APMC (Cotton Hub)', 'Maharashtra', 'Amravati', 'AMR-06', 'Cotton Market Yard, Amravati - 444601', '0721-2567890', 70, 12, '08:00 AM - 05:00 PM']
  ];

  for (const m of mandisData) {
    insertMandi.run(...m);
  }

  // 2. Crops
  const insertCrop = db.prepare(`
    INSERT INTO crops (name, name_mr, name_hi, category, msp, unit, icon)
    VALUES (?, ?, ?, ?, ?, ?, ?)
  `);

  const cropsData = [
    ['Soyabean', 'सोयाबीन', 'सोयाबीन', 'Oilseed', 4892, 'Quintal', '🌱'],
    ['Cotton (Kapas)', 'कापूस', 'कपास', 'Cash Crop', 7121, 'Quintal', '☁️'],
    ['Wheat (Gahu)', 'गहू', 'गेहूं', 'Cereal', 2275, 'Quintal', '🌾'],
    ['Onion (Kanda)', 'कांदा', 'प्याज', 'Vegetable', 1850, 'Quintal', '🧅'],
    ['Gram / Chana', 'हरभरा (चना)', 'चना', 'Pulse', 5440, 'Quintal', '🥜'],
    ['Tur / Arhar (Pigeon Pea)', 'तूर', 'अरहर (तूर)', 'Pulse', 7550, 'Quintal', '🍲'],
    ['Maize (Makka)', 'मका', 'मक्का', 'Cereal', 2090, 'Quintal', '🌽'],
    ['Tomato', 'टोमॅटो', 'टमाटर', 'Vegetable', 1600, 'Quintal', '🍅']
  ];

  for (const c of cropsData) {
    insertCrop.run(...c);
  }

  // 3. Officers
  const insertOfficer = db.prepare(`
    INSERT INTO officers (username, password, name, designation, mandi_id)
    VALUES (?, ?, ?, ?, ?)
  `);

  insertOfficer.run('officer.pune', 'mandi123', 'Vinod Shinde', 'Senior Procurement Officer', 1);
  insertOfficer.run('officer.lasalgaon', 'mandi123', 'Sunil Gaikwad', 'Chief APMC Inspector', 2);
  insertOfficer.run('admin', 'admin123', 'Rajesh Kadam', 'APMC State Director', 1);

  // 4. Pre-seeded Farmers
  const insertFarmer = db.prepare(`
    INSERT INTO farmers (name, phone, village, district, state, bank_name, account_no, ifsc_code, vehicle_type, vehicle_no)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
  `);

  const farmersData = [
    ['Tukaram Bapu Patil', '9876543210', 'Baramati', 'Pune', 'Maharashtra', 'State Bank of India', '30987654321', 'SBIN0001234', 'Mahindra 575 DI Tractor', 'MH-12-AB-4567'],
    ['Ramesh Balasaheb Pawar', '9890123456', 'Pimpalgaon', 'Nashik', 'Maharashtra', 'Bank of Maharashtra', '60123456789', 'MAHB0000456', 'Bolero Maxi Truck', 'MH-15-CD-7890'],
    ['Dnyaneshwar Vitthal Deshmukh', '9765432109', 'Ausa', 'Latur', 'Maharashtra', 'HDFC Bank', '50100456789012', 'HDFC0001890', 'Swaraj 744 FE Tractor', 'MH-24-EF-1122'],
    ['Sanjay Shankar Jadhav', '9423123456', 'Murtizapur', 'Akola', 'Maharashtra', 'Punjab National Bank', '4512001500045678', 'PUNB0045100', 'Tata Ace Gold', 'MH-30-GH-3344']
  ];

  for (const f of farmersData) {
    insertFarmer.run(...f);
  }

  // 5. Pre-seeded Bookings for Today to demonstrate the Live Queue right away!
  const today = new Date().toISOString().split('T')[0];
  const insertBooking = db.prepare(`
    INSERT INTO bookings (token_no, farmer_id, mandi_id, crop_id, booking_date, time_window, estimated_qty, vehicle_no, status, queue_number)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
  `);

  // Pre-seed 4 bookings for Pune Mandi
  insertBooking.run('PUN-2026-T01', 2, 1, 1, today, '08:00 AM - 10:00 AM', 25.0, 'MH-15-CD-7890', 'Completed', 1);
  insertBooking.run('PUN-2026-T02', 3, 1, 1, today, '08:00 AM - 10:00 AM', 35.0, 'MH-24-EF-1122', 'In Progress', 2);
  insertBooking.run('PUN-2026-T03', 4, 1, 2, today, '10:00 AM - 12:00 PM', 40.0, 'MH-30-GH-3344', 'Arrived', 3);
  insertBooking.run('PUN-2026-T04', 1, 1, 1, today, '10:00 AM - 12:00 PM', 30.0, 'MH-12-AB-4567', 'Booked', 4);

  // Pre-seed Procurement for Token 1
  const insertProcurement = db.prepare(`
    INSERT INTO procurements (booking_id, procurement_no, gross_weight_kg, tare_weight_kg, net_weight_quintals, moisture_pct, quality_grade, rate_per_quintal, gross_amount, deductions, net_payable, officer_name, weighment_slip_no)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
  `);

  insertProcurement.run(1, 'PROC-PUN-001', 2850, 350, 25.00, 11.5, 'FAQ Grade A', 4920, 123000, 500, 122500, 'Vinod Shinde', 'WB-2026-9081');

  // Pre-seed Payment for Token 1
  const insertPayment = db.prepare(`
    INSERT INTO payments (booking_id, amount, status, utr_number, bank_name, account_last4, paid_at)
    VALUES (?, ?, ?, ?, ?, ?, datetime('now', '-2 hours'))
  `);

  insertPayment.run(1, 122500, 'Paid', 'SBIN0029384756', 'Bank of Maharashtra', '6789');

  console.log('Database initialized and seeded successfully.');
}
