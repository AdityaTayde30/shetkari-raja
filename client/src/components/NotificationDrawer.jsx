import React, { useState } from 'react';
import { X, MessageSquare, Bell, CheckCircle2, Clock, Send, ShieldAlert } from 'lucide-react';

export default function NotificationDrawer({ isOpen, onClose, smsLogs, onSendTestSms }) {
  const [testPhone, setTestPhone] = useState('9876543210');
  const [testMsg, setTestMsg] = useState('आपला टोकन क्रमांक 45 वजन काट्यासाठी तयार आहे.');
  const [sending, setSending] = useState(false);

  if (!isOpen) return null;

  const handleSend = async (e) => {
    e.preventDefault();
    setSending(true);
    await onSendTestSms(testPhone, testMsg);
    setSending(false);
  };

  return (
    <div className="fixed inset-0 z-50 flex justify-end bg-slate-900/40 backdrop-blur-xs">
      <div className="w-full max-w-md bg-white h-full shadow-2xl flex flex-col border-l border-slate-200">
        
        {/* Header */}
        <div className="p-4 border-b border-slate-200 flex items-center justify-between bg-slate-50">
          <div className="flex items-center space-x-2">
            <div className="p-2 bg-farmer-100 text-farmer-700 rounded-lg">
              <MessageSquare className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-bold text-slate-900 text-sm">SMS & Live Notifications</h3>
              <p className="text-[11px] text-slate-500">Real-time alerts via Fast2SMS / Twilio Engine</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-lg text-slate-400 hover:text-slate-700 hover:bg-slate-200/50"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Message Feed */}
        <div className="flex-1 overflow-y-auto p-4 space-y-3">
          {smsLogs && smsLogs.length > 0 ? (
            smsLogs.map((log, idx) => (
              <div
                key={log.id || idx}
                className="p-3.5 rounded-xl border border-slate-200 bg-white hover:border-farmer-300 shadow-xs transition-all space-y-1.5"
              >
                <div className="flex items-center justify-between text-[11px]">
                  <span className="font-semibold text-farmer-700 bg-farmer-50 px-2 py-0.5 rounded-md border border-farmer-200">
                    {log.type || 'NOTIFICATION'}
                  </span>
                  <span className="text-slate-400 flex items-center space-x-1">
                    <Clock className="w-3 h-3" />
                    <span>{new Date(log.created_at || Date.now()).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</span>
                  </span>
                </div>
                <p className="text-xs font-medium text-slate-800 leading-relaxed font-['Mukta'] text-base">
                  {log.message}
                </p>
                <div className="flex items-center justify-between pt-1 text-[11px] text-slate-400 border-t border-slate-50">
                  <span>To: +91 {log.phone}</span>
                  <span className="text-emerald-600 font-semibold flex items-center space-x-1">
                    <CheckCircle2 className="w-3 h-3" />
                    <span>{log.status || 'Delivered'}</span>
                  </span>
                </div>
              </div>
            ))
          ) : (
            <div className="text-center py-12 text-slate-400">
              <Bell className="w-8 h-8 mx-auto mb-2 opacity-40" />
              <p className="text-xs">No SMS alerts received yet.</p>
              <p className="text-[11px] text-slate-400">Actions like booking a slot or calling next will trigger SMS.</p>
            </div>
          )}
        </div>

        {/* Quick Simulator Bar */}
        <div className="p-4 bg-slate-50 border-t border-slate-200 space-y-2">
          <p className="text-xs font-bold text-slate-700">Send Test SMS Alert</p>
          <form onSubmit={handleSend} className="space-y-2">
            <input
              type="text"
              value={testPhone}
              onChange={(e) => setTestPhone(e.target.value)}
              placeholder="Mobile Number"
              className="w-full text-xs px-3 py-1.5 rounded-lg border border-slate-300 focus:outline-hidden focus:ring-1 focus:ring-farmer-500"
            />
            <div className="flex space-x-2">
              <input
                type="text"
                value={testMsg}
                onChange={(e) => setTestMsg(e.target.value)}
                placeholder="Message text"
                className="flex-1 text-xs px-3 py-1.5 rounded-lg border border-slate-300 focus:outline-hidden focus:ring-1 focus:ring-farmer-500 font-['Mukta']"
              />
              <button
                type="submit"
                disabled={sending}
                className="px-3 py-1.5 bg-farmer-600 hover:bg-farmer-700 text-white rounded-lg text-xs font-semibold flex items-center space-x-1 shadow-sm"
              >
                <Send className="w-3.5 h-3.5" />
                <span>Send</span>
              </button>
            </div>
          </form>
        </div>

      </div>
    </div>
  );
}
