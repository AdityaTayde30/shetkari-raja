import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import FarmerPortal from './views/FarmerPortal';
import MandiOfficerPortal from './views/MandiOfficerPortal';
import FarmerAuthModal from './components/FarmerAuthModal';
import NotificationDrawer from './components/NotificationDrawer';
import PriceTrendModal from './components/PriceTrendModal';
import SlotBookingModal from './components/SlotBookingModal';
import RescheduleModal from './components/RescheduleModal';
import DigitalReceiptModal from './components/DigitalReceiptModal';
import { announceTokenSpeech } from './utils/audio';
import { Megaphone, MessageSquare, X } from 'lucide-react';

export default function App() {
  const [portal, setPortal] = useState('farmer'); // 'farmer' | 'officer'
  const [lang, setLang] = useState('mr'); // Marathi by default for authentic Shetkari Raja experience
  const [user, setUser] = useState(null); // Farmer or Officer
  const [audioEnabled, setAudioEnabled] = useState(true);
  const [wsConnected, setWsConnected] = useState(false);
  const [wsMessage, setWsMessage] = useState(null);

  // App Master Data
  const [mandis, setMandis] = useState([]);
  const [crops, setCrops] = useState([]);
  const [activeBooking, setActiveBooking] = useState(null);

  // SMS & Notifications State
  const [smsLogs, setSmsLogs] = useState([]);
  const [unreadCount, setUnreadCount] = useState(0);
  const [toastAlert, setToastAlert] = useState(null);

  // Modals
  const [authModalOpen, setAuthModalOpen] = useState(false);
  const [notificationsOpen, setNotificationsOpen] = useState(false);
  const [priceTrendModalOpen, setPriceTrendModalOpen] = useState(false);
  const [priceTrendCommodity, setPriceTrendCommodity] = useState(null);
  const [priceTrendMandi, setPriceTrendMandi] = useState(null);

  const [bookingModalOpen, setBookingModalOpen] = useState(false);
  const [bookingCrop, setBookingCrop] = useState(null);
  const [bookingMandi, setBookingMandi] = useState(null);

  const [rescheduleModalOpen, setRescheduleModalOpen] = useState(false);
  const [bookingToReschedule, setBookingToReschedule] = useState(null);

  const [receiptModalOpen, setReceiptModalOpen] = useState(false);
  const [receiptBookingId, setReceiptBookingId] = useState(null);

  // Fetch initial crops, mandis, and pre-fill demo user
  useEffect(() => {
    fetchInitialData();
    fetchSMSLogs();
    setupWebSocket();
  }, []);

  const fetchInitialData = async () => {
    try {
      const [mandisRes, cropsRes, farmersRes] = await Promise.all([
        fetch('/api/mandis'),
        fetch('/api/crops'),
        fetch('/api/farmers')
      ]);
      const mandisData = await mandisRes.json();
      const cropsData = await cropsRes.json();
      const farmersData = await farmersRes.json();

      if (mandisData.success) setMandis(mandisData.mandis);
      if (cropsData.success) setCrops(cropsData.crops);

      // Pre-select first demo farmer (Tukaram Patil) for instant interactive experience
      if (farmersData.success && farmersData.farmers?.length > 0 && !user) {
        setUser(farmersData.farmers[0]);
      }
    } catch (err) {
      console.error('Failed to load initial data:', err);
    }
  };

  const fetchSMSLogs = async () => {
    try {
      const res = await fetch('/api/sms/logs');
      const data = await res.json();
      if (data.success) {
        setSmsLogs(data.logs || []);
      }
    } catch (err) {
      console.error('Failed to load SMS logs:', err);
    }
  };

  // WebSocket live connection
  const setupWebSocket = () => {
    const protocol = window.location.protocol === 'https:' ? 'wss:' : 'ws:';
    const wsUrl = `${protocol}//${window.location.host}/ws`;

    let ws;
    try {
      ws = new WebSocket(wsUrl);
    } catch (e) {
      console.warn('WebSocket connection attempt fallback:', e);
      return;
    }

    ws.onopen = () => {
      console.log('WebSocket connected to Shetkari Raja live server');
      setWsConnected(true);
    };

    ws.onmessage = (evt) => {
      try {
        const payload = JSON.parse(evt.data);
        console.log('[Live Event]:', payload);
        setWsMessage(payload);

        if (payload.type === 'SMS_RECEIVED') {
          setSmsLogs(prev => [payload.data, ...prev]);
          setUnreadCount(c => c + 1);
          showToast(`📩 New SMS Alert: ${payload.data.message}`, 'sms');
        } else if (payload.type === 'TOKEN_CALLED') {
          const ann = payload.data.announcement;
          showToast(`📢 Token Called: ${ann?.token_no} (${ann?.farmer_name})`, 'call');
          if (audioEnabled && ann) {
            announceTokenSpeech(ann, lang);
          }
        } else if (payload.type === 'BOOKING_STATUS_CHANGED' || payload.type === 'PROCUREMENT_COMPLETED') {
          showToast(`⚡ Queue updated for Token ${payload.data?.booking?.token_no || ''}`, 'update');
        }
      } catch (err) {
        console.error('Failed to process WebSocket event:', err);
      }
    };

    ws.onclose = () => {
      setWsConnected(false);
      // Reconnect after 3 seconds
      setTimeout(setupWebSocket, 3000);
    };

    ws.onerror = (err) => {
      console.warn('WebSocket error:', err);
      ws.close();
    };
  };

  const showToast = (message, type = 'info') => {
    setToastAlert({ message, type, time: Date.now() });
    setTimeout(() => {
      setToastAlert(null);
    }, 6000);
  };

  const handleOpenPriceTrend = (commodity, mandi) => {
    setPriceTrendCommodity(commodity);
    setPriceTrendMandi(mandi);
    setPriceTrendModalOpen(true);
  };

  const handleOpenBooking = (crop, mandi) => {
    if (!user) {
      setAuthModalOpen(true);
      return;
    }
    setBookingCrop(crop || crops[0]);
    setBookingMandi(mandi || mandis[0]);
    setBookingModalOpen(true);
  };

  const handleOpenReschedule = (booking) => {
    setBookingToReschedule(booking);
    setRescheduleModalOpen(true);
  };

  const handleOpenReceipt = (bookingId) => {
    setReceiptBookingId(bookingId);
    setReceiptModalOpen(true);
  };

  const handleSendTestSms = async (phone, message) => {
    try {
      const res = await fetch('/api/sms/send-test', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ phone, message })
      });
      const data = await res.json();
      if (data.success) {
        setSmsLogs(prev => [data.result, ...prev]);
        showToast('SMS dispatched successfully!', 'sms');
      }
    } catch (e) {
      console.error(e);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col selection:bg-farmer-500 selection:text-white">
      
      {/* Top Navigation */}
      <Navbar
        portal={portal}
        setPortal={setPortal}
        lang={lang}
        setLang={setLang}
        user={user}
        onLogout={() => setUser(null)}
        onOpenLogin={() => setAuthModalOpen(true)}
        smsLogs={smsLogs}
        unreadCount={unreadCount}
        onOpenNotifications={() => {
          setNotificationsOpen(true);
          setUnreadCount(0);
        }}
        audioEnabled={audioEnabled}
        setAudioEnabled={setAudioEnabled}
        wsConnected={wsConnected}
      />

      {/* Floating Real-time Toast Alert */}
      {toastAlert && (
        <div className="fixed bottom-5 right-5 z-50 max-w-md bg-slate-900 text-white p-4 rounded-2xl shadow-2xl border border-slate-700 flex items-center space-x-3 animate-bounce-short">
          <div className="p-2 rounded-xl bg-amber-500/20 text-amber-400">
            {toastAlert.type === 'call' ? <Megaphone className="w-5 h-5" /> : <MessageSquare className="w-5 h-5" />}
          </div>
          <div className="flex-1 text-xs leading-relaxed font-['Mukta'] text-sm">
            {toastAlert.message}
          </div>
          <button onClick={() => setToastAlert(null)} className="text-slate-400 hover:text-white">
            <X className="w-4 h-4" />
          </button>
        </div>
      )}

      {/* Main Container */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 pt-6">
        {portal === 'farmer' ? (
          <FarmerPortal
            farmer={user}
            onOpenLogin={() => setAuthModalOpen(true)}
            lang={lang}
            onOpenPriceTrend={handleOpenPriceTrend}
            onOpenBooking={handleOpenBooking}
            onOpenReschedule={handleOpenReschedule}
            onOpenReceipt={handleOpenReceipt}
            activeBooking={activeBooking}
            setActiveBooking={setActiveBooking}
            mandis={mandis}
            crops={crops}
            wsMessage={wsMessage}
          />
        ) : (
          <MandiOfficerPortal
            officer={user?.designation ? user : { name: 'Vinod Shinde', designation: 'Senior Procurement Officer', mandi_id: 1 }}
            mandis={mandis}
            lang={lang}
            onOpenReceipt={handleOpenReceipt}
            wsMessage={wsMessage}
            onAnnounceToken={(ann) => {
              if (audioEnabled) announceTokenSpeech(ann, lang);
            }}
          />
        )}
      </main>

      {/* Footer */}
      <footer className="border-t border-slate-200 bg-white py-6 text-center text-xs text-slate-500">
        <div className="max-w-7xl mx-auto px-4 flex flex-col sm:flex-row items-center justify-between gap-2">
          <p className="font-['Mukta'] text-slate-700 font-semibold">
            🌾 शेतकरी राजा — कृषी उत्पन्न बाजार समिती (APMC) डिजिटल स्लॉट व थेट रांग व्यवस्था
          </p>
          <p className="text-slate-400">
            Powered by Agmarknet & data.gov.in Live API • FCI Anna Darpan Workflow
          </p>
        </div>
      </footer>

      {/* Modals */}
      <FarmerAuthModal
        isOpen={authModalOpen}
        onClose={() => setAuthModalOpen(false)}
        lang={lang}
        onLoginSuccess={(farmer) => {
          setUser(farmer);
          showToast(`Welcome ${farmer.name}!`, 'info');
        }}
      />

      <NotificationDrawer
        isOpen={notificationsOpen}
        onClose={() => setNotificationsOpen(false)}
        smsLogs={smsLogs}
        onSendTestSms={handleSendTestSms}
      />

      <PriceTrendModal
        isOpen={priceTrendModalOpen}
        onClose={() => setPriceTrendModalOpen(false)}
        commodity={priceTrendCommodity}
        mandi={priceTrendMandi}
        lang={lang}
        onProceedToBook={(c, m) => {
          handleOpenBooking(c, m);
        }}
      />

      <SlotBookingModal
        isOpen={bookingModalOpen}
        onClose={() => setBookingModalOpen(false)}
        farmer={user}
        crop={bookingCrop}
        mandi={bookingMandi}
        lang={lang}
        onBookingCreated={(newBooking) => {
          setActiveBooking(newBooking);
          showToast(`Slot booked! Token: ${newBooking.token_no}`, 'sms');
        }}
      />

      <RescheduleModal
        isOpen={rescheduleModalOpen}
        onClose={() => setRescheduleModalOpen(false)}
        booking={bookingToReschedule}
        lang={lang}
        onRescheduled={(updated) => {
          setActiveBooking(updated);
          showToast(`Slot rescheduled for ${updated.booking_date}!`, 'update');
        }}
      />

      <DigitalReceiptModal
        isOpen={receiptModalOpen}
        onClose={() => setReceiptModalOpen(false)}
        bookingId={receiptBookingId}
        lang={lang}
      />

    </div>
  );
}
