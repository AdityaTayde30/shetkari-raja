export interface IndianState {
  code: string;
  name: string;
  nameHindi: string;
  nameMarathi: string;
  capital: string;
  zone: 'North' | 'West' | 'South' | 'East' | 'Central';
  primaryCrops: string[];
  procurementTargetLakhMT: number;
  procurementAchievedLakhMT: number;
}

export interface MandiHub {
  id: string;
  name: string;
  stateCode: string;
  stateName: string;
  district: string;
  fciDepot: string;
  pincode: string;
  phone: string;
  email: string;
  primaryCommodity: string;
  dailyCapacityMT: number;
}

export interface MspCommodity {
  id: string;
  name: string;
  nameHindi: string;
  nameMarathi: string;
  category: 'Cereal' | 'Pulse' | 'Oilseed' | 'Commercial';
  season: 'Rabi' | 'Kharif' | 'All-Season';
  mspPerQtl: number;
  prevYearMsp: number;
  faqMoistureLimit: number;
  standardBagKg: number;
}

export interface StateFarmer {
  regNo: string;
  name: string;
  state: string;
  district: string;
  village: string;
  mobile: string;
  aadhaarLast4: string;
  landAcre: number;
}

export const INDIAN_STATES: IndianState[] = [
  {
    code: 'MH',
    name: 'Maharashtra',
    nameHindi: 'महाराष्ट्र',
    nameMarathi: 'महाराष्ट्र',
    capital: 'Mumbai',
    zone: 'West',
    primaryCrops: ['Soyabean', 'Cotton', 'Tur / Arhar', 'Onion', 'Jowar'],
    procurementTargetLakhMT: 45.0,
    procurementAchievedLakhMT: 39.4
  },
  {
    code: 'PB',
    name: 'Punjab',
    nameHindi: 'पंजाब',
    nameMarathi: 'पंजाब',
    capital: 'Chandigarh',
    zone: 'North',
    primaryCrops: ['Wheat', 'Paddy (Common)', 'Paddy (Grade A)', 'Mustard'],
    procurementTargetLakhMT: 125.0,
    procurementAchievedLakhMT: 124.8
  },
  {
    code: 'HR',
    name: 'Haryana',
    nameHindi: 'हरियाणा',
    nameMarathi: 'हरियाणा',
    capital: 'Chandigarh',
    zone: 'North',
    primaryCrops: ['Wheat', 'Paddy (Grade A)', 'Bajra', 'Mustard'],
    procurementTargetLakhMT: 75.0,
    procurementAchievedLakhMT: 71.2
  },
  {
    code: 'MP',
    name: 'Madhya Pradesh',
    nameHindi: 'मध्य प्रदेश',
    nameMarathi: 'मध्य प्रदेश',
    capital: 'Bhopal',
    zone: 'Central',
    primaryCrops: ['Wheat', 'Soyabean', 'Gram (Chana)', 'Mustard'],
    procurementTargetLakhMT: 90.0,
    procurementAchievedLakhMT: 84.5
  },
  {
    code: 'UP',
    name: 'Uttar Pradesh',
    nameHindi: 'उत्तर प्रदेश',
    nameMarathi: 'उत्तर प्रदेश',
    capital: 'Lucknow',
    zone: 'North',
    primaryCrops: ['Wheat', 'Paddy (Common)', 'Mustard', 'Maize'],
    procurementTargetLakhMT: 60.0,
    procurementAchievedLakhMT: 52.3
  },
  {
    code: 'RJ',
    name: 'Rajasthan',
    nameHindi: 'राजस्थान',
    nameMarathi: 'राजस्थान',
    capital: 'Jaipur',
    zone: 'North',
    primaryCrops: ['Mustard', 'Bajra', 'Wheat', 'Gram (Chana)'],
    procurementTargetLakhMT: 35.0,
    procurementAchievedLakhMT: 31.8
  },
  {
    code: 'GJ',
    name: 'Gujarat',
    nameHindi: 'गुजरात',
    nameMarathi: 'गुजरात',
    capital: 'Gandhinagar',
    zone: 'West',
    primaryCrops: ['Groundnut', 'Cotton', 'Wheat', 'Bajra'],
    procurementTargetLakhMT: 28.0,
    procurementAchievedLakhMT: 26.2
  },
  {
    code: 'TS',
    name: 'Telangana',
    nameHindi: 'तेलंगाना',
    nameMarathi: 'तेलंगणा',
    capital: 'Hyderabad',
    zone: 'South',
    primaryCrops: ['Paddy (Common)', 'Cotton', 'Maize', 'Soyabean'],
    procurementTargetLakhMT: 65.0,
    procurementAchievedLakhMT: 62.1
  },
  {
    code: 'AP',
    name: 'Andhra Pradesh',
    nameHindi: 'आंध्र प्रदेश',
    nameMarathi: 'आंध्र प्रदेश',
    capital: 'Amaravati',
    zone: 'South',
    primaryCrops: ['Paddy (Common)', 'Paddy (Grade A)', 'Maize', 'Groundnut'],
    procurementTargetLakhMT: 40.0,
    procurementAchievedLakhMT: 37.9
  },
  {
    code: 'KA',
    name: 'Karnataka',
    nameHindi: 'कर्नाटक',
    nameMarathi: 'कर्नाटक',
    capital: 'Bengaluru',
    zone: 'South',
    primaryCrops: ['Ragi', 'Jowar', 'Maize', 'Tur / Arhar'],
    procurementTargetLakhMT: 22.0,
    procurementAchievedLakhMT: 19.5
  },
  {
    code: 'TN',
    name: 'Tamil Nadu',
    nameHindi: 'तमिलनाडु',
    nameMarathi: 'तमिळनाडू',
    capital: 'Chennai',
    zone: 'South',
    primaryCrops: ['Paddy (Common)', 'Ragi', 'Groundnut'],
    procurementTargetLakhMT: 20.0,
    procurementAchievedLakhMT: 18.2
  },
  {
    code: 'WB',
    name: 'West Bengal',
    nameHindi: 'पश्चिम बंगाल',
    nameMarathi: 'पश्चिम बंगाल',
    capital: 'Kolkata',
    zone: 'East',
    primaryCrops: ['Paddy (Common)', 'Paddy (Grade A)', 'Maize'],
    procurementTargetLakhMT: 30.0,
    procurementAchievedLakhMT: 27.6
  },
  {
    code: 'OD',
    name: 'Odisha',
    nameHindi: 'ओडिशा',
    nameMarathi: 'ओडिशा',
    capital: 'Bhubaneswar',
    zone: 'East',
    primaryCrops: ['Paddy (Common)', 'Ragi', 'Maize'],
    procurementTargetLakhMT: 45.0,
    procurementAchievedLakhMT: 43.1
  },
  {
    code: 'BR',
    name: 'Bihar',
    nameHindi: 'बिहार',
    nameMarathi: 'बिहार',
    capital: 'Patna',
    zone: 'East',
    primaryCrops: ['Wheat', 'Paddy (Common)', 'Maize'],
    procurementTargetLakhMT: 25.0,
    procurementAchievedLakhMT: 21.4
  },
  {
    code: 'CG',
    name: 'Chhattisgarh',
    nameHindi: 'छत्तीसगढ़',
    nameMarathi: 'छत्तीसगढ',
    capital: 'Raipur',
    zone: 'Central',
    primaryCrops: ['Paddy (Common)', 'Paddy (Grade A)', 'Maize'],
    procurementTargetLakhMT: 60.0,
    procurementAchievedLakhMT: 58.7
  }
];

export const MANDI_HUBS: MandiHub[] = [
  // Maharashtra
  {
    id: 'mandi_mh_01',
    name: 'Lasalgaon Mandi (Asia Largest Onion & Grain)',
    stateCode: 'MH',
    stateName: 'Maharashtra',
    district: 'Nashik',
    fciDepot: 'FSD Manmad Depot',
    pincode: '422306',
    phone: '02550-266225',
    email: 'mandi.lasalgaon@fci.gov.in',
    primaryCommodity: 'Soyabean',
    dailyCapacityMT: 2500
  },
  {
    id: 'mandi_mh_02',
    name: 'Baramati APMC Mandi',
    stateCode: 'MH',
    stateName: 'Maharashtra',
    district: 'Pune',
    fciDepot: 'FSD Daund Depot',
    pincode: '413102',
    phone: '02112-222405',
    email: 'mandi.baramati@fci.gov.in',
    primaryCommodity: 'Soyabean',
    dailyCapacityMT: 1800
  },
  {
    id: 'mandi_mh_03',
    name: 'Latur Grain APMC Mandi',
    stateCode: 'MH',
    stateName: 'Maharashtra',
    district: 'Latur',
    fciDepot: 'FSD Latur Depot',
    pincode: '413512',
    phone: '02382-243210',
    email: 'mandi.latur@fci.gov.in',
    primaryCommodity: 'Tur / Arhar',
    dailyCapacityMT: 3200
  },
  {
    id: 'mandi_mh_04',
    name: 'Akola Cotton & Grain Mandi',
    stateCode: 'MH',
    stateName: 'Maharashtra',
    district: 'Akola',
    fciDepot: 'FSD Akola Depot',
    pincode: '444001',
    phone: '0724-2435501',
    email: 'mandi.akola@fci.gov.in',
    primaryCommodity: 'Cotton',
    dailyCapacityMT: 2200
  },

  // Punjab
  {
    id: 'mandi_pb_01',
    name: 'Khanna Mandi (Asia Largest Grain Mandi)',
    stateCode: 'PB',
    stateName: 'Punjab',
    district: 'Ludhiana',
    fciDepot: 'FSD Khanna Depot',
    pincode: '141401',
    phone: '01628-226310',
    email: 'mandi.khanna@fci.gov.in',
    primaryCommodity: 'Wheat',
    dailyCapacityMT: 8500
  },
  {
    id: 'mandi_pb_02',
    name: 'Rajpura Grain Mandi',
    stateCode: 'PB',
    stateName: 'Punjab',
    district: 'Patiala',
    fciDepot: 'FSD Rajpura Depot',
    pincode: '140401',
    phone: '01762-224150',
    email: 'mandi.rajpura@fci.gov.in',
    primaryCommodity: 'Wheat',
    dailyCapacityMT: 4500
  },
  {
    id: 'mandi_pb_03',
    name: 'Kotkapura Mandi',
    stateCode: 'PB',
    stateName: 'Punjab',
    district: 'Faridkot',
    fciDepot: 'FSD Kotkapura Depot',
    pincode: '151204',
    phone: '01635-220088',
    email: 'mandi.kotkapura@fci.gov.in',
    primaryCommodity: 'Paddy (Common)',
    dailyCapacityMT: 3800
  },

  // Haryana
  {
    id: 'mandi_hr_01',
    name: 'Karnal Mandi 01 (Central Demonstration)',
    stateCode: 'HR',
    stateName: 'Haryana',
    district: 'Karnal',
    fciDepot: 'FSD Karnal Depot',
    pincode: '132001',
    phone: '0184-2256712',
    email: 'mandi.karnal@fci.gov.in',
    primaryCommodity: 'Wheat',
    dailyCapacityMT: 5000
  },
  {
    id: 'mandi_hr_02',
    name: 'Kurukshetra Mandi',
    stateCode: 'HR',
    stateName: 'Haryana',
    district: 'Kurukshetra',
    fciDepot: 'FSD Kurukshetra Depot',
    pincode: '136118',
    phone: '01744-238411',
    email: 'mandi.kurukshetra@fci.gov.in',
    primaryCommodity: 'Paddy (Grade A)',
    dailyCapacityMT: 4200
  },
  {
    id: 'mandi_hr_03',
    name: 'Sirsa Grain & Cotton Mandi',
    stateCode: 'HR',
    stateName: 'Haryana',
    district: 'Sirsa',
    fciDepot: 'FSD Sirsa Depot',
    pincode: '125055',
    phone: '01666-220199',
    email: 'mandi.sirsa@fci.gov.in',
    primaryCommodity: 'Mustard',
    dailyCapacityMT: 4000
  },

  // Madhya Pradesh
  {
    id: 'mandi_mp_01',
    name: 'Ujjain Krishi Upaj Mandi',
    stateCode: 'MP',
    stateName: 'Madhya Pradesh',
    district: 'Ujjain',
    fciDepot: 'FSD Ujjain Depot',
    pincode: '456001',
    phone: '0734-2551201',
    email: 'mandi.ujjain@fci.gov.in',
    primaryCommodity: 'Wheat',
    dailyCapacityMT: 4800
  },
  {
    id: 'mandi_mp_02',
    name: 'Indore Chhavani Mandi',
    stateCode: 'MP',
    stateName: 'Madhya Pradesh',
    district: 'Indore',
    fciDepot: 'FSD Indore Depot',
    pincode: '452001',
    phone: '0731-2700511',
    email: 'mandi.indore@fci.gov.in',
    primaryCommodity: 'Soyabean',
    dailyCapacityMT: 5200
  },

  // Rajasthan
  {
    id: 'mandi_rj_01',
    name: 'Bhamashah Mandi Kota',
    stateCode: 'RJ',
    stateName: 'Rajasthan',
    district: 'Kota',
    fciDepot: 'FSD Kota Depot',
    pincode: '324005',
    phone: '0744-2361245',
    email: 'mandi.kota@fci.gov.in',
    primaryCommodity: 'Soyabean',
    dailyCapacityMT: 6000
  },
  {
    id: 'mandi_rj_02',
    name: 'Sri Ganganagar Mandi',
    stateCode: 'RJ',
    stateName: 'Rajasthan',
    district: 'Sri Ganganagar',
    fciDepot: 'FSD Ganganagar Depot',
    pincode: '335001',
    phone: '0154-2470122',
    email: 'mandi.ganganagar@fci.gov.in',
    primaryCommodity: 'Mustard',
    dailyCapacityMT: 4600
  },

  // Gujarat
  {
    id: 'mandi_gj_01',
    name: 'Unjha APMC Mandi (Major Spice & Grain)',
    stateCode: 'GJ',
    stateName: 'Gujarat',
    district: 'Mehsana',
    fciDepot: 'FSD Mehsana Depot',
    pincode: '384170',
    phone: '02767-254112',
    email: 'mandi.unjha@fci.gov.in',
    primaryCommodity: 'Mustard',
    dailyCapacityMT: 4500
  },
  {
    id: 'mandi_gj_02',
    name: 'Gondal APMC Mandi',
    stateCode: 'GJ',
    stateName: 'Gujarat',
    district: 'Rajkot',
    fciDepot: 'FSD Gondal Depot',
    pincode: '360311',
    phone: '02825-220044',
    email: 'mandi.gondal@fci.gov.in',
    primaryCommodity: 'Groundnut',
    dailyCapacityMT: 5500
  },

  // Telangana & Andhra Pradesh
  {
    id: 'mandi_ts_01',
    name: 'Nizamabad Agricultural Market',
    stateCode: 'TS',
    stateName: 'Telangana',
    district: 'Nizamabad',
    fciDepot: 'FSD Nizamabad Depot',
    pincode: '503001',
    phone: '08462-234511',
    email: 'mandi.nizamabad@fci.gov.in',
    primaryCommodity: 'Paddy (Common)',
    dailyCapacityMT: 4200
  },
  {
    id: 'mandi_ap_01',
    name: 'Guntur Mirchi & Grain Yard',
    stateCode: 'AP',
    stateName: 'Andhra Pradesh',
    district: 'Guntur',
    fciDepot: 'FSD Guntur Depot',
    pincode: '522004',
    phone: '0863-2234120',
    email: 'mandi.guntur@fci.gov.in',
    primaryCommodity: 'Cotton',
    dailyCapacityMT: 4800
  },

  // Karnataka & Tamil Nadu
  {
    id: 'mandi_ka_01',
    name: 'APMC Hubli Amargol Yard',
    stateCode: 'KA',
    stateName: 'Karnataka',
    district: 'Dharwad',
    fciDepot: 'FSD Hubli Depot',
    pincode: '580025',
    phone: '0836-2223401',
    email: 'mandi.hubli@fci.gov.in',
    primaryCommodity: 'Maize',
    dailyCapacityMT: 3500
  },
  {
    id: 'mandi_tn_01',
    name: 'Thanjavur Paddy Procurement Center',
    stateCode: 'TN',
    stateName: 'Tamil Nadu',
    district: 'Thanjavur',
    fciDepot: 'FSD Thanjavur Depot',
    pincode: '613001',
    phone: '04362-230114',
    email: 'mandi.thanjavur@fci.gov.in',
    primaryCommodity: 'Paddy (Grade A)',
    dailyCapacityMT: 3000
  },

  // West Bengal & Odisha
  {
    id: 'mandi_wb_01',
    name: 'Burdwan Rice Mandi Yard',
    stateCode: 'WB',
    stateName: 'West Bengal',
    district: 'Purba Bardhaman',
    fciDepot: 'FSD Burdwan Depot',
    pincode: '713101',
    phone: '0342-2661205',
    email: 'mandi.burdwan@fci.gov.in',
    primaryCommodity: 'Paddy (Common)',
    dailyCapacityMT: 4000
  },
  {
    id: 'mandi_od_01',
    name: 'Bargarh Paddy RMC Yard',
    stateCode: 'OD',
    stateName: 'Odisha',
    district: 'Bargarh',
    fciDepot: 'FSD Bargarh Depot',
    pincode: '768028',
    phone: '06646-231144',
    email: 'mandi.bargarh@fci.gov.in',
    primaryCommodity: 'Paddy (Common)',
    dailyCapacityMT: 3800
  },

  // Uttar Pradesh & Bihar
  {
    id: 'mandi_up_01',
    name: 'Hapur Grain Mandi',
    stateCode: 'UP',
    stateName: 'Uttar Pradesh',
    district: 'Hapur',
    fciDepot: 'FSD Hapur Depot',
    pincode: '245101',
    phone: '0122-2301122',
    email: 'mandi.hapur@fci.gov.in',
    primaryCommodity: 'Wheat',
    dailyCapacityMT: 4200
  },
  {
    id: 'mandi_br_01',
    name: 'Gulabbagh Mandi (Purnea Corn Capital)',
    stateCode: 'BR',
    stateName: 'Bihar',
    district: 'Purnea',
    fciDepot: 'FSD Purnea Depot',
    pincode: '854326',
    phone: '06454-242205',
    email: 'mandi.gulabbagh@fci.gov.in',
    primaryCommodity: 'Maize',
    dailyCapacityMT: 5000
  }
];

export const OFFICIAL_MSP_COMMODITIES: MspCommodity[] = [
  {
    id: 'wheat',
    name: 'Wheat',
    nameHindi: 'गेहूँ',
    nameMarathi: 'गहू',
    category: 'Cereal',
    season: 'Rabi',
    mspPerQtl: 2275,
    prevYearMsp: 2125,
    faqMoistureLimit: 12.0,
    standardBagKg: 50
  },
  {
    id: 'paddy_common',
    name: 'Paddy (Common)',
    nameHindi: 'धान (सामान्य)',
    nameMarathi: 'भात / धान (साधारण)',
    category: 'Cereal',
    season: 'Kharif',
    mspPerQtl: 2300,
    prevYearMsp: 2183,
    faqMoistureLimit: 17.0,
    standardBagKg: 50
  },
  {
    id: 'paddy_grade_a',
    name: 'Paddy (Grade A)',
    nameHindi: 'धान (ग्रेड ए)',
    nameMarathi: 'भात / धान (ग्रेड-अ)',
    category: 'Cereal',
    season: 'Kharif',
    mspPerQtl: 2320,
    prevYearMsp: 2203,
    faqMoistureLimit: 17.0,
    standardBagKg: 50
  },
  {
    id: 'maize',
    name: 'Maize / Corn',
    nameHindi: 'मक्का',
    nameMarathi: 'मका',
    category: 'Cereal',
    season: 'Kharif',
    mspPerQtl: 2225,
    prevYearMsp: 2090,
    faqMoistureLimit: 14.0,
    standardBagKg: 50
  },
  {
    id: 'bajra',
    name: 'Bajra (Pearl Millet)',
    nameHindi: 'बाजरा',
    nameMarathi: 'बाजरी',
    category: 'Cereal',
    season: 'Kharif',
    mspPerQtl: 2625,
    prevYearMsp: 2500,
    faqMoistureLimit: 12.0,
    standardBagKg: 50
  },
  {
    id: 'jowar',
    name: 'Jowar (Hybrid)',
    nameHindi: 'ज्वार (हाइब्रिड)',
    nameMarathi: 'ज्वारी (हायब्रीड)',
    category: 'Cereal',
    season: 'Kharif',
    mspPerQtl: 3371,
    prevYearMsp: 3180,
    faqMoistureLimit: 12.0,
    standardBagKg: 50
  },
  {
    id: 'ragi',
    name: 'Ragi (Finger Millet)',
    nameHindi: 'रागी',
    nameMarathi: 'नाचणी / रागी',
    category: 'Cereal',
    season: 'Kharif',
    mspPerQtl: 4290,
    prevYearMsp: 3846,
    faqMoistureLimit: 12.0,
    standardBagKg: 50
  },
  {
    id: 'cotton',
    name: 'Cotton (Medium Staple)',
    nameHindi: 'कपास (मध्यम रेशा)',
    nameMarathi: 'कापूस (मध्यम धागा)',
    category: 'Commercial',
    season: 'Kharif',
    mspPerQtl: 7121,
    prevYearMsp: 6620,
    faqMoistureLimit: 8.0,
    standardBagKg: 100
  },
  {
    id: 'soyabean',
    name: 'Soyabean (Yellow)',
    nameHindi: 'सोयाबीन (पीला)',
    nameMarathi: 'सोयाबीन (पिवळे)',
    category: 'Oilseed',
    season: 'Kharif',
    mspPerQtl: 4892,
    prevYearMsp: 4600,
    faqMoistureLimit: 12.0,
    standardBagKg: 50
  },
  {
    id: 'mustard',
    name: 'Mustard / Rapeseed',
    nameHindi: 'सरसों / राई',
    nameMarathi: 'मोहरी / तोरिया',
    category: 'Oilseed',
    season: 'Rabi',
    mspPerQtl: 5650,
    prevYearMsp: 5450,
    faqMoistureLimit: 8.0,
    standardBagKg: 50
  },
  {
    id: 'groundnut',
    name: 'Groundnut in Shell',
    nameHindi: 'मूंगफली',
    nameMarathi: 'भुईमूग शेंगा',
    category: 'Oilseed',
    season: 'Kharif',
    mspPerQtl: 6783,
    prevYearMsp: 6377,
    faqMoistureLimit: 9.0,
    standardBagKg: 40
  },
  {
    id: 'chana',
    name: 'Gram (Chana)',
    nameHindi: 'चना',
    nameMarathi: 'हरभरा (चना)',
    category: 'Pulse',
    season: 'Rabi',
    mspPerQtl: 5440,
    prevYearMsp: 5335,
    faqMoistureLimit: 10.0,
    standardBagKg: 50
  },
  {
    id: 'moong',
    name: 'Moong (Green Gram)',
    nameHindi: 'मूंग',
    nameMarathi: 'मूग',
    category: 'Pulse',
    season: 'Kharif',
    mspPerQtl: 8682,
    prevYearMsp: 8558,
    faqMoistureLimit: 12.0,
    standardBagKg: 50
  },
  {
    id: 'urad',
    name: 'Urad (Black Gram)',
    nameHindi: 'उड़द',
    nameMarathi: 'उडीद',
    category: 'Pulse',
    season: 'Kharif',
    mspPerQtl: 7400,
    prevYearMsp: 6950,
    faqMoistureLimit: 12.0,
    standardBagKg: 50
  },
  {
    id: 'tur',
    name: 'Tur / Arhar (Red Gram)',
    nameHindi: 'तुअर / अरहर',
    nameMarathi: 'तूर / अरहर',
    category: 'Pulse',
    season: 'Kharif',
    mspPerQtl: 7550,
    prevYearMsp: 7000,
    faqMoistureLimit: 12.0,
    standardBagKg: 50
  },
  {
    id: 'onion',
    name: 'Onion (Price Stabilization Buffer)',
    nameHindi: 'प्याज (मूल्य स्थिरीकरण)',
    nameMarathi: 'कांदा (किंमत स्थिरीकरण योजना)',
    category: 'Commercial',
    season: 'All-Season',
    mspPerQtl: 2410,
    prevYearMsp: 2150,
    faqMoistureLimit: 15.0,
    standardBagKg: 40
  }
];

export const ALL_INDIA_FARMERS: StateFarmer[] = [
  // Maharashtra
  {
    regNo: 'f_mh010001',
    name: 'Pandurang Eknath Patil',
    state: 'Maharashtra',
    district: 'Nashik',
    village: 'Lasalgaon',
    mobile: '9822104523',
    aadhaarLast4: '8841',
    landAcre: 6.5
  },
  {
    regNo: 'f_mh010002',
    name: 'Tukaram Namdev Shinde',
    state: 'Maharashtra',
    district: 'Pune',
    village: 'Malegaon (Baramati)',
    mobile: '9850231144',
    aadhaarLast4: '3312',
    landAcre: 4.2
  },
  {
    regNo: 'f_mh010003',
    name: 'Dnyaneshwar Vitthal Deshmukh',
    state: 'Maharashtra',
    district: 'Latur',
    village: 'Ausa',
    mobile: '9422987123',
    aadhaarLast4: '7109',
    landAcre: 8.0
  },

  // Punjab
  {
    regNo: 'f_pb020001',
    name: 'Balwinder Singh Dhillon',
    state: 'Punjab',
    district: 'Ludhiana',
    village: 'Samrala, Khanna',
    mobile: '9814125678',
    aadhaarLast4: '5542',
    landAcre: 12.0
  },
  {
    regNo: 'f_pb020002',
    name: 'Gurpreet Singh Sandhu',
    state: 'Punjab',
    district: 'Patiala',
    village: 'Ghanaur, Rajpura',
    mobile: '9872345091',
    aadhaarLast4: '1902',
    landAcre: 9.5
  },

  // Haryana (Video tutorial base)
  {
    regNo: 'f_hr070001',
    name: 'Karnal Farmer (Demo)',
    state: 'Haryana',
    district: 'Karnal',
    village: 'A1, A2, Karnal',
    mobile: '3211233213',
    aadhaarLast4: '1234',
    landAcre: 5.0
  },
  {
    regNo: 'f_hr070002',
    name: 'Gurmeet Singh Virk',
    state: 'Haryana',
    district: 'Karnal',
    village: 'Taraori',
    mobile: '9876543210',
    aadhaarLast4: '6651',
    landAcre: 7.2
  },

  // Madhya Pradesh
  {
    regNo: 'f_mp040001',
    name: 'Shivraj Patidar',
    state: 'Madhya Pradesh',
    district: 'Ujjain',
    village: 'Badnagar',
    mobile: '9425091244',
    aadhaarLast4: '4489',
    landAcre: 10.0
  },

  // Gujarat
  {
    regNo: 'f_gj050001',
    name: 'Bharatbhai Kantilal Patel',
    state: 'Gujarat',
    district: 'Mehsana',
    village: 'Unjha',
    mobile: '9825120933',
    aadhaarLast4: '2019',
    landAcre: 8.5
  },

  // Rajasthan
  {
    regNo: 'f_rj060001',
    name: 'Ramkishan Meena',
    state: 'Rajasthan',
    district: 'Kota',
    village: 'Sangod',
    mobile: '9414234011',
    aadhaarLast4: '9920',
    landAcre: 6.0
  },

  // Telangana
  {
    regNo: 'f_ts080001',
    name: 'M. Venkata Reddy',
    state: 'Telangana',
    district: 'Nizamabad',
    village: 'Armoor',
    mobile: '9848123409',
    aadhaarLast4: '3814',
    landAcre: 7.0
  }
];
