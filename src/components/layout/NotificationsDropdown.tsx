import React, { useState } from 'react';
import { 
  Bell, 
  Check, 
  CheckCheck, 
  Trash2, 
  Sparkles, 
  AlertTriangle, 
  CloudRain, 
  CreditCard, 
  Truck, 
  CheckCircle2, 
  Scale, 
  FileText, 
  Building2, 
  ExternalLink,
  Filter,
  X
} from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';

export interface NotificationItem {
  id: string;
  title: string;
  message: string;
  time: string;
  category: 'procurement' | 'quality' | 'weather' | 'payment' | 'depot';
  read: boolean;
  route?: string;
  priority?: 'high' | 'normal';
}

const INITIAL_NOTIFICATIONS: NotificationItem[] = [
  {
    id: 'n1',
    title: '🌾 15 Trucks Scheduled for Weighment',
    message: '15 farmer grain vehicles queued at Karnal Mandi Electronic Weighbridge for gross weight capture.',
    time: '5m ago',
    category: 'procurement',
    read: false,
    route: '/mandiProcurement/updateWeighment',
    priority: 'high'
  },
  {
    id: 'n2',
    title: '🔬 Token #7 Quality FAQ Verified (Grade A)',
    message: 'AI Roboflow & Mandi Lab verified Golden Wheat: 9.4% Moisture, 96 Luster Sheen. FAQ Compliant.',
    time: '12m ago',
    category: 'quality',
    read: false,
    route: '/mandiProcurement/qualityCheck',
    priority: 'normal'
  },
  {
    id: 'n3',
    title: '🌦️ Agromet Rain Warning in Karnal District',
    message: 'ECMWF weather radar predicts light rainfall in next 18 hours. Protect open mandi grain yards.',
    time: '25m ago',
    category: 'weather',
    read: false,
    route: '/innovation/weatherLogistics',
    priority: 'high'
  },
  {
    id: 'n4',
    title: '💰 DBT Payment Settled ₹1,13,750',
    message: 'PFMS Direct Benefit Transfer credited to Farmer Gurmeet Singh for 50 Qtls Wheat MSP procurement.',
    time: '42m ago',
    category: 'payment',
    read: false,
    route: '/mandiProcurement/paymentDetails',
    priority: 'normal'
  },
  {
    id: 'n5',
    title: '🚛 Truck KA0534235 Arrived at FSD Depot',
    message: 'Dispatch Truck Chit #2 delivered 10 bags (5 Qtls) at Karnal Depot Gate 1. Inward token created.',
    time: '1h ago',
    category: 'depot',
    read: false,
    route: '/mandiProcurement/inWeight',
    priority: 'normal'
  },
  {
    id: 'n6',
    title: '⚖️ Daily Weighbridge Calibration Approved',
    message: 'Weighbridge Inspector verified automated tare and zero scale calibration test.',
    time: '2h ago',
    category: 'procurement',
    read: false,
    route: '/mandiProcurement/updateWeighment',
    priority: 'normal'
  },
  {
    id: 'n7',
    title: '📈 Live Mandi Spot Price Surge Detected',
    message: 'Spot market prices for Wheat surged +₹45/Qtl in North India APMC mandis.',
    time: '3h ago',
    category: 'procurement',
    read: false,
    route: '/liveMandiPrices',
    priority: 'normal'
  },
  {
    id: 'n8',
    title: '📋 Daily Statement of Receipt (DSR) Ready',
    message: 'Batch #284 Depot Daily Statement of Receipt prepared for Depot Manager digital sign-off.',
    time: '4h ago',
    category: 'depot',
    read: false,
    route: '/reports/depotDSRReport',
    priority: 'normal'
  },
  {
    id: 'n9',
    title: '🗣️ 8 New Voice Booking Appointments',
    message: 'AI Multilingual Voice Assistant recorded 8 farmer token bookings across Marathi and Hindi dialects.',
    time: '5h ago',
    category: 'procurement',
    read: false,
    route: '/mandiProcurement/tokenList',
    priority: 'normal'
  },
  {
    id: 'n10',
    title: '🏛️ FCI Statutory Procurement Guidelines 2024-25',
    message: 'Central Government released updated MSP purchase norms and URS specification relaxations.',
    time: '6h ago',
    category: 'procurement',
    read: false,
    route: '/innovation/govtAnalytics',
    priority: 'normal'
  }
];

// Add simulated historical notifications to match the total badge count of 47
for (let i = 11; i <= 47; i++) {
  const cats: NotificationItem['category'][] = ['procurement', 'quality', 'weather', 'payment', 'depot'];
  const cat = cats[i % cats.length];
  INITIAL_NOTIFICATIONS.push({
    id: `n${i}`,
    title: `Notification #${i}: Mandi Procurement Alert`,
    message: `Routine procurement status record #${i} logged in APMC system.`,
    time: `${i}h ago`,
    category: cat,
    read: false,
    route: '/mandiProcurement/tokenList',
    priority: 'normal'
  });
}

interface NotificationsDropdownProps {
  isOpen: boolean;
  onClose: () => void;
  onNavigate: (route: string) => void;
  unreadCount: number;
  setUnreadCount: (count: number) => void;
}

export const NotificationsDropdown: React.FC<NotificationsDropdownProps> = ({
  isOpen,
  onClose,
  onNavigate,
  unreadCount,
  setUnreadCount
}) => {
  const { t } = useLanguage();
  const [notifications, setNotifications] = useState<NotificationItem[]>(INITIAL_NOTIFICATIONS);
  const [activeFilter, setActiveFilter] = useState<'all' | 'procurement' | 'quality' | 'weather' | 'payment'>('all');

  if (!isOpen) return null;

  const handleMarkAllRead = () => {
    setNotifications(prev => prev.map(n => ({ ...n, read: true })));
    setUnreadCount(0);
  };

  const handleNotificationClick = (item: NotificationItem) => {
    // Mark as read
    setNotifications(prev => prev.map(n => n.id === item.id ? { ...n, read: true } : n));
    if (!item.read && unreadCount > 0) {
      setUnreadCount(Math.max(0, unreadCount - 1));
    }
    onClose();
    if (item.route) {
      onNavigate(item.route);
    }
  };

  const filteredNotifications = notifications.filter(n => {
    if (activeFilter === 'all') return true;
    return n.category === activeFilter;
  });

  const getCategoryIcon = (category: NotificationItem['category']) => {
    switch (category) {
      case 'quality':
        return <CheckCircle2 className="w-4 h-4 text-emerald-600" />;
      case 'weather':
        return <CloudRain className="w-4 h-4 text-sky-600" />;
      case 'payment':
        return <CreditCard className="w-4 h-4 text-amber-600" />;
      case 'depot':
        return <Truck className="w-4 h-4 text-indigo-600" />;
      default:
        return <Scale className="w-4 h-4 text-[#0F623D]" />;
    }
  };

  return (
    <div className="absolute right-0 mt-2 w-80 sm:w-96 bg-white rounded-xl shadow-2xl border border-gray-200 text-gray-800 z-50 overflow-hidden text-xs animate-in fade-in duration-150">
      {/* Header */}
      <div className="bg-[#0F623D] text-white p-3.5 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Bell className="w-4 h-4 text-amber-300" />
          <h3 className="font-bold text-sm tracking-wide">{t('notifications', 'Procurement Notifications')}</h3>
          {unreadCount > 0 && (
            <span className="bg-red-500 text-white text-[10px] font-extrabold px-1.5 py-0.2 rounded-full shadow">
              {unreadCount} {t('new', 'New')}
            </span>
          )}
        </div>
        <div className="flex items-center gap-2">
          {unreadCount > 0 && (
            <button
              onClick={handleMarkAllRead}
              className="text-[11px] text-emerald-100 hover:text-white flex items-center gap-1 font-semibold underline underline-offset-2"
              title="Mark all notifications as read"
            >
              <CheckCheck className="w-3.5 h-3.5" />
              <span>{t('markAllRead', 'Mark all read')}</span>
            </button>
          )}
          <button
            onClick={onClose}
            className="p-1 hover:bg-white/10 rounded-full text-white transition-colors ml-1"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Category Tabs */}
      <div className="flex items-center gap-1 p-2 bg-gray-50 border-b border-gray-200 overflow-x-auto text-[11px]">
        <button
          onClick={() => setActiveFilter('all')}
          className={`px-2.5 py-1 rounded-md font-semibold transition-colors flex-shrink-0 ${
            activeFilter === 'all' 
              ? 'bg-[#0F623D] text-white' 
              : 'text-gray-600 hover:bg-gray-200'
          }`}
        >
          {t('all', 'All')} ({notifications.length})
        </button>
        <button
          onClick={() => setActiveFilter('procurement')}
          className={`px-2.5 py-1 rounded-md font-semibold transition-colors flex-shrink-0 ${
            activeFilter === 'procurement' 
              ? 'bg-[#0F623D] text-white' 
              : 'text-gray-600 hover:bg-gray-200'
          }`}
        >
          {t('mandiProcurement', 'Mandi')}
        </button>
        <button
          onClick={() => setActiveFilter('quality')}
          className={`px-2.5 py-1 rounded-md font-semibold transition-colors flex-shrink-0 ${
            activeFilter === 'quality' 
              ? 'bg-[#0F623D] text-white' 
              : 'text-gray-600 hover:bg-gray-200'
          }`}
        >
          {t('qualityCheck', 'Quality')}
        </button>
        <button
          onClick={() => setActiveFilter('weather')}
          className={`px-2.5 py-1 rounded-md font-semibold transition-colors flex-shrink-0 ${
            activeFilter === 'weather' 
              ? 'bg-[#0F623D] text-white' 
              : 'text-gray-600 hover:bg-gray-200'
          }`}
        >
          {t('weather', 'Weather')}
        </button>
        <button
          onClick={() => setActiveFilter('payment')}
          className={`px-2.5 py-1 rounded-md font-semibold transition-colors flex-shrink-0 ${
            activeFilter === 'payment' 
              ? 'bg-[#0F623D] text-white' 
              : 'text-gray-600 hover:bg-gray-200'
          }`}
        >
          {t('payment', 'DBT / Pay')}
        </button>
      </div>

      {/* Notifications List */}
      <div className="max-h-80 overflow-y-auto divide-y divide-gray-100">
        {filteredNotifications.length === 0 ? (
          <div className="p-8 text-center text-gray-400">
            <Bell className="w-8 h-8 mx-auto mb-2 text-gray-300" />
            <p className="text-xs">{t('noNotifications', 'No notifications in this category.')}</p>
          </div>
        ) : (
          filteredNotifications.map(item => (
            <div
              key={item.id}
              onClick={() => handleNotificationClick(item)}
              className={`p-3 hover:bg-emerald-50/70 transition-colors cursor-pointer flex items-start gap-2.5 ${
                !item.read ? 'bg-amber-50/40' : 'bg-white'
              }`}
            >
              <div className="mt-0.5 p-1.5 rounded-lg bg-gray-100 flex-shrink-0">
                {getCategoryIcon(item.category)}
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between gap-1">
                  <h4 className={`text-xs truncate ${!item.read ? 'font-bold text-gray-950' : 'font-semibold text-gray-700'}`}>
                    {item.title}
                  </h4>
                  <span className="text-[10px] text-gray-400 font-mono flex-shrink-0">{item.time}</span>
                </div>
                <p className="text-[11px] text-gray-600 line-clamp-2 mt-0.5 leading-snug">
                  {item.message}
                </p>
                {item.route && (
                  <div className="mt-1.5 flex items-center gap-1 text-[10px] text-[#0F623D] font-bold">
                    <span>{t('viewDetails', 'View Workflow')}</span>
                    <ExternalLink className="w-2.5 h-2.5" />
                  </div>
                )}
              </div>
              {!item.read && (
                <span className="w-2 h-2 rounded-full bg-red-500 mt-1.5 flex-shrink-0" />
              )}
            </div>
          ))
        )}
      </div>

      {/* Footer */}
      <div className="p-2.5 bg-gray-50 border-t border-gray-200 flex items-center justify-between text-[11px] text-gray-500">
        <span>FCI National Mandi Alert Service</span>
        <button
          onClick={() => {
            onClose();
            onNavigate('/mandiProcurement/tokenList');
          }}
          className="text-[#0F623D] font-bold hover:underline"
        >
          {t('viewAllRecords', 'View All Mandi Records')} →
        </button>
      </div>
    </div>
  );
};
