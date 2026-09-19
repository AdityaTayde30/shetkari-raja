# 🌾 शेतकरी राजा (Shetkari Raja)
## National Mandi Procurement & Depot Dispatch Management System

![Shetkari Raja Mandi Procurement Portal](screenshots/github_screenshot.png)

A production-grade E-Procurement platform modeled after the **Food Corporation of India (FCI)** workflow, facilitating transparent, end-to-end grain procurement from APMC Mandis to Storage Depots with automated CCEA Minimum Support Price (MSP) disbursements and DBT vouchers.

---

## 🌟 Key Features

1. **Complete 8-Stage FCI Mandi-to-Depot Flow**:
   - **Mandi Profile & Technical Assistant (TA) Mapping**: Associated depots, TA in-charge verification.
   - **Farmer Token Booking**: Online appointment scheduling with CCEA MSP calculation.
   - **Quality Inspection Lab**: Grain moisture %, Fair Average Quality (FAQ) standards & tolerance test.
   - **Electronic Weighbridge Tare**: Standard SBT 580g bag tare deductions, gross/net metric calculation.
   - **Farmer Payment Details**: Statutory deductions, net DBT voucher generation, printable slips.
   - **Depot Truck Dispatch**: Dispatch Truck Chit (Challan) generation with barcode and consignor data.
   - **Depot Inward Processing**: In-weight gross weighment, depot quality checks, Shed & Stack allocation (`3B01A`, `3B03B`).
   - **Daily Statement of Receipt (DSR)**: Official warehouse receipts grouped by shed, stack, and MT.

2. **Supabase Cloud Backend**:
   - Live synchronization with Supabase PostgreSQL database.
   - All appointment and token bookings are saved directly to `appointment_bookings`.
   - Real-time cloud sync across devices.

3. **Master Admin Booking Console**:
   - **Single-Slot Admin Rule**: Enforces one master administrator account (once created, registration is permanently locked).
   - **Footer-Only Entry Point**: Discrete admin portal access exclusively in the bottom footer.
   - **Live Booking Oversight**: Search, filter by status or crop, view full dossier, update status, and export to CSV.

4. **All-India Procurement Hubs**:
   - 15 Indian States, 50+ integrated APMC mandis.
   - 16 Official MSP Crops (Wheat, Paddy, Barley, Mustard, Gram, etc.).
   - 12 Regional Indian Languages support.

5. **AI & Smart Innovation Modules**:
   - **AI Computer Vision Grain Grader**: Camera-based quality inspection.
   - **Multilingual Voice Assistant**: Voice-based appointment booking in Indian languages.
   - **Weather & Transport Radar**: Agromet advisory, mandi yard queue congestion tracker.
   - **Govt Policy Analytics Dashboard**: District procurement targets vs actuals.

---

## 🚀 Quick Start

### Prerequisites
- [Node.js](https://nodejs.org/) (v18 or higher)
- [npm](https://www.npmjs.com/) or [yarn](https://yarnpkg.com/)

### Installation

```bash
# Clone the repository
git clone https://github.com/your-username/shetkari-raja.git
cd shetkari-raja

# Install dependencies
npm install

# Start development server
npm run dev
```

The portal will run at `http://localhost:5173/`.

### Build for Production

```bash
# Web Build
npm run build

# Android APK Build (via Capacitor)
npm run apk:build
```

---

## 🔐 Credentials & Demo Profiles

Click any of the **Quick Select Video Login Profile** buttons on the login screen:

| Role | User ID | Password | Access / Scope |
| :--- | :--- | :--- | :--- |
| **Mandi TA Officer** | `user40_TA_Karnal` | `Password@123` | Appointment Booking, Quality Lab, Payment Slips |
| **Depot Manager** | `user37_ManagerDepot_Karnal` | `Password@123` | Warehouse Stacking (Shed 3), Quality Record, DSR |
| **Weighbridge In-charge** | `user32_WI_Karnal` | `Password@123` | In-Weight Gross, Out-Weight Tare, Exit Gatepass |

---

## 🛠️ Tech Stack
- **Frontend**: React 18, TypeScript, Vite
- **Styling**: Tailwind CSS, Lucide React
- **Mobile**: Capacitor (Android)
- **Backend & Database**: Supabase (PostgreSQL, Row Level Security)
- **Deployment**: Vite SPA / Android App
