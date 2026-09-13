import React, { useState } from 'react';
import { 
  CloudRain, 
  Sun, 
  Wind, 
  Truck, 
  AlertTriangle, 
  CheckCircle, 
  Phone, 
  MapPin, 
  Sparkles, 
  Clock,
  Gauge
} from 'lucide-react';

export const WeatherLogisticsPage: React.FC = () => {
  const [selectedMandi, setSelectedMandi] = useState('Karnal');
  const [bookedTruckId, setBookedTruckId] = useState<string | null>(null);

  const availableTransporters = [
    {
      id: 't_01',
      transporterName: 'Gurdeep Mini-Truck Transport',
      vehicleType: 'Mahindra Bolero Pickup (Max 2.5 MT)',
      ratePerKm: '₹22/km',
      rating: 4.9,
      phone: '+91 98765 12345',
      location: 'Taraori (8 km from Karnal Mandi)',
      eta: '25 mins'
    },
    {
      id: 't_02',
      transporterName: 'Kisan Ekta Trolley Aggregator',
      vehicleType: 'John Deere Tractor Trolley (5 MT)',
      ratePerKm: '₹35/km',
      rating: 4.8,
      phone: '+91 98123 67890',
      location: 'Karnal Sector 4',
      eta: '15 mins'
    },
    {
      id: 't_03',
      transporterName: 'Haryana Road Carrier Service',
      vehicleType: 'Tata 407 (4 MT)',
      ratePerKm: '₹30/km',
      rating: 4.7,
      phone: '+91 94160 55443',
      location: 'Gharaunda (14 km)',
      eta: '40 mins'
    }
  ];

  return (
    <div className="space-y-6 max-w-6xl mx-auto pb-12">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="px-2.5 py-0.5 bg-emerald-100 text-[#0F623D] text-[10px] font-extrabold rounded-full flex items-center gap-1 uppercase tracking-wider">
              <Sparkles className="w-3 h-3" /> SIH Logistics & Climate Features #7, #8 & #11
            </span>
          </div>
          <h1 className="text-xl font-bold text-gray-800 tracking-tight flex items-center gap-2">
            Weather Advisory, Congestion Radar & Local Transport
          </h1>
          <p className="text-xs text-gray-500">
            Real-time IMD weather alerts, live mandi congestion tracking, and Uber-like local transport aggregation for vehicle-less farmers
          </p>
        </div>

        <select
          value={selectedMandi}
          onChange={e => setSelectedMandi(e.target.value)}
          className="fci-select font-bold text-emerald-900"
        >
          <option value="Karnal">Karnal Mandi Yard</option>
          <option value="Kurukshetra">Kurukshetra Yard</option>
          <option value="Ambala">Ambala Cantt Yard</option>
        </select>
      </div>

      {/* 1. Live Weather Alert Banner */}
      <div className="bg-amber-50 border-l-4 border-amber-500 p-4 rounded-r-lg shadow-sm flex items-start gap-4 text-xs text-amber-900">
        <AlertTriangle className="w-6 h-6 text-amber-600 flex-shrink-0 mt-0.5" />
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <span className="font-extrabold text-sm uppercase text-amber-950">
              IMD Agromet Advisory: Yellow Alert for {selectedMandi} District
            </span>
            <span className="px-2 py-0.5 bg-amber-200 text-amber-900 font-bold rounded text-[10px]">
              Active 48-Hour Window
            </span>
          </div>
          <p className="leading-relaxed">
            Scattered light-to-moderate thunderstorm activity is forecasted for Thursday afternoon. 
            Farmers with un-threshed or open-air produce are advised to use tarpaulin covers. 
            <strong> Mandi procurement yards are instructed to expedite inward weighing for high-moisture loads prior to rain onset.</strong>
          </p>
          <div className="flex gap-6 text-[11px] font-semibold text-amber-800 pt-1">
            <span>🌡️ Temp: 28°C</span>
            <span>💧 Humidity: 64%</span>
            <span>🌧️ Precip Probability: 38% (Thu 2 PM)</span>
            <span>💨 Wind: 14 km/h NE</span>
          </div>
        </div>
      </div>

      {/* 2. Live Yard Congestion Radar */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white p-5 rounded-lg border border-gray-200 shadow-sm flex items-center justify-between">
          <div>
            <span className="text-[10px] uppercase font-bold text-gray-400">Current Mandi Yard Queue</span>
            <p className="text-2xl font-black text-gray-900 mt-1">4 Tractors</p>
            <p className="text-xs text-emerald-700 font-semibold mt-1">Normal flow / No traffic jams</p>
          </div>
          <div className="w-12 h-12 rounded-full bg-emerald-50 text-emerald-700 flex items-center justify-center">
            <Gauge className="w-6 h-6" />
          </div>
        </div>

        <div className="bg-white p-5 rounded-lg border border-gray-200 shadow-sm flex items-center justify-between">
          <div>
            <span className="text-[10px] uppercase font-bold text-gray-400">Avg Weighbridge Wait Time</span>
            <p className="text-2xl font-black text-emerald-800 mt-1">14 Mins</p>
            <p className="text-xs text-gray-500 mt-1">Scale #1, #2, #3 Operational</p>
          </div>
          <div className="w-12 h-12 rounded-full bg-emerald-50 text-emerald-700 flex items-center justify-center">
            <Clock className="w-6 h-6" />
          </div>
        </div>

        <div className="bg-white p-5 rounded-lg border border-gray-200 shadow-sm flex items-center justify-between">
          <div>
            <span className="text-[10px] uppercase font-bold text-gray-400">AI Recommended Arrival Slot</span>
            <p className="text-lg font-black text-indigo-700 mt-1">Tomorrow 10:30 AM</p>
            <p className="text-xs text-indigo-600 font-semibold mt-1">0 Wait time estimated</p>
          </div>
          <div className="w-12 h-12 rounded-full bg-indigo-50 text-indigo-700 flex items-center justify-center">
            <Sparkles className="w-6 h-6" />
          </div>
        </div>
      </div>

      {/* 3. Transport Booking for Small & Marginal Farmers */}
      <div className="bg-white p-6 rounded-lg border border-gray-200 shadow-sm space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b pb-3">
          <div>
            <h3 className="font-bold text-gray-800 text-sm flex items-center gap-2">
              <Truck className="w-4 h-4 text-[#0F623D]" />
              Verified Local Transporter Aggregator (On-Demand Mandi Dispatch)
            </h3>
            <p className="text-xs text-gray-500">Fair-rate haulage for marginal farmers with no tractors or vehicles</p>
          </div>
          <span className="text-xs font-semibold text-emerald-800 bg-emerald-50 px-3 py-1 rounded-full border border-emerald-200">
            Govt Subsidized Rate Cap
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {availableTransporters.map(t => (
            <div 
              key={t.id} 
              className={`p-4 rounded-lg border transition-all ${
                bookedTruckId === t.id
                  ? 'border-emerald-600 bg-emerald-50/70 shadow-sm'
                  : 'border-gray-200 hover:border-gray-300 bg-gray-50/50'
              }`}
            >
              <div className="flex justify-between items-start mb-2">
                <h4 className="font-bold text-gray-900 text-xs">{t.transporterName}</h4>
                <span className="px-1.5 py-0.5 bg-amber-100 text-amber-900 rounded text-[10px] font-bold">
                  ★ {t.rating}
                </span>
              </div>

              <p className="text-[11px] text-gray-600 font-medium">{t.vehicleType}</p>
              
              <div className="mt-3 text-xs space-y-1 text-gray-500 border-t pt-2">
                <div className="flex justify-between">
                  <span>Standard Rate:</span>
                  <span className="font-bold text-gray-900">{t.ratePerKm}</span>
                </div>
                <div className="flex justify-between">
                  <span>Location / ETA:</span>
                  <span className="font-semibold text-emerald-800">{t.eta}</span>
                </div>
                <div className="flex justify-between">
                  <span>Driver Contact:</span>
                  <span className="font-mono text-gray-700">{t.phone}</span>
                </div>
              </div>

              <button
                onClick={() => setBookedTruckId(t.id)}
                className={`w-full mt-4 py-2 rounded text-xs font-bold transition-all flex items-center justify-center gap-1.5 ${
                  bookedTruckId === t.id
                    ? 'bg-emerald-700 text-white'
                    : 'bg-[#0F623D] hover:bg-[#0A4A2D] text-white'
                }`}
              >
                {bookedTruckId === t.id ? (
                  <>
                    <CheckCircle className="w-3.5 h-3.5" /> Transporter Booked!
                  </>
                ) : (
                  <>
                    <Phone className="w-3.5 h-3.5" /> Book Vehicle Haulage
                  </>
                )}
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
