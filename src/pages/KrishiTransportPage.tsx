import React, { useState, useMemo } from 'react';
import { 
  Truck, 
  MapPin, 
  Phone, 
  ShieldCheck, 
  Calendar, 
  Scale, 
  Fuel, 
  Users, 
  Search, 
  Filter, 
  Clock, 
  ArrowRight, 
  Download, 
  Printer, 
  QrCode, 
  AlertCircle, 
  CheckCircle2, 
  DollarSign, 
  Layers, 
  Building2, 
  Sparkles, 
  ChevronRight, 
  Share2, 
  PhoneCall, 
  Navigation, 
  Store, 
  ArrowDownUp, 
  Gauge, 
  Radio, 
  Eye, 
  Check, 
  X,
  FileText
} from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { useProcurement } from '../context/ProcurementContext';
import { INDIAN_STATES, MANDI_HUBS } from '../data/allIndiaData';

interface VehicleOption {
  id: string;
  name: string;
  nameMr: string;
  nameHi: string;
  type: 'tractor' | 'mini' | 'pickup' | 'eicher' | 'heavy' | 'reefer';
  capacityTon: number;
  capacityQtls: number;
  baseRatePerKm: number;
  minCharge: number;
  suitability: string;
  icon: string;
  popularFor: string;
}

interface ActiveVehicleListing {
  id: string;
  vehicleNo: string;
  vehicleType: string;
  capacityTon: number;
  driverName: string;
  driverPhone: string;
  stateCode: string;
  district: string;
  mandiName: string;
  currentLocation: string;
  distanceKm: number;
  ratePerKm: number;
  status: 'available' | 'in_transit' | 'pooling_open';
  rating: number;
  tripsCompleted: number;
  availableFrom: string;
  hasGps: boolean;
  poolAvailableQtls?: number;
  poolDestination?: string;
  isVerified: boolean;
}

interface BookingDetails {
  bookingId: string;
  pickupLocation: string;
  pickupType: 'farm_gate' | 'mandi' | 'godown' | 'city';
  dropLocation: string;
  cropName: string;
  quantityQtls: number;
  vehicleType: string;
  estimatedKm: number;
  estimatedFare: number;
  driverName: string;
  driverPhone: string;
  vehicleNo: string;
  pickupDate: string;
  bookingTime: string;
  isPooled: boolean;
  poolSavings?: number;
}

const VEHICLE_CATALOG: VehicleOption[] = [
  {
    id: 'v_tractor',
    name: 'Tractor Trolley',
    nameMr: 'ट्रॅक्टर ट्रॉली (स्थानिक शेतशिवार)',
    nameHi: 'ट्रैक्टर ट्रॉली (स्थानीय खेत-खलिहान)',
    type: 'tractor',
    capacityTon: 4.5,
    capacityQtls: 45,
    baseRatePerKm: 22,
    minCharge: 800,
    suitability: 'स्थानिक शेतशिवार ते जवळची बाजार समिती (< 35 किमी)',
    icon: '🚜',
    popularFor: 'सोयाबीन, कापूस, धान्य पोती, कच्च्या रस्त्यांवर सर्वोत्तम'
  },
  {
    id: 'v_ace',
    name: 'Tata Ace / Chhota Hathi',
    nameMr: 'छोटा हत्ती (टाटा एस / पिकअप)',
    nameHi: 'छोटा हाथी (टाटा ऐस)',
    type: 'mini',
    capacityTon: 2.0,
    capacityQtls: 20,
    baseRatePerKm: 24,
    minCharge: 600,
    suitability: 'जलद वाहतूक, लहान शेतकरी, शहरांतर्गत वहन (< 60 किमी)',
    icon: '🛻',
    popularFor: 'भाजीपाला, कांदा, डाळी, जलद मंडी पोहोच'
  },
  {
    id: 'v_bolero',
    name: 'Mahindra Bolero Maxi Truck',
    nameMr: 'बोलेरो मॅक्सी ट्रक / पिकअप',
    nameHi: 'बोलेरो मैक्सी ट्रक / पिकअप',
    type: 'pickup',
    capacityTon: 3.5,
    capacityQtls: 35,
    baseRatePerKm: 28,
    minCharge: 1000,
    suitability: 'मध्यम शेतकरी, गाव ते जिल्हा मंडी (३० ते १०० किमी)',
    icon: '🚚',
    popularFor: 'सोयाबीन, मका, गहू, कापूस गाठी'
  },
  {
    id: 'v_eicher',
    name: 'Eicher 6-Wheeler Medium Truck',
    nameMr: 'आयशर ६-चाकी ट्रक (मध्यम भार)',
    nameHi: 'आयशर ६-टायर मध्यम ट्रक',
    type: 'eicher',
    capacityTon: 9.0,
    capacityQtls: 90,
    baseRatePerKm: 36,
    minCharge: 2200,
    suitability: 'शेतकरी गट वाहतूक (Load Pooling) किंवा डेपो वहन',
    icon: '🚛',
    popularFor: 'गट वाहतूक, एफसीआय उप-डेपो, आंतर-जिल्हा वहन'
  },
  {
    id: 'v_heavy',
    name: '10/12/14-Tyre Heavy Multi-Axle Truck',
    nameMr: '१०/१२/१४ चाकी महाकाय मालट्रक',
    nameHi: '१०/१२/१४ टायर भारी मालवाहक ट्रक',
    type: 'heavy',
    capacityTon: 25.0,
    capacityQtls: 250,
    baseRatePerKm: 52,
    minCharge: 5500,
    suitability: 'व्यापारी मोठ्या ऑर्डर्स, एफसीआय केंद्रीय डेपो, आंतरराज्यीय मालवाहतूक',
    icon: '🚛',
    popularFor: 'व्यापारी घाऊक माल, रॅक पॉईंट, केंद्रीय गोदामात थेट वहन'
  },
  {
    id: 'v_reefer',
    name: 'Cold-Chain Reefer Truck',
    nameMr: 'वातानुकूलित शीतगृह व्हॅन (शीत-साखळी)',
    nameHi: 'वातानुकूलित कोल्ड-चेन वैन',
    type: 'reefer',
    capacityTon: 7.0,
    capacityQtls: 70,
    baseRatePerKm: 42,
    minCharge: 3000,
    suitability: 'तापमान नियंत्रित वाहतूक, नाशवंत फळे, बियाणे, कांदा',
    icon: '❄️',
    popularFor: 'कांदा बियाणे, टोमॅटो, द्राक्षे, डाळिंब, फलोत्पादन'
  }
];

const INITIAL_FLEET: ActiveVehicleListing[] = [
  // Maharashtra
  {
    id: 'trk_01',
    vehicleNo: 'MH-15-EG-8421',
    vehicleType: 'Mahindra Bolero Maxi Truck',
    capacityTon: 3.5,
    driverName: 'ज्ञानेश्वर सखाराम बोराडे',
    driverPhone: '+91 98231 45098',
    stateCode: 'MH',
    district: 'Nashik',
    mandiName: 'Lasalgaon Mandi (Asia Largest Onion & Grain)',
    currentLocation: 'विंचूर फाटा, लासलगाव शिवारात',
    distanceKm: 2.8,
    ratePerKm: 27,
    status: 'available',
    rating: 4.9,
    tripsCompleted: 342,
    availableFrom: 'तातडीने उपलब्ध (Instant)',
    hasGps: true,
    isVerified: true
  },
  {
    id: 'trk_02',
    vehicleNo: 'MH-15-DK-1190',
    vehicleType: 'Eicher 6-Wheeler Medium Truck',
    capacityTon: 9.0,
    driverName: 'बाळू पांडुरंग पवार',
    driverPhone: '+91 94222 78312',
    stateCode: 'MH',
    district: 'Nashik',
    mandiName: 'Lasalgaon Mandi (Asia Largest Onion & Grain)',
    currentLocation: 'निफाड रोड, ३ किमी अंतरावर',
    distanceKm: 3.5,
    ratePerKm: 35,
    status: 'pooling_open',
    poolAvailableQtls: 40,
    poolDestination: 'लासलगाव मुख्य बाजार समिती यार्ड',
    rating: 4.8,
    tripsCompleted: 512,
    availableFrom: 'आज दुपारी २:०० वा.',
    hasGps: true,
    isVerified: true
  },
  {
    id: 'trk_03',
    vehicleNo: 'MH-12-RN-6534',
    vehicleType: 'Tractor Trolley',
    capacityTon: 4.5,
    driverName: 'विठ्ठल तुकाराम जगताप',
    driverPhone: '+91 98901 23412',
    stateCode: 'MH',
    district: 'Pune',
    mandiName: 'Baramati APMC Mandi',
    currentLocation: 'माळेगाव साखर कारखाना परिसर',
    distanceKm: 4.1,
    ratePerKm: 22,
    status: 'available',
    rating: 4.7,
    tripsCompleted: 189,
    availableFrom: 'तातडीने उपलब्ध (Instant)',
    hasGps: false,
    isVerified: true
  },
  {
    id: 'trk_04',
    vehicleNo: 'MH-24-AG-7712',
    vehicleType: '10/12/14-Tyre Heavy Multi-Axle Truck',
    capacityTon: 25.0,
    driverName: 'शेख रशीद अहमद',
    driverPhone: '+91 97633 44551',
    stateCode: 'MH',
    district: 'Latur',
    mandiName: 'Latur Grain APMC Mandi',
    currentLocation: 'एमआयडीसी लातूर रोड',
    distanceKm: 6.2,
    ratePerKm: 50,
    status: 'available',
    rating: 4.9,
    tripsCompleted: 780,
    availableFrom: 'आज संध्याकाळी ६:०० वा.',
    hasGps: true,
    isVerified: true
  },
  {
    id: 'trk_05',
    vehicleNo: 'MH-31-CB-9023',
    vehicleType: 'Tata Ace / Chhota Hathi',
    capacityTon: 2.0,
    driverName: 'सुरेश नारायण मेश्राम',
    driverPhone: '+91 94034 56123',
    stateCode: 'MH',
    district: 'Nagpur',
    mandiName: 'Nagpur Cotton & Grain Yard',
    currentLocation: 'कळमना मार्केट गेट नं. २',
    distanceKm: 1.5,
    ratePerKm: 24,
    status: 'available',
    rating: 4.6,
    tripsCompleted: 260,
    availableFrom: 'तातडीने उपलब्ध (Instant)',
    hasGps: true,
    isVerified: true
  },
  // Punjab
  {
    id: 'trk_06',
    vehicleNo: 'PB-10-CZ-4512',
    vehicleType: '10/12/14-Tyre Heavy Multi-Axle Truck',
    capacityTon: 28.0,
    driverName: 'ਸਰਦਾਰ ਹਰਪ੍ਰੀਤ ਸਿੰਘ (Harpreet Singh)',
    driverPhone: '+91 98140 33214',
    stateCode: 'PB',
    district: 'Ludhiana',
    mandiName: 'Khanna Mandi (Asia Largest Grain Mandi)',
    currentLocation: 'ਜੀ.ਟੀ. ਰੋਡ ਖੰਨਾ ਬਾਈਪਾਸ (GT Road Bypass)',
    distanceKm: 3.0,
    ratePerKm: 52,
    status: 'available',
    rating: 5.0,
    tripsCompleted: 920,
    availableFrom: 'Ready for FCI Depot Dispatch',
    hasGps: true,
    isVerified: true
  },
  {
    id: 'trk_07',
    vehicleNo: 'PB-10-BX-8821',
    vehicleType: 'Tractor Trolley',
    capacityTon: 5.0,
    driverName: 'ਗੁਰਮੀਤ ਸਿੰਘ ਧਾਲੀਵਾਲ (Gurmeet Dhaliwal)',
    driverPhone: '+91 98721 90812',
    stateCode: 'PB',
    district: 'Ludhiana',
    mandiName: 'Khanna Mandi (Asia Largest Grain Mandi)',
    currentLocation: 'ਪਿੰਡ ਰਤਨਹੇੜੀ (Rattanheri Village)',
    distanceKm: 5.2,
    ratePerKm: 20,
    status: 'pooling_open',
    poolAvailableQtls: 25,
    poolDestination: 'ਖੰਨਾ ਦਾਣਾ ਮੰਡੀ (Khanna Grain Yard)',
    rating: 4.8,
    tripsCompleted: 310,
    availableFrom: 'ਅੱਜ ਸਵੇਰੇ 10 ਵਜੇ',
    hasGps: false,
    isVerified: true
  },
  // Haryana
  {
    id: 'trk_08',
    vehicleNo: 'HR-05-AL-3310',
    vehicleType: 'Mahindra Bolero Maxi Truck',
    capacityTon: 3.5,
    driverName: 'कुलदीप सिंह जांगड़ा',
    driverPhone: '+91 98960 77412',
    stateCode: 'HR',
    district: 'Karnal',
    mandiName: 'Karnal APMC Grain Mandi',
    currentLocation: 'कुंजपुरा रोड, करनाल',
    distanceKm: 2.1,
    ratePerKm: 26,
    status: 'available',
    rating: 4.9,
    tripsCompleted: 440,
    availableFrom: 'तुरंत उपलब्ध',
    hasGps: true,
    isVerified: true
  },
  // Madhya Pradesh
  {
    id: 'trk_09',
    vehicleNo: 'MP-09-GE-5678',
    vehicleType: 'Eicher 6-Wheeler Medium Truck',
    capacityTon: 10.0,
    driverName: 'कैलाश चंद्र पाटीदार',
    driverPhone: '+91 98270 65123',
    stateCode: 'MP',
    district: 'Indore',
    mandiName: 'Indore Laxmibai Nagar Mandi',
    currentLocation: 'सांवेर रोड इंडस्ट्रियल एरिया',
    distanceKm: 4.5,
    ratePerKm: 34,
    status: 'available',
    rating: 4.8,
    tripsCompleted: 580,
    availableFrom: 'उपलब्ध',
    hasGps: true,
    isVerified: true
  },
  // Gujarat
  {
    id: 'trk_10',
    vehicleNo: 'GJ-02-AK-9988',
    vehicleType: 'Cold-Chain Reefer Truck',
    capacityTon: 7.0,
    driverName: 'પરેશભાઈ રબારી (Pareshbhai)',
    driverPhone: '+91 98251 12345',
    stateCode: 'GJ',
    district: 'Mehsana',
    mandiName: 'Unjha Mandi (Asia Largest Spices Hub)',
    currentLocation: 'ઊંઝા જીરા માર્કેટ యાર્ડ પાછળ',
    distanceKm: 1.8,
    ratePerKm: 40,
    status: 'available',
    rating: 4.9,
    tripsCompleted: 410,
    availableFrom: 'ઇન્સ્ટન્ટ ઉપલબ્ધ (AC Reefer)',
    hasGps: true,
    isVerified: true
  },
  // Rajasthan
  {
    id: 'trk_11',
    vehicleNo: 'RJ-20-GA-4419',
    vehicleType: '10/12/14-Tyre Heavy Multi-Axle Truck',
    capacityTon: 26.0,
    driverName: 'रामनिवास मीणा',
    driverPhone: '+91 94141 87654',
    stateCode: 'RJ',
    district: 'Kota',
    mandiName: 'Kota Bhamashah APMC Yard',
    currentLocation: 'अनंतपुरा रीको एरिया, कोटा',
    distanceKm: 5.0,
    ratePerKm: 50,
    status: 'available',
    rating: 4.7,
    tripsCompleted: 670,
    availableFrom: 'आज शाम उपलब्ध',
    hasGps: true,
    isVerified: true
  },
  // Uttar Pradesh
  {
    id: 'trk_12',
    vehicleNo: 'UP-32-BN-8711',
    vehicleType: 'Eicher 6-Wheeler Medium Truck',
    capacityTon: 9.5,
    driverName: 'मुकेश कुमार यादव',
    driverPhone: '+91 94500 23114',
    stateCode: 'UP',
    district: 'Lucknow',
    mandiName: 'Lucknow Dubagga Mandi Yard',
    currentLocation: 'सीतापुर रोड बाईपास',
    distanceKm: 3.8,
    ratePerKm: 33,
    status: 'pooling_open',
    poolAvailableQtls: 35,
    poolDestination: 'दुबग्गा मुख्य मंडी व एफसीआई गोदाम',
    rating: 4.8,
    tripsCompleted: 390,
    availableFrom: 'कल सुबह ७:०० वा.',
    hasGps: true,
    isVerified: true
  }
];

export const KrishiTransportPage: React.FC<{ onNavigate: (route: string) => void }> = ({ onNavigate }) => {
  const { t } = useLanguage();
  const { currentUser, activeMandi } = useProcurement();
  const isMerchantUser = currentUser?.role === 'merchant' || currentUser?.role === 'depot_manager';

  // Role perspective: can toggle or defaults to logged-in user
  const [activeTab, setActiveTab] = useState<'farmer' | 'merchant'>(isMerchantUser ? 'merchant' : 'farmer');

  // Search & Filter State
  const [selectedState, setSelectedState] = useState<string>('MH');
  const [selectedDistrict, setSelectedDistrict] = useState<string>('All');
  const [selectedPickupType, setSelectedPickupType] = useState<'all' | 'farm_gate' | 'mandi' | 'godown' | 'city'>('all');
  const [selectedVehicleType, setSelectedVehicleType] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [onlyAvailable, setOnlyAvailable] = useState<boolean>(false);
  const [onlyPooling, setOnlyPooling] = useState<boolean>(false);

  // Rate Estimator State
  const [estKm, setEstKm] = useState<number>(25);
  const [estQtls, setEstQtls] = useState<number>(30);
  const [estVehicleId, setEstVehicleId] = useState<string>('v_bolero');

  // Booking Modal State
  const [selectedTruckForBooking, setSelectedTruckForBooking] = useState<ActiveVehicleListing | null>(null);
  const [showBookingModal, setShowBookingModal] = useState<boolean>(false);
  const [bookingPickupLocation, setBookingPickupLocation] = useState<string>('गाव: पिंपळगाव बसवंत, गट नं. ४२, शेतशिवारात');
  const [bookingCrop, setBookingCrop] = useState<string>('Soyabean (सोयाबीन)');
  const [bookingQtls, setBookingQtls] = useState<number>(35);
  const [bookingDate, setBookingDate] = useState<string>(new Date().toISOString().split('T')[0]);
  const [isPoolShare, setIsPoolShare] = useState<boolean>(false);

  // Completed Booking & LR Voucher State
  const [confirmedBooking, setConfirmedBooking] = useState<BookingDetails | null>(null);
  const [showLrModal, setShowLrModal] = useState<boolean>(false);

  // Merchant Bulk Freight Request State
  const [merchantTruckCount, setMerchantTruckCount] = useState<number>(4);
  const [merchantFromMandi, setMerchantFromMandi] = useState<string>('Lasalgaon Mandi (Asia Largest Onion & Grain)');
  const [merchantToDepot, setMerchantToDepot] = useState<string>('FSD Manmad Central FCI Depot');
  const [merchantCrop, setMerchantCrop] = useState<string>('Wheat / गहू (Grade A)');
  const [merchantTotalQtls, setMerchantTotalQtls] = useState<number>(1000);
  const [merchantTargetRate, setMerchantTargetRate] = useState<number>(48);
  const [merchantBidSuccess, setMerchantBidSuccess] = useState<boolean>(false);

  // Filter mandis based on selected state
  const availableMandis = useMemo(() => {
    return MANDI_HUBS.filter(m => m.stateCode === selectedState);
  }, [selectedState]);

  // Extract unique districts in selected state
  const stateDistricts = useMemo(() => {
    const list = MANDI_HUBS.filter(m => m.stateCode === selectedState).map(m => m.district);
    return Array.from(new Set(list));
  }, [selectedState]);

  // Filtered active fleet listings
  const filteredFleet = useMemo(() => {
    return INITIAL_FLEET.filter(trk => {
      if (selectedState !== 'ALL' && trk.stateCode !== selectedState) return false;
      if (selectedDistrict !== 'All' && trk.district !== selectedDistrict) return false;
      if (selectedVehicleType !== 'All' && trk.vehicleType !== selectedVehicleType) return false;
      if (onlyAvailable && trk.status !== 'available') return false;
      if (onlyPooling && trk.status !== 'pooling_open') return false;
      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase();
        const matchName = trk.driverName.toLowerCase().includes(q);
        const matchLoc = trk.currentLocation.toLowerCase().includes(q);
        const matchMandi = trk.mandiName.toLowerCase().includes(q);
        const matchNo = trk.vehicleNo.toLowerCase().includes(q);
        if (!matchName && !matchLoc && !matchMandi && !matchNo) return false;
      }
      return true;
    });
  }, [selectedState, selectedDistrict, selectedVehicleType, onlyAvailable, onlyPooling, searchQuery]);

  // Rate Estimator Calculation
  const estimatedFare = useMemo(() => {
    const veh = VEHICLE_CATALOG.find(v => v.id === estVehicleId) || VEHICLE_CATALOG[2];
    const rawKmCost = estKm * veh.baseRatePerKm;
    const finalFare = Math.max(veh.minCharge, rawKmCost);
    const costPerQtl = estQtls > 0 ? (finalFare / estQtls).toFixed(1) : '0';
    const pooledFare = Math.round(finalFare * 0.62); // 38% savings with load pooling
    const pooledCostPerQtl = estQtls > 0 ? (pooledFare / estQtls).toFixed(1) : '0';
    return {
      finalFare,
      costPerQtl,
      pooledFare,
      pooledCostPerQtl,
      savings: finalFare - pooledFare
    };
  }, [estKm, estQtls, estVehicleId]);

  const handleOpenBooking = (truck: ActiveVehicleListing) => {
    setSelectedTruckForBooking(truck);
    setIsPoolShare(truck.status === 'pooling_open');
    setShowBookingModal(true);
  };

  const handleConfirmBooking = () => {
    if (!selectedTruckForBooking) return;
    const bookingId = `LR-${selectedTruckForBooking.stateCode}-${Math.floor(100000 + Math.random() * 900000)}`;
    const km = 32;
    const rate = selectedTruckForBooking.ratePerKm;
    const fare = isPoolShare ? Math.round(km * rate * 0.65) : (km * rate);
    
    const details: BookingDetails = {
      bookingId,
      pickupLocation: bookingPickupLocation,
      pickupType: 'farm_gate',
      dropLocation: selectedTruckForBooking.mandiName,
      cropName: bookingCrop,
      quantityQtls: Number(bookingQtls),
      vehicleType: selectedTruckForBooking.vehicleType,
      estimatedKm: km,
      estimatedFare: fare,
      driverName: selectedTruckForBooking.driverName,
      driverPhone: selectedTruckForBooking.driverPhone,
      vehicleNo: selectedTruckForBooking.vehicleNo,
      pickupDate: bookingDate,
      bookingTime: new Date().toLocaleTimeString('mr-IN', { hour: '2-digit', minute: '2-digit' }),
      isPooled: isPoolShare,
      poolSavings: isPoolShare ? Math.round(km * rate * 0.35) : 0
    };

    setConfirmedBooking(details);
    setShowBookingModal(false);
    setShowLrModal(true);
  };

  const handleMerchantBidSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setMerchantBidSuccess(true);
    setTimeout(() => {
      setMerchantBidSuccess(false);
    }, 6000);
  };

  return (
    <div className="space-y-6 pb-16 font-sans text-gray-800">
      {/* Hero Header */}
      <div className="bg-gradient-to-r from-[#0F623D] via-[#147a4d] to-[#0A4A2D] text-white rounded-2xl p-6 sm:p-8 shadow-xl relative overflow-hidden border border-emerald-500/30">
        <div className="absolute right-0 top-0 bottom-0 w-1/3 opacity-10 pointer-events-none flex items-center justify-end pr-8">
          <Truck className="w-80 h-80 text-white" />
        </div>

        <div className="max-w-3xl relative z-10 space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-black bg-amber-400 text-gray-950 uppercase tracking-wide shadow-md">
            <Radio className="w-3.5 h-3.5 text-red-600 animate-pulse" />
            <span>अखिल भारतीय कृषी वाहतूक व मालवाहतूक नेटवर्क • Pan-India Agro Logistics</span>
          </div>

          <h1 className="text-2xl sm:text-3xl font-black tracking-tight text-white flex items-center gap-3">
            <Truck className="w-8 h-8 text-amber-300 flex-shrink-0" />
            <span>{t('transportHubTitle', 'कृषी वाहतूक व मालवाहतूक केंद्र (Agro Logistics)')}</span>
          </h1>

          <p className="text-sm text-emerald-100 leading-relaxed font-medium">
            {t(
              'transportHubSubtitle',
              'स्थानिक शेतशिवारातून थेट उचल (Farm-Gate), गाव, सर्व शहरे, बाजार समित्या (APMC) आणि केंद्रीय डेपोसाठी थेट वाहन बुकिंग. ट्रॅक्टर ट्रॉली, छोटा हत्ती ते २४-चाकी महाकाय ट्रक एका क्लिकवर उपलब्ध!'
            )}
          </p>

          {/* Quick Stat Badges */}
          <div className="flex flex-wrap gap-2.5 pt-2">
            <div className="bg-white/10 backdrop-blur-md px-3 py-1.5 rounded-lg border border-white/15 text-xs flex items-center gap-2">
              <MapPin className="w-3.5 h-3.5 text-amber-300" />
              <span><strong>28 States & UTs</strong> • सर्व शहरे व खेडी</span>
            </div>
            <div className="bg-white/10 backdrop-blur-md px-3 py-1.5 rounded-lg border border-white/15 text-xs flex items-center gap-2">
              <Store className="w-3.5 h-3.5 text-amber-300" />
              <span><strong>500+ APMC Mandis</strong> • थेट गेट नोंदणी</span>
            </div>
            <div className="bg-white/10 backdrop-blur-md px-3 py-1.5 rounded-lg border border-white/15 text-xs flex items-center gap-2">
              <Users className="w-3.5 h-3.5 text-emerald-300" />
              <span><strong>शेतकरी गट वाहतूक (Load Pooling)</strong>: ४०% पर्यंत भाडे बचत</span>
            </div>
          </div>
        </div>

        {/* Dual Mode Switcher Bar */}
        <div className="mt-6 pt-4 border-t border-white/20 flex flex-wrap items-center justify-between gap-3 relative z-10">
          <div className="flex items-center gap-2 bg-black/30 p-1 rounded-xl border border-white/20">
            <button
              onClick={() => setActiveTab('farmer')}
              className={`flex items-center gap-2 px-4 py-2 rounded-lg text-xs font-bold transition-all ${
                activeTab === 'farmer'
                  ? 'bg-amber-400 text-gray-950 shadow-md font-extrabold'
                  : 'text-emerald-100 hover:text-white hover:bg-white/10'
              }`}
            >
              <span>🚜</span>
              <span>शेतकरी सेवा (Farm-to-Mandi Booking)</span>
            </button>
            <button
              onClick={() => setActiveTab('merchant')}
              className={`flex items-center gap-2 px-4 py-2 rounded-lg text-xs font-bold transition-all ${
                activeTab === 'merchant'
                  ? 'bg-amber-400 text-gray-950 shadow-md font-extrabold'
                  : 'text-emerald-100 hover:text-white hover:bg-white/10'
              }`}
            >
              <span>🚛</span>
              <span>व्यापारी व डेपो वहन (Bulk Depot Freight Hub)</span>
            </button>
          </div>

          <div className="text-xs text-emerald-200 flex items-center gap-1.5">
            <ShieldCheck className="w-4 h-4 text-amber-300" />
            <span>शासकीय प्रमाणित दर व थेट डिजिटल LR पावती सुविधा</span>
          </div>
        </div>
      </div>

      {/* ========================================================================= */}
      {/* SECTION 1: PAN-INDIA & LOCAL SEARCH & FILTER SYSTEM                      */}
      {/* ========================================================================= */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-4 sm:p-5 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-gray-100 pb-3">
          <div className="flex items-center gap-2">
            <Search className="w-4 h-4 text-[#0F623D]" />
            <h3 className="font-extrabold text-sm text-gray-900">
              {t('searchAvailableVehicles', 'सर्व भारत, स्थानिक शिवार व मंडी वाहतूक शोध (Search Logistics)')}
            </h3>
          </div>
          <div className="flex items-center gap-2 text-xs font-medium text-gray-500">
            <span>उपलब्ध वाहने: <strong className="text-[#0F623D]">{filteredFleet.length}</strong></span>
          </div>
        </div>

        {/* Filters Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-3">
          {/* 1. State Selector */}
          <div>
            <label className="block text-[11px] font-bold text-gray-600 mb-1">
              १. राज्य (State)
            </label>
            <select
              value={selectedState}
              onChange={(e) => {
                setSelectedState(e.target.value);
                setSelectedDistrict('All');
              }}
              className="w-full bg-gray-50 border border-gray-300 rounded-lg p-2 text-xs font-semibold text-gray-800 focus:ring-2 focus:ring-[#0F623D] outline-none"
            >
              <option value="ALL">सर्व भारत (All India)</option>
              {INDIAN_STATES.map((s) => (
                <option key={s.code} value={s.code}>
                  {s.name} ({s.nameMarathi || s.nameHindi})
                </option>
              ))}
            </select>
          </div>

          {/* 2. District / City Selector */}
          <div>
            <label className="block text-[11px] font-bold text-gray-600 mb-1">
              २. जिल्हा / शहर (District / City)
            </label>
            <select
              value={selectedDistrict}
              onChange={(e) => setSelectedDistrict(e.target.value)}
              className="w-full bg-gray-50 border border-gray-300 rounded-lg p-2 text-xs font-semibold text-gray-800 focus:ring-2 focus:ring-[#0F623D] outline-none"
            >
              <option value="All">सर्व जिल्हे व शहरे (All Districts / Cities)</option>
              {stateDistricts.map((dist) => (
                <option key={dist} value={dist}>
                  {dist}
                </option>
              ))}
            </select>
          </div>

          {/* 3. Vehicle Type Filter */}
          <div>
            <label className="block text-[11px] font-bold text-gray-600 mb-1">
              ३. वाहनाचा प्रकार (Vehicle Type)
            </label>
            <select
              value={selectedVehicleType}
              onChange={(e) => setSelectedVehicleType(e.target.value)}
              className="w-full bg-gray-50 border border-gray-300 rounded-lg p-2 text-xs font-semibold text-gray-800 focus:ring-2 focus:ring-[#0F623D] outline-none"
            >
              <option value="All">सर्व प्रकारची वाहने (All Fleet)</option>
              {VEHICLE_CATALOG.map((v) => (
                <option key={v.id} value={v.name}>
                  {v.icon} {v.name} ({v.capacityTon} Ton)
                </option>
              ))}
            </select>
          </div>

          {/* 4. Quick Search Keyword */}
          <div>
            <label className="block text-[11px] font-bold text-gray-600 mb-1">
              ४. गाव, चालक किंवा मंडी शोधा (Keyword)
            </label>
            <div className="relative">
              <input
                type="text"
                placeholder="उदा. लासलगाव, बोराडे, MH-15..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full bg-gray-50 border border-gray-300 rounded-lg pl-8 pr-3 py-2 text-xs text-gray-800 focus:ring-2 focus:ring-[#0F623D] outline-none"
              />
              <Search className="w-3.5 h-3.5 text-gray-400 absolute left-2.5 top-2.5" />
            </div>
          </div>
        </div>

        {/* Quick Checkbox Chips */}
        <div className="flex flex-wrap items-center gap-2 pt-1">
          <button
            type="button"
            onClick={() => setOnlyAvailable(!onlyAvailable)}
            className={`px-3 py-1 rounded-full text-xs font-bold transition-all flex items-center gap-1.5 border ${
              onlyAvailable
                ? 'bg-emerald-700 text-white border-emerald-800 shadow-sm'
                : 'bg-gray-100 text-gray-600 border-gray-200 hover:bg-gray-200'
            }`}
          >
            <span className={`w-2 h-2 rounded-full ${onlyAvailable ? 'bg-emerald-300' : 'bg-gray-400'}`}></span>
            <span>फक्त त्वरित उपलब्ध वाहने (Instant Available)</span>
          </button>

          <button
            type="button"
            onClick={() => setOnlyPooling(!onlyPooling)}
            className={`px-3 py-1 rounded-full text-xs font-bold transition-all flex items-center gap-1.5 border ${
              onlyPooling
                ? 'bg-amber-500 text-gray-950 border-amber-600 shadow-sm font-extrabold'
                : 'bg-gray-100 text-gray-600 border-gray-200 hover:bg-gray-200'
            }`}
          >
            <span>🤝</span>
            <span>शेतकरी गट वाहतूक उपलब्ध (Load Pooling Open)</span>
          </button>
        </div>
      </div>

      {/* ========================================================================= */}
      {/* SECTION 2: VEHICLE CATEGORY SHOWCASE CARDS                                */}
      {/* ========================================================================= */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
        {VEHICLE_CATALOG.map((veh) => {
          const isSelected = estVehicleId === veh.id;
          return (
            <div
              key={veh.id}
              onClick={() => setEstVehicleId(veh.id)}
              className={`p-3 rounded-xl border transition-all cursor-pointer select-none relative flex flex-col justify-between ${
                isSelected
                  ? 'bg-emerald-50/90 border-[#0F623D] ring-2 ring-[#0F623D] shadow-md'
                  : 'bg-white border-gray-200 hover:border-emerald-300 hover:bg-gray-50'
              }`}
            >
              <div>
                <div className="flex items-center justify-between mb-1">
                  <span className="text-2xl">{veh.icon}</span>
                  <span className="text-[10px] font-black bg-gray-100 text-gray-700 px-1.5 py-0.5 rounded">
                    {veh.capacityTon} T
                  </span>
                </div>
                <h4 className="font-extrabold text-xs text-gray-900 leading-tight">
                  {veh.name}
                </h4>
                <p className="text-[10px] text-gray-500 mt-1 line-clamp-2">
                  {veh.nameMr}
                </p>
              </div>

              <div className="mt-2 pt-2 border-t border-gray-100 flex items-center justify-between text-[11px]">
                <span className="font-bold text-[#0F623D]">₹{veh.baseRatePerKm}/km</span>
                <span className="text-[10px] text-gray-400">~{veh.capacityQtls} क्विंटल</span>
              </div>
            </div>
          );
        })}
      </div>

      {/* ========================================================================= */}
      {/* SECTION 3: RATE ESTIMATOR & LOAD POOLING CALCULATOR                       */}
      {/* ========================================================================= */}
      <div className="bg-gradient-to-br from-emerald-900 to-[#0F623D] text-white rounded-xl p-5 shadow-lg">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-emerald-700/60 pb-3 mb-4">
          <div className="flex items-center gap-2">
            <Scale className="w-5 h-5 text-amber-300" />
            <div>
              <h3 className="font-black text-sm text-white">
                पारदर्शक शासकीय कृषी वाहतूक भाडे गणक (Live Freight Rate Estimator)
              </h3>
              <p className="text-xs text-emerald-200">
                मध्यस्थांशिवाय (No Broker) थेट किमी व क्विंटलनुसार वाजवी भाडे अंदाज
              </p>
            </div>
          </div>
          <span className="bg-amber-400 text-gray-950 text-[10px] font-black px-2 py-0.5 rounded">
            GOVT APMC BENCHMARK 2026
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-center">
          {/* Sliders */}
          <div className="space-y-4 md:col-span-2">
            <div>
              <div className="flex justify-between text-xs font-bold mb-1">
                <span>अंदाजे अंतर (Distance in KM):</span>
                <span className="text-amber-300 font-extrabold text-sm">{estKm} km</span>
              </div>
              <input
                type="range"
                min="5"
                max="300"
                step="5"
                value={estKm}
                onChange={(e) => setEstKm(Number(e.target.value))}
                className="w-full accent-amber-400 cursor-pointer h-2 bg-emerald-800 rounded-lg"
              />
              <div className="flex justify-between text-[10px] text-emerald-200 mt-0.5">
                <span>५ किमी (स्थानिक)</span>
                <span>१०० किमी (जिल्हा)</span>
                <span>३०० किमी (आंतरराज्यीय)</span>
              </div>
            </div>

            <div>
              <div className="flex justify-between text-xs font-bold mb-1">
                <span>मालाचे वजन (Weight in Quintals):</span>
                <span className="text-amber-300 font-extrabold text-sm">{estQtls} क्विंटल (~{(estQtls / 10).toFixed(1)} टन)</span>
              </div>
              <input
                type="range"
                min="5"
                max="250"
                step="5"
                value={estQtls}
                onChange={(e) => setEstQtls(Number(e.target.value))}
                className="w-full accent-amber-400 cursor-pointer h-2 bg-emerald-800 rounded-lg"
              />
              <div className="flex justify-between text-[10px] text-emerald-200 mt-0.5">
                <span>५ क्विंटल (छोटा हत्ती)</span>
                <span>५० क्विंटल (ट्रॅक्टर)</span>
                <span>२५० क्विंटल (महाकाय ट्रक)</span>
              </div>
            </div>
          </div>

          {/* Result Card */}
          <div className="bg-black/30 p-4 rounded-xl border border-white/20 text-center space-y-3">
            <div className="text-[11px] text-emerald-200 uppercase font-bold tracking-wider">
              अंदाजे एकूण वाहतूक भाडे
            </div>
            <div className="text-3xl font-black text-amber-300">
              ₹{estimatedFare.finalFare}
            </div>
            <div className="text-xs text-emerald-100">
              सरासरी खर्च: <strong>₹{estimatedFare.costPerQtl}</strong> / क्विंटल
            </div>

            {/* Load Pooling Advantage Banner */}
            <div className="bg-amber-400/20 border border-amber-400/40 rounded-lg p-2 text-left space-y-1">
              <div className="flex items-center gap-1.5 text-xs font-black text-amber-300">
                <Users className="w-3.5 h-3.5" />
                <span>शेतकरी गट वाहतूक (Pooling) सह:</span>
              </div>
              <div className="flex items-baseline justify-between text-xs">
                <span className="text-white font-bold">फक्त ₹{estimatedFare.pooledFare}</span>
                <span className="text-emerald-300 font-extrabold text-[11px]">
                  (₹{estimatedFare.savings} बचत!)
                </span>
              </div>
              <div className="text-[10px] text-emerald-200">
                ~₹{estimatedFare.pooledCostPerQtl}/क्विंटल (३८% थेट बचत)
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* ========================================================================= */}
      {/* SECTION 4: ACTIVE VEHICLE LISTINGS & DRIVER DIRECTORY                     */}
      {/* ========================================================================= */}
      <div className="space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <Truck className="w-5 h-5 text-[#0F623D]" />
            <h3 className="font-extrabold text-base text-gray-900">
              उपलब्ध वाहने व सत्यापित चालक यादी (Live Available Trucks & Drivers)
            </h3>
          </div>
          <span className="text-xs text-gray-500 font-semibold">
            स्थानिक शेतशिवारातून थेट उचल • थेट संपर्क व बुकिंग
          </span>
        </div>

        {filteredFleet.length === 0 ? (
          <div className="bg-white rounded-xl p-8 text-center border border-gray-200 space-y-3">
            <AlertCircle className="w-10 h-10 text-amber-500 mx-auto" />
            <h4 className="font-bold text-gray-800 text-sm">
              निवडलेल्या निकषांसाठी सध्या थेट वाहन उपलब्ध नाही
            </h4>
            <p className="text-xs text-gray-500 max-w-md mx-auto">
              कृपया राज्य किंवा वाहनाचा प्रकार 'All' वर बदला किंवा थेट खालील व्यापारी निविदा सुविधेचा वापर करा.
            </p>
            <button
              onClick={() => {
                setSelectedState('ALL');
                setSelectedDistrict('All');
                setSelectedVehicleType('All');
                setOnlyAvailable(false);
                setOnlyPooling(false);
                setSearchQuery('');
              }}
              className="px-4 py-2 bg-[#0F623D] text-white rounded-lg text-xs font-bold"
            >
              सर्व फिल्टर्स रिसेट करा
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {filteredFleet.map((trk) => {
              const isPooling = trk.status === 'pooling_open';
              return (
                <div
                  key={trk.id}
                  className={`bg-white rounded-xl border transition-all p-4 flex flex-col justify-between shadow-sm hover:shadow-md ${
                    isPooling
                      ? 'border-amber-400 ring-1 ring-amber-300'
                      : 'border-gray-200 hover:border-emerald-400'
                  }`}
                >
                  <div className="space-y-3">
                    {/* Header: Vehicle No & Status */}
                    <div className="flex items-start justify-between">
                      <div>
                        <div className="flex items-center gap-1.5">
                          <span className="font-mono font-black text-sm text-gray-900 bg-gray-100 px-2 py-0.5 rounded border border-gray-200">
                            {trk.vehicleNo}
                          </span>
                          {trk.isVerified && (
                            <span className="bg-emerald-100 text-emerald-800 text-[10px] font-bold px-1.5 py-0.5 rounded flex items-center gap-0.5" title="RC & Driver Verified">
                              <ShieldCheck className="w-3 h-3 text-emerald-600" />
                              सत्यापित
                            </span>
                          )}
                        </div>
                        <div className="text-xs font-bold text-[#0F623D] mt-1 flex items-center gap-1">
                          <Truck className="w-3.5 h-3.5" />
                          <span>{trk.vehicleType} ({trk.capacityTon} T)</span>
                        </div>
                      </div>

                      {/* Status Tag */}
                      {isPooling ? (
                        <span className="bg-amber-100 text-amber-900 font-extrabold text-[10px] px-2 py-1 rounded-full flex items-center gap-1 border border-amber-300 animate-pulse">
                          <span>🤝</span>
                          गट वाहतूक खुली
                        </span>
                      ) : (
                        <span className="bg-emerald-100 text-emerald-800 font-bold text-[10px] px-2 py-0.5 rounded-full flex items-center gap-1">
                          <span className="w-1.5 h-1.5 rounded-full bg-emerald-600"></span>
                          उपलब्ध
                        </span>
                      )}
                    </div>

                    {/* Driver Details */}
                    <div className="bg-gray-50 rounded-lg p-2.5 space-y-1.5 text-xs border border-gray-100">
                      <div className="flex items-center justify-between font-bold text-gray-800">
                        <span>चालक: {trk.driverName}</span>
                        <span className="text-amber-600 flex items-center gap-0.5 text-[11px]">
                          ★ {trk.rating} ({trk.tripsCompleted} फेऱ्या)
                        </span>
                      </div>

                      <div className="text-gray-600 text-[11px] flex items-center gap-1">
                        <MapPin className="w-3.5 h-3.5 text-rose-500 flex-shrink-0" />
                        <span className="truncate">{trk.currentLocation}</span>
                      </div>

                      <div className="text-gray-500 text-[11px] flex items-center justify-between pt-0.5">
                        <span>अंतर: <strong>~{trk.distanceKm} किमी</strong></span>
                        <span className="text-[#0F623D] font-black">₹{trk.ratePerKm}/km</span>
                      </div>

                      {/* Pooling info if applicable */}
                      {isPooling && trk.poolAvailableQtls && (
                        <div className="mt-1 p-1.5 bg-amber-50 rounded border border-amber-200 text-[11px] text-amber-900 font-semibold space-y-0.5">
                          <div>शिल्लक जागा: <strong>{trk.poolAvailableQtls} क्विंटल</strong></div>
                          <div className="text-[10px] text-amber-800 truncate">गंतव्य: {trk.poolDestination}</div>
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Action Buttons */}
                  <div className="mt-4 pt-3 border-t border-gray-100 flex items-center gap-2">
                    <a
                      href={`tel:${trk.driverPhone.replace(/\s+/g, '')}`}
                      className="flex-1 py-2 px-2.5 bg-emerald-50 hover:bg-emerald-100 text-[#0F623D] border border-emerald-300 rounded-lg text-xs font-bold flex items-center justify-center gap-1 transition-colors"
                      title="Direct Call Driver"
                    >
                      <PhoneCall className="w-3.5 h-3.5 text-emerald-700" />
                      <span>कॉल करा</span>
                    </a>

                    <button
                      onClick={() => handleOpenBooking(trk)}
                      className="flex-1 py-2 px-2.5 bg-[#0F623D] hover:bg-[#0A4A2D] text-white rounded-lg text-xs font-bold flex items-center justify-center gap-1 transition-colors shadow-sm"
                    >
                      <span>वाहन बुक करा</span>
                      <ArrowRight className="w-3.5 h-3.5 text-amber-300" />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* ========================================================================= */}
      {/* SECTION 5: MERCHANT BULK FREIGHT & OPEN REVERSE AUCTION BIDDING            */}
      {/* ========================================================================= */}
      {activeTab === 'merchant' && (
        <div className="bg-white rounded-xl shadow-sm border border-amber-300 p-5 sm:p-6 space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-amber-100 pb-3">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-amber-500 text-gray-950 flex items-center justify-center font-black">
                <Building2 className="w-5 h-5" />
              </div>
              <div>
                <h3 className="font-extrabold text-base text-gray-900">
                  व्यापारी घाऊक मालवाहतूक व दर निविदा (Merchant Bulk Depot Logistics)
                </h3>
                <p className="text-xs text-gray-500">
                  बाजार समिती शेडमधून केंद्रीय एफसीआय/सीडब्ल्यूसी डेपो किंवा आंतरराज्यीय वहनासाठी एकाच वेळी अनेक ट्रकची मागणी नोंदवा
                </p>
              </div>
            </div>
            <span className="bg-amber-100 text-amber-900 border border-amber-300 text-xs font-extrabold px-3 py-1 rounded-full">
              व्यापारी विशेष सुविधा (Merchant Only)
            </span>
          </div>

          {merchantBidSuccess && (
            <div className="p-4 bg-emerald-50 border border-emerald-300 rounded-xl text-xs text-emerald-900 flex items-center gap-3">
              <CheckCircle2 className="w-5 h-5 text-emerald-600 flex-shrink-0" />
              <div>
                <div className="font-black text-sm">घाऊक वाहतूक मागणी यशस्वीपणे नोंदवली गेली!</div>
                <div>
                  आपली मागणी <strong>{merchantTruckCount} हेवी ट्रक्स</strong> साठी ट्रान्सपोर्ट युनियन व ५०+ प्रमाणित ऑपरेटर्सकडे पाठवली आहे. ५ मिनिटांत सर्वोत्तम दर निविदा प्राप्त होतील.
                </div>
              </div>
            </div>
          )}

          <form onSubmit={handleMerchantBidSubmit} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 text-xs">
            <div>
              <label className="block font-bold text-gray-700 mb-1">
                १. उगम स्थान (Mandi Yard / Shed)
              </label>
              <input
                type="text"
                value={merchantFromMandi}
                onChange={(e) => setMerchantFromMandi(e.target.value)}
                className="w-full bg-gray-50 border border-gray-300 rounded-lg p-2.5 font-semibold text-gray-800"
              />
            </div>

            <div>
              <label className="block font-bold text-gray-700 mb-1">
                २. गंतव्य स्थान (Destination Depot / Mill)
              </label>
              <input
                type="text"
                value={merchantToDepot}
                onChange={(e) => setMerchantToDepot(e.target.value)}
                className="w-full bg-gray-50 border border-gray-300 rounded-lg p-2.5 font-semibold text-gray-800"
              />
            </div>

            <div>
              <label className="block font-bold text-gray-700 mb-1">
                ३. शेतमाल (Commodity)
              </label>
              <input
                type="text"
                value={merchantCrop}
                onChange={(e) => setMerchantCrop(e.target.value)}
                className="w-full bg-gray-50 border border-gray-300 rounded-lg p-2.5 font-semibold text-gray-800"
              />
            </div>

            <div>
              <label className="block font-bold text-gray-700 mb-1">
                ४. एकूण भार (Total Load in Quintals)
              </label>
              <input
                type="number"
                value={merchantTotalQtls}
                onChange={(e) => setMerchantTotalQtls(Number(e.target.value))}
                className="w-full bg-gray-50 border border-gray-300 rounded-lg p-2.5 font-semibold text-gray-800"
              />
            </div>

            <div>
              <label className="block font-bold text-gray-700 mb-1">
                ५. आवश्यक ट्रक संख्या (Required Heavy Trucks)
              </label>
              <select
                value={merchantTruckCount}
                onChange={(e) => setMerchantTruckCount(Number(e.target.value))}
                className="w-full bg-gray-50 border border-gray-300 rounded-lg p-2.5 font-semibold text-gray-800"
              >
                <option value={1}>१ ट्रक (२५ टन)</option>
                <option value={2}>२ ट्रक्स (५० टन)</option>
                <option value={4}>४ ट्रक्स (१०० टन)</option>
                <option value={8}>८ ट्रक्स (२०० टन)</option>
                <option value={15}>१५ ट्रक्स (रॅक पॉईंट वहन)</option>
              </select>
            </div>

            <div>
              <label className="block font-bold text-gray-700 mb-1">
                ६. अपेक्षित दर (Target Rate ₹/Quintal)
              </label>
              <input
                type="number"
                value={merchantTargetRate}
                onChange={(e) => setMerchantTargetRate(Number(e.target.value))}
                className="w-full bg-gray-50 border border-gray-300 rounded-lg p-2.5 font-semibold text-gray-800"
              />
            </div>

            <div className="sm:col-span-2 lg:col-span-3 pt-2 flex items-center justify-between">
              <div className="text-gray-500 text-[11px] flex items-center gap-1.5">
                <ShieldCheck className="w-4 h-4 text-[#0F623D]" />
                <span>e-Way Bill आणि Mandi Gatepass थेट ऑटो-लिंक केला जाईल.</span>
              </div>
              <button
                type="submit"
                className="py-2.5 px-6 bg-[#0F623D] hover:bg-[#0A4A2D] text-white rounded-lg font-extrabold text-xs shadow-md transition-colors flex items-center gap-2"
              >
                <SendHorizontal className="w-4 h-4 text-amber-300" />
                <span>निविदा पाठवा व ट्रक आरक्षित करा</span>
              </button>
            </div>
          </form>
        </div>
      )}

      {/* ========================================================================= */}
      {/* MODAL 1: INSTANT BOOKING MODAL                                            */}
      {/* ========================================================================= */}
      {showBookingModal && selectedTruckForBooking && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-lg w-full p-6 shadow-2xl border border-gray-200 space-y-4 max-h-[90vh] overflow-y-auto animate-in fade-in zoom-in duration-150">
            <div className="flex items-start justify-between border-b border-gray-100 pb-3">
              <div className="flex items-center gap-2">
                <Truck className="w-5 h-5 text-[#0F623D]" />
                <div>
                  <h3 className="font-extrabold text-base text-gray-900">
                    थेट वाहन बुकिंग (Instant Truck Booking)
                  </h3>
                  <p className="text-xs text-gray-500">
                    {selectedTruckForBooking.vehicleType} • {selectedTruckForBooking.vehicleNo}
                  </p>
                </div>
              </div>
              <button
                onClick={() => setShowBookingModal(false)}
                className="p-1 rounded-full text-gray-400 hover:text-gray-600 hover:bg-gray-100"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="space-y-3 text-xs">
              <div>
                <label className="block font-bold text-gray-700 mb-1">
                  उचल पत्ता / शेतशिवार (Farm-Gate Pickup Location)
                </label>
                <input
                  type="text"
                  value={bookingPickupLocation}
                  onChange={(e) => setBookingPickupLocation(e.target.value)}
                  className="w-full bg-gray-50 border border-gray-300 rounded-lg p-2.5 font-semibold text-gray-800"
                />
              </div>

              <div>
                <label className="block font-bold text-gray-700 mb-1">
                  गंतव्य बाजार समिती (Destination APMC Mandi)
                </label>
                <input
                  type="text"
                  readOnly
                  value={selectedTruckForBooking.mandiName}
                  className="w-full bg-gray-100 border border-gray-300 rounded-lg p-2.5 font-semibold text-gray-700"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-bold text-gray-700 mb-1">
                    शेतमाल प्रकार (Crop)
                  </label>
                  <select
                    value={bookingCrop}
                    onChange={(e) => setBookingCrop(e.target.value)}
                    className="w-full bg-gray-50 border border-gray-300 rounded-lg p-2.5 font-semibold text-gray-800"
                  >
                    <option value="Soyabean (सोयाबीन)">Soyabean (सोयाबीन)</option>
                    <option value="Cotton / कापूस">Cotton / कापूस</option>
                    <option value="Wheat / गहू">Wheat / गहू</option>
                    <option value="Paddy / भात (धान)">Paddy / भात (धान)</option>
                    <option value="Onion / कांदा">Onion / कांदा</option>
                    <option value="Maize / मका">Maize / मका</option>
                    <option value="Tur / तूर">Tur / तूर</option>
                  </select>
                </div>

                <div>
                  <label className="block font-bold text-gray-700 mb-1">
                    अंदाजे वजन (Quintals)
                  </label>
                  <input
                    type="number"
                    value={bookingQtls}
                    onChange={(e) => setBookingQtls(Number(e.target.value))}
                    className="w-full bg-gray-50 border border-gray-300 rounded-lg p-2.5 font-semibold text-gray-800"
                  />
                </div>
              </div>

              <div>
                <label className="block font-bold text-gray-700 mb-1">
                  वाहन आगमनाची तारीख (Pickup Date)
                </label>
                <input
                  type="date"
                  value={bookingDate}
                  onChange={(e) => setBookingDate(e.target.value)}
                  className="w-full bg-gray-50 border border-gray-300 rounded-lg p-2.5 font-semibold text-gray-800"
                />
              </div>

              {/* Load Pooling Checkbox */}
              <div className="bg-amber-50 border border-amber-200 p-3 rounded-xl flex items-start gap-2.5">
                <input
                  type="checkbox"
                  id="poolCheck"
                  checked={isPoolShare}
                  onChange={(e) => setIsPoolShare(e.target.checked)}
                  className="mt-0.5 accent-amber-500 w-4 h-4 cursor-pointer"
                />
                <label htmlFor="poolCheck" className="text-xs text-amber-900 cursor-pointer">
                  <strong>शेतकरी गट वाहतूक (Load Pooling) पर्यायात सहभागी व्हा</strong>
                  <div className="text-[11px] text-amber-800">
                    आपल्या गावातील इतर शेतकऱ्यांसोबत जागा सामायिक करून भाड्यात ३५% ते ४०% पर्यंत थेट बचत मिळवा.
                  </div>
                </label>
              </div>

              {/* Summary */}
              <div className="bg-emerald-50 rounded-xl p-3 border border-emerald-200 text-xs space-y-1">
                <div className="flex justify-between text-gray-700">
                  <span>चालकाचे नाव:</span>
                  <strong>{selectedTruckForBooking.driverName}</strong>
                </div>
                <div className="flex justify-between text-gray-700">
                  <span>चालक फोन:</span>
                  <strong>{selectedTruckForBooking.driverPhone}</strong>
                </div>
                <div className="flex justify-between text-[#0F623D] font-extrabold text-sm pt-1 border-t border-emerald-200">
                  <span>अंदाजे भाडे (32 km):</span>
                  <span>₹{isPoolShare ? Math.round(32 * selectedTruckForBooking.ratePerKm * 0.65) : (32 * selectedTruckForBooking.ratePerKm)}</span>
                </div>
              </div>
            </div>

            <div className="pt-2 flex items-center justify-end gap-2 border-t border-gray-100">
              <button
                onClick={() => setShowBookingModal(false)}
                className="px-4 py-2 text-xs font-bold text-gray-600 hover:bg-gray-100 rounded-lg"
              >
                रद्द करा
              </button>
              <button
                onClick={handleConfirmBooking}
                className="px-5 py-2 text-xs font-bold bg-[#0F623D] hover:bg-[#0A4A2D] text-white rounded-lg shadow-md flex items-center gap-1.5"
              >
                <Check className="w-4 h-4 text-amber-300" />
                <span>बुकिंग निश्चित करा व LR पावती मिळवा</span>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ========================================================================= */}
      {/* MODAL 2: DIGITAL LR (LORRY RECEIPT / वाहतूक पावती) VOUCHER                */}
      {/* ========================================================================= */}
      {showLrModal && confirmedBooking && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-xl w-full p-6 shadow-2xl border border-gray-200 space-y-4 max-h-[95vh] overflow-y-auto animate-in fade-in zoom-in duration-150">
            {/* LR Receipt Card (Printable) */}
            <div className="border-2 border-dashed border-[#0F623D] p-5 rounded-xl bg-emerald-50/30 space-y-4">
              {/* Receipt Header */}
              <div className="flex items-center justify-between border-b border-[#0F623D]/30 pb-3">
                <div className="flex items-center gap-2">
                  <div className="w-10 h-10 rounded-lg bg-[#0F623D] text-white flex items-center justify-center font-black">
                    <Truck className="w-6 h-6 text-amber-300" />
                  </div>
                  <div>
                    <h2 className="font-black text-sm text-[#0F623D]">
                      शेतकरी राजा • डिजिटल कृषी वाहतूक पावती (e-LR Bilti)
                    </h2>
                    <p className="text-[10px] text-gray-500">
                      Food Corporation of India & State APMC Logistics Gateway
                    </p>
                  </div>
                </div>
                <div className="text-right">
                  <span className="font-mono font-black text-xs text-[#0F623D] bg-emerald-100 px-2 py-0.5 rounded">
                    {confirmedBooking.bookingId}
                  </span>
                  <div className="text-[9px] text-gray-400 mt-0.5">{confirmedBooking.bookingTime}</div>
                </div>
              </div>

              {/* Details Grid */}
              <div className="grid grid-cols-2 gap-3 text-xs">
                <div className="space-y-0.5">
                  <span className="text-[10px] text-gray-400 uppercase font-bold">उचल स्थान (Pickup)</span>
                  <div className="font-bold text-gray-800">{confirmedBooking.pickupLocation}</div>
                </div>
                <div className="space-y-0.5">
                  <span className="text-[10px] text-gray-400 uppercase font-bold">मंडी गंतव्य (Drop Mandi)</span>
                  <div className="font-bold text-gray-800">{confirmedBooking.dropLocation}</div>
                </div>
                <div className="space-y-0.5">
                  <span className="text-[10px] text-gray-400 uppercase font-bold">वाहन क्रमांक व प्रकार</span>
                  <div className="font-bold text-gray-800">{confirmedBooking.vehicleNo} ({confirmedBooking.vehicleType})</div>
                </div>
                <div className="space-y-0.5">
                  <span className="text-[10px] text-gray-400 uppercase font-bold">चालक व संपर्क</span>
                  <div className="font-bold text-gray-800">{confirmedBooking.driverName} • {confirmedBooking.driverPhone}</div>
                </div>
                <div className="space-y-0.5">
                  <span className="text-[10px] text-gray-400 uppercase font-bold">शेतमाल व वजन</span>
                  <div className="font-bold text-gray-800">{confirmedBooking.cropName} • {confirmedBooking.quantityQtls} क्विंटल</div>
                </div>
                <div className="space-y-0.5">
                  <span className="text-[10px] text-gray-400 uppercase font-bold">वाहतूक तारीख</span>
                  <div className="font-bold text-gray-800">{confirmedBooking.pickupDate}</div>
                </div>
              </div>

              {/* Fare & Savings Banner */}
              <div className="bg-white p-3 rounded-lg border border-emerald-200 flex items-center justify-between">
                <div>
                  <div className="text-[10px] text-gray-500 uppercase font-bold">एकूण वाहतूक भाडे (Total Fare)</div>
                  <div className="text-xl font-black text-[#0F623D]">₹{confirmedBooking.estimatedFare}</div>
                  {confirmedBooking.isPooled && (
                    <div className="text-[10px] text-amber-700 font-extrabold">
                      🤝 गट वाहतूक बचत: ₹{confirmedBooking.poolSavings}
                    </div>
                  )}
                </div>
                <div className="text-center">
                  <QrCode className="w-12 h-12 text-[#0F623D] mx-auto" />
                  <div className="text-[8px] text-gray-400 uppercase font-bold mt-0.5">मंडी गेट स्कॅन</div>
                </div>
              </div>

              <div className="text-[10px] text-gray-500 text-center italic">
                * ही पावती बाजार समिती प्रवेशद्वार (Gate-In) व वजनकाट्यावर अधिकृत मानली जाईल.
              </div>
            </div>

            {/* Modal Controls */}
            <div className="flex items-center justify-between pt-2">
              <button
                onClick={() => setShowLrModal(false)}
                className="px-4 py-2 text-xs font-bold text-gray-600 hover:bg-gray-100 rounded-lg"
              >
                बंद करा
              </button>

              <div className="flex items-center gap-2">
                <button
                  onClick={() => window.print()}
                  className="px-3.5 py-2 text-xs font-bold bg-gray-100 hover:bg-gray-200 text-gray-800 rounded-lg flex items-center gap-1.5 transition-colors"
                >
                  <Printer className="w-4 h-4" />
                  <span>प्रिंट करा</span>
                </button>
                <button
                  onClick={() => {
                    alert('वाहतूक पावती PDF स्वरूपात डाऊनलोड झाली!');
                    setShowLrModal(false);
                  }}
                  className="px-4 py-2 text-xs font-bold bg-[#0F623D] hover:bg-[#0A4A2D] text-white rounded-lg shadow-md flex items-center gap-1.5 transition-colors"
                >
                  <Download className="w-4 h-4 text-amber-300" />
                  <span>पावती डाउनलोड करा</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

// Help icon component for SendHorizontal
const SendHorizontal: React.FC<{ className?: string }> = ({ className }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
  >
    <path d="m3 3 3 9-3 9 19-9Z" />
    <path d="M6 12h16" />
  </svg>
);
