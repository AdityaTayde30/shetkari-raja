// Agricultural Master Data & AI Agronomy Recommendation Engine

export interface SeedVariety {
  id: string;
  crop: string;
  varietyName: string;
  company: string;
  category: 'Hybrid' | 'High Yielding Variety (HYV)' | 'Certified Breeder/Foundation';
  durationDays: number; // Days to maturity
  seedRateKgPerAcre: number;
  packageSizeKg: number;
  pricePerKg: number;
  packagePrice: number; // Package retail price
  expectedYieldQtlPerAcre: number;
  suitableSoils: string[];
  suitableSeasons: ('Kharif' | 'Rabi' | 'Zaid')[];
  keyTraits: string[];
  diseaseResistance: string[];
  sowingDepthCm: string;
  spacingCm: string;
}

export interface FertilizerProduct {
  id: string;
  name: string;
  nutrientType: 'Nitrogen' | 'Phosphorus' | 'Potassium' | 'Complex NPK' | 'Water Soluble WSF' | 'Micronutrient' | 'Bio-Fertilizer' | 'Organic';
  grade: string; // e.g. 46% N, 18:46:0, 0:0:60
  company: string;
  packageSize: string; // e.g. "45 kg Bag", "500 ml Bottle"
  packageWeightKg: number;
  subsidizedPricePerUnit: number;
  pricePerKg: number;
  subsidyType: 'Govt. Subsidized (DBT)' | 'Direct FCO Control' | 'Open Market MRP';
  stage: 'Basal (Land Prep)' | 'First Top Dressing (Vegetative)' | 'Second Top Dressing (Branching/Tillering)' | 'Foliar Spray (Flowering/Fruit)';
  applicationMethod: 'Soil Application (Broadcasting)' | 'Soil Application' | 'Side Placement' | 'Foliar Spray' | 'Drip/Fertigation';
  tips: string;
}

export interface SoilProfile {
  type: string;
  label: string;
  characteristics: string;
  fertilityStatus: 'High' | 'Medium' | 'Low';
  dominantRegions: string[];
  npkAdjustment: {
    nitrogenMultiplier: number;
    phosphorusMultiplier: number;
    potashMultiplier: number;
    specialCare: string;
  };
}

export interface AgriCompany {
  id: string;
  name: string;
  type: 'Seed' | 'Fertilizer' | 'Both';
  headquarters: string;
  popularBrands: string[];
  helpline: string;
  certification: string;
}

// -------------------------------------------------------------
// 1. Comprehensive Certified Seed Master Catalog with Exact Prices
// -------------------------------------------------------------
export const CERTIFIED_SEEDS: SeedVariety[] = [
  // ===================== WHEAT (गहू) =====================
  {
    id: 'wh_01',
    crop: 'Wheat',
    varietyName: 'HD-2967 (Pusa Wheat)',
    company: 'National Seeds Corporation (NSC)',
    category: 'High Yielding Variety (HYV)',
    durationDays: 135,
    seedRateKgPerAcre: 40,
    packageSizeKg: 40,
    pricePerKg: 38,
    packagePrice: 1520,
    expectedYieldQtlPerAcre: 22,
    suitableSoils: ['Alluvial Soil', 'Black Soil', 'Clayey Soil'],
    suitableSeasons: ['Rabi'],
    keyTraits: ['High gluten protein', 'Non-lodging bold amber grains', 'Wide adaptability across North & Central India'],
    diseaseResistance: ['Yellow & Brown Rust resistant', 'Karnal bunt tolerant'],
    sowingDepthCm: '4 - 5 cm',
    spacingCm: '20 x 5 cm'
  },
  {
    id: 'wh_02',
    crop: 'Wheat',
    varietyName: 'Shriram Super 303',
    company: 'Shriram Farm Solutions (DCM Shriram)',
    category: 'Hybrid',
    durationDays: 130,
    seedRateKgPerAcre: 40,
    packageSizeKg: 40,
    pricePerKg: 46,
    packagePrice: 1840,
    expectedYieldQtlPerAcre: 24,
    suitableSoils: ['Alluvial Soil', 'Black Soil', 'Sandy Loam'],
    suitableSeasons: ['Rabi'],
    keyTraits: ['High tillering capacity', 'Heat stress tolerant', 'Uniform grain maturity'],
    diseaseResistance: ['Stem and leaf rust resistant'],
    sowingDepthCm: '4 - 5 cm',
    spacingCm: '20 x 5 cm'
  },
  {
    id: 'wh_03',
    crop: 'Wheat',
    varietyName: 'GW-451 (Gujarat Wheat)',
    company: 'Gujarat State Seed Corp (GSSC Gurjari)',
    category: 'High Yielding Variety (HYV)',
    durationDays: 115,
    seedRateKgPerAcre: 42,
    packageSizeKg: 40,
    pricePerKg: 40,
    packagePrice: 1600,
    expectedYieldQtlPerAcre: 20,
    suitableSoils: ['Black Soil', 'Alluvial Soil', 'Laterite Soil'],
    suitableSeasons: ['Rabi'],
    keyTraits: ['Early maturity', 'Excellent chapati making luster', 'Drought tolerant'],
    diseaseResistance: ['Black and brown rust resistant'],
    sowingDepthCm: '5 cm',
    spacingCm: '22 x 5 cm'
  },
  {
    id: 'wh_04',
    crop: 'Wheat',
    varietyName: 'Lokwan (Mahabeej / Mahyco)',
    company: 'Mahabeej (MSCSCL) & Mahyco',
    category: 'High Yielding Variety (HYV)',
    durationDays: 110,
    seedRateKgPerAcre: 40,
    packageSizeKg: 40,
    pricePerKg: 44,
    packagePrice: 1760,
    expectedYieldQtlPerAcre: 19,
    suitableSoils: ['Black Soil', 'Clayey Soil'],
    suitableSeasons: ['Rabi'],
    keyTraits: ['Semi-bold lustrous grain', 'High market premium price in mandis', 'Early harvest'],
    diseaseResistance: ['Foliar blight tolerant'],
    sowingDepthCm: '4 - 5 cm',
    spacingCm: '20 x 5 cm'
  },
  {
    id: 'wh_05',
    crop: 'Wheat',
    varietyName: 'DBW-187 (Karan Vandana)',
    company: 'ICAR-IIWBR / NSC Certified',
    category: 'High Yielding Variety (HYV)',
    durationDays: 125,
    seedRateKgPerAcre: 40,
    packageSizeKg: 40,
    pricePerKg: 42,
    packagePrice: 1680,
    expectedYieldQtlPerAcre: 26,
    suitableSoils: ['Alluvial Soil', 'Black Soil'],
    suitableSeasons: ['Rabi'],
    keyTraits: ['Bio-fortified high iron & zinc', 'Tolerant to terminal heat stress', 'Heavy earheads'],
    diseaseResistance: ['Resistant to wheat blast & stripe rust'],
    sowingDepthCm: '4 - 5 cm',
    spacingCm: '20 x 5 cm'
  },

  // ===================== PADDY / RICE (भात / धान) =====================
  {
    id: 'pd_01',
    crop: 'Paddy / Rice',
    varietyName: 'Pusa Basmati 1509',
    company: 'National Seeds Corporation (NSC)',
    category: 'High Yielding Variety (HYV)',
    durationDays: 115,
    seedRateKgPerAcre: 10,
    packageSizeKg: 10,
    pricePerKg: 95,
    packagePrice: 950,
    expectedYieldQtlPerAcre: 25,
    suitableSoils: ['Clayey Soil', 'Alluvial Soil', 'Black Soil'],
    suitableSeasons: ['Kharif'],
    keyTraits: ['Slender extra-long aromatic grain', 'Saves 33% irrigation water', 'Non-lodging'],
    diseaseResistance: ['Bacterial Leaf Blight (BLB) resistant'],
    sowingDepthCm: '2 - 3 cm (Nursery)',
    spacingCm: '20 x 15 cm'
  },
  {
    id: 'pd_02',
    crop: 'Paddy / Rice',
    varietyName: 'Kaveri KPH-468 (Super Paddy)',
    company: 'Kaveri Seed Company Ltd',
    category: 'Hybrid',
    durationDays: 125,
    seedRateKgPerAcre: 6,
    packageSizeKg: 3,
    pricePerKg: 340,
    packagePrice: 1020,
    expectedYieldQtlPerAcre: 30,
    suitableSoils: ['Clayey Soil', 'Alluvial Soil', 'Red & Yellow Soil'],
    suitableSeasons: ['Kharif'],
    keyTraits: ['Massive tillering (25-30 tillers)', 'Stiff straw prevents lodging', 'High head rice yield'],
    diseaseResistance: ['Blast and Brown Plant Hopper (BPH) tolerant'],
    sowingDepthCm: '2 cm',
    spacingCm: '20 x 15 cm'
  },
  {
    id: 'pd_03',
    crop: 'Paddy / Rice',
    varietyName: 'Arize 6444 Gold',
    company: 'Bayer CropScience',
    category: 'Hybrid',
    durationDays: 135,
    seedRateKgPerAcre: 6,
    packageSizeKg: 3,
    pricePerKg: 390,
    packagePrice: 1170,
    expectedYieldQtlPerAcre: 32,
    suitableSoils: ['Clayey Soil', 'Alluvial Soil'],
    suitableSeasons: ['Kharif'],
    keyTraits: ['India’s most popular hybrid rice', 'High panicle weight', 'Long panicles with dense grain'],
    diseaseResistance: ['BLB and Sheath Blight tolerant'],
    sowingDepthCm: '2 cm',
    spacingCm: '20 x 15 cm'
  },
  {
    id: 'pd_04',
    crop: 'Paddy / Rice',
    varietyName: 'Pioneer 27P31 Hybrid Rice',
    company: 'Corteva Agriscience (Pioneer)',
    category: 'Hybrid',
    durationDays: 130,
    seedRateKgPerAcre: 6,
    packageSizeKg: 3,
    pricePerKg: 380,
    packagePrice: 1140,
    expectedYieldQtlPerAcre: 31,
    suitableSoils: ['Alluvial Soil', 'Clayey Soil', 'Red & Yellow Soil'],
    suitableSeasons: ['Kharif'],
    keyTraits: ['Medium slender grain with high milling recovery', 'Uniform flowering'],
    diseaseResistance: ['Neck blast and gall midge tolerant'],
    sowingDepthCm: '2 cm',
    spacingCm: '20 x 15 cm'
  },
  {
    id: 'pd_05',
    crop: 'Paddy / Rice',
    varietyName: 'BPT-5204 (Samba Mahsuri)',
    company: 'National Seeds Corporation (NSC)',
    category: 'High Yielding Variety (HYV)',
    durationDays: 145,
    seedRateKgPerAcre: 15,
    packageSizeKg: 25,
    pricePerKg: 45,
    packagePrice: 1125,
    expectedYieldQtlPerAcre: 24,
    suitableSoils: ['Clayey Soil', 'Alluvial Soil'],
    suitableSeasons: ['Kharif'],
    keyTraits: ['Fine grain table rice', 'Highest consumer preference in South & Central India'],
    diseaseResistance: ['Bacterial blight tolerant'],
    sowingDepthCm: '2 - 3 cm',
    spacingCm: '20 x 15 cm'
  },

  // ===================== SOYBEAN (सोयाबीन) =====================
  {
    id: 'sb_01',
    crop: 'Soybean',
    varietyName: 'JS-335 (Jawahar)',
    company: 'Mahyco (Maharashtra Hybrid Seeds)',
    category: 'High Yielding Variety (HYV)',
    durationDays: 98,
    seedRateKgPerAcre: 30,
    packageSizeKg: 30,
    pricePerKg: 85,
    packagePrice: 2550,
    expectedYieldQtlPerAcre: 12,
    suitableSoils: ['Black Soil', 'Sandy Loam'],
    suitableSeasons: ['Kharif'],
    keyTraits: ['Pod shattering resistance', 'Good oil content (20.5%)', 'Wide adaptability in Maharashtra & MP'],
    diseaseResistance: ['Collar rot & Yellow Mosaic Virus (YMV) resistant'],
    sowingDepthCm: '3 - 4 cm',
    spacingCm: '45 x 5 cm'
  },
  {
    id: 'sb_02',
    crop: 'Soybean',
    varietyName: 'KDS-726 (Phule Sangam)',
    company: 'MPKV Rahuri / NSC Certified',
    category: 'High Yielding Variety (HYV)',
    durationDays: 105,
    seedRateKgPerAcre: 25,
    packageSizeKg: 25,
    pricePerKg: 95,
    packagePrice: 2375,
    expectedYieldQtlPerAcre: 15,
    suitableSoils: ['Black Soil', 'Clayey Soil', 'Alluvial Soil'],
    suitableSeasons: ['Kharif'],
    keyTraits: ['Record-breaking high yield', 'Dense pod bearing from bottom to top', 'Strong stem'],
    diseaseResistance: ['Stem fly and Rust resistant'],
    sowingDepthCm: '3 - 4 cm',
    spacingCm: '45 x 7 cm'
  },
  {
    id: 'sb_03',
    crop: 'Soybean',
    varietyName: 'JS-9560 (Early Bird)',
    company: 'National Seeds Corporation (NSC)',
    category: 'High Yielding Variety (HYV)',
    durationDays: 85,
    seedRateKgPerAcre: 30,
    packageSizeKg: 30,
    pricePerKg: 88,
    packagePrice: 2640,
    expectedYieldQtlPerAcre: 11,
    suitableSoils: ['Black Soil', 'Sandy Loam'],
    suitableSeasons: ['Kharif'],
    keyTraits: ['Ultra-early maturity (85 days)', 'Allows timely sowing of succeeding Rabi wheat or gram'],
    diseaseResistance: ['Tolerant to charcoal rot'],
    sowingDepthCm: '3 - 4 cm',
    spacingCm: '45 x 5 cm'
  },
  {
    id: 'sb_04',
    crop: 'Soybean',
    varietyName: 'NRC-127 (ICAR Indore)',
    company: 'ICAR-IISR Certified Seeds',
    category: 'High Yielding Variety (HYV)',
    durationDays: 102,
    seedRateKgPerAcre: 25,
    packageSizeKg: 25,
    pricePerKg: 90,
    packagePrice: 2250,
    expectedYieldQtlPerAcre: 13,
    suitableSoils: ['Black Soil', 'Sandy Loam'],
    suitableSeasons: ['Kharif'],
    keyTraits: ['Kunitz trypsin inhibitor-free', 'High digestibility soy food value'],
    diseaseResistance: ['YMV & Charcoal rot resistant'],
    sowingDepthCm: '3 - 4 cm',
    spacingCm: '45 x 5 cm'
  },

  // ===================== COTTON (कापूस / नरमा) =====================
  {
    id: 'ct_01',
    crop: 'Cotton',
    varietyName: 'Bollgard II RCH-659 BGII',
    company: 'Rasi Seeds Pvt Ltd',
    category: 'Hybrid',
    durationDays: 160,
    seedRateKgPerAcre: 1.8, // ~2 packets of 450g each
    packageSizeKg: 0.45,
    pricePerKg: 1895.55,
    packagePrice: 853,
    expectedYieldQtlPerAcre: 14,
    suitableSoils: ['Black Soil', 'Clayey Soil', 'Alluvial Soil'],
    suitableSeasons: ['Kharif'],
    keyTraits: ['Big boll size (5.5 - 6.0 gm)', 'High ginning outturn (36%)', 'Easy picking quality'],
    diseaseResistance: ['Bollworm tolerant (Cry1Ac + Cry2Ab)', 'Sucking pest tolerant'],
    sowingDepthCm: '4 - 5 cm',
    spacingCm: '90 x 60 cm'
  },
  {
    id: 'ct_02',
    crop: 'Cotton',
    varietyName: 'Mahyco MRC-7351 BGII',
    company: 'Mahyco (Maharashtra Hybrid Seeds)',
    category: 'Hybrid',
    durationDays: 155,
    seedRateKgPerAcre: 1.8,
    packageSizeKg: 0.45,
    pricePerKg: 1920,
    packagePrice: 864,
    expectedYieldQtlPerAcre: 13,
    suitableSoils: ['Black Soil', 'Red & Yellow Soil'],
    suitableSeasons: ['Kharif'],
    keyTraits: ['Fluffy bursting', 'Heavy bearing branches', 'Drought endurance in rainfed belts'],
    diseaseResistance: ['Spotted & American Bollworm resistant'],
    sowingDepthCm: '4 - 5 cm',
    spacingCm: '90 x 45 cm'
  },
  {
    id: 'ct_03',
    crop: 'Cotton',
    varietyName: 'Kaveri Jadoo BGII',
    company: 'Kaveri Seed Company Ltd',
    category: 'Hybrid',
    durationDays: 150,
    seedRateKgPerAcre: 1.8,
    packageSizeKg: 0.45,
    pricePerKg: 1880,
    packagePrice: 846,
    expectedYieldQtlPerAcre: 14,
    suitableSoils: ['Black Soil', 'Alluvial Soil'],
    suitableSeasons: ['Kharif'],
    keyTraits: ['Quick rejuvenation after dry spells', 'High fibre tenacity and length'],
    diseaseResistance: ['Bacterial blight and leaf curl virus tolerant'],
    sowingDepthCm: '4 cm',
    spacingCm: '90 x 60 cm'
  },
  {
    id: 'ct_04',
    crop: 'Cotton',
    varietyName: 'Ajeet 155 BGII',
    company: 'Ajeet Seeds Pvt Ltd',
    category: 'Hybrid',
    durationDays: 160,
    seedRateKgPerAcre: 1.8,
    packageSizeKg: 0.45,
    pricePerKg: 1895.55,
    packagePrice: 853,
    expectedYieldQtlPerAcre: 13.5,
    suitableSoils: ['Black Soil', 'Clayey Soil'],
    suitableSeasons: ['Kharif'],
    keyTraits: ['Heavy bearing on sympodial branches', 'Uniform fluffy bolls', 'High lint quality'],
    diseaseResistance: ['Helicoverpa and Spodoptera tolerant'],
    sowingDepthCm: '4 - 5 cm',
    spacingCm: '90 x 60 cm'
  },

  // ===================== MAIZE / CORN (मका) =====================
  {
    id: 'mz_01',
    crop: 'Maize / Corn',
    varietyName: 'Pioneer P3522',
    company: 'Corteva Agriscience (Pioneer)',
    category: 'Hybrid',
    durationDays: 105,
    seedRateKgPerAcre: 8,
    packageSizeKg: 4,
    pricePerKg: 350,
    packagePrice: 1400,
    expectedYieldQtlPerAcre: 32,
    suitableSoils: ['Alluvial Soil', 'Red & Yellow Soil', 'Black Soil', 'Sandy Loam'],
    suitableSeasons: ['Kharif', 'Rabi'],
    keyTraits: ['Thick cylindrical cobs', 'Orange flint kernels', 'High plant stay-green score'],
    diseaseResistance: ['Turcicum leaf blight resistant', 'Downy mildew tolerant'],
    sowingDepthCm: '4 - 5 cm',
    spacingCm: '60 x 20 cm'
  },
  {
    id: 'mz_02',
    crop: 'Maize / Corn',
    varietyName: 'Syngenta NK-6240',
    company: 'Syngenta India Ltd',
    category: 'Hybrid',
    durationDays: 110,
    seedRateKgPerAcre: 8,
    packageSizeKg: 4,
    pricePerKg: 360,
    packagePrice: 1440,
    expectedYieldQtlPerAcre: 34,
    suitableSoils: ['Alluvial Soil', 'Black Soil', 'Clayey Soil'],
    suitableSeasons: ['Kharif', 'Rabi'],
    keyTraits: ['High shelling % (84%)', 'Deep grains with high test weight', 'Strong stalk lodging resistance'],
    diseaseResistance: ['Fall Armyworm tolerant', 'Rust tolerant'],
    sowingDepthCm: '5 cm',
    spacingCm: '60 x 20 cm'
  },
  {
    id: 'mz_03',
    crop: 'Maize / Corn',
    varietyName: 'Dekalb 9108',
    company: 'Bayer CropScience (Dekalb)',
    category: 'Hybrid',
    durationDays: 105,
    seedRateKgPerAcre: 8,
    packageSizeKg: 4,
    pricePerKg: 345,
    packagePrice: 1380,
    expectedYieldQtlPerAcre: 33,
    suitableSoils: ['Alluvial Soil', 'Black Soil'],
    suitableSeasons: ['Kharif', 'Rabi'],
    keyTraits: ['Consistent tip-filling', 'High starch density', 'Drought resilient'],
    diseaseResistance: ['Maydis leaf blight resistant'],
    sowingDepthCm: '4 - 5 cm',
    spacingCm: '60 x 20 cm'
  },

  // ===================== MUSTARD (मोहरी / सरसों) =====================
  {
    id: 'ms_01',
    crop: 'Mustard',
    varietyName: 'Pioneer 45S46 (Mustard Champion)',
    company: 'Corteva Agriscience (Pioneer)',
    category: 'Hybrid',
    durationDays: 125,
    seedRateKgPerAcre: 1.5,
    packageSizeKg: 1,
    pricePerKg: 780,
    packagePrice: 780,
    expectedYieldQtlPerAcre: 12,
    suitableSoils: ['Alluvial Soil', 'Sandy Loam', 'Clayey Soil'],
    suitableSeasons: ['Rabi'],
    keyTraits: ['High oil content (41.5%)', 'Profuse primary & secondary siliqua branches'],
    diseaseResistance: ['White rust and Alternaria blight tolerant'],
    sowingDepthCm: '2 - 3 cm',
    spacingCm: '30 x 10 cm'
  },
  {
    id: 'ms_02',
    crop: 'Mustard',
    varietyName: 'Advanta Coral PAC-437',
    company: 'Advanta Seeds (UPL Ltd)',
    category: 'Hybrid',
    durationDays: 120,
    seedRateKgPerAcre: 1.5,
    packageSizeKg: 1,
    pricePerKg: 820,
    packagePrice: 820,
    expectedYieldQtlPerAcre: 13,
    suitableSoils: ['Alluvial Soil', 'Sandy Loam'],
    suitableSeasons: ['Rabi'],
    keyTraits: ['Early maturity', 'Dense pods with bold seeds', 'High frost resistance'],
    diseaseResistance: ['Downy mildew and aphid attack tolerant'],
    sowingDepthCm: '2 - 3 cm',
    spacingCm: '30 x 10 cm'
  },
  {
    id: 'ms_03',
    crop: 'Mustard',
    varietyName: 'RH-725 (CCS HAU Hisar)',
    company: 'National Seeds Corporation (NSC)',
    category: 'High Yielding Variety (HYV)',
    durationDays: 135,
    seedRateKgPerAcre: 2.0,
    packageSizeKg: 2,
    pricePerKg: 130,
    packagePrice: 260,
    expectedYieldQtlPerAcre: 10.5,
    suitableSoils: ['Alluvial Soil', 'Sandy Loam'],
    suitableSeasons: ['Rabi'],
    keyTraits: ['Affordable certified seed', 'Bold blackish brown seeds', 'Shattering resistant'],
    diseaseResistance: ['White rust tolerant'],
    sowingDepthCm: '2.5 cm',
    spacingCm: '30 x 10 cm'
  },

  // ===================== GRAM / CHICKPEA (हरभरा / चना) =====================
  {
    id: 'gr_01',
    crop: 'Gram / Chickpea',
    varietyName: 'JG-11 (Jawahar Gram)',
    company: 'National Seeds Corporation (NSC)',
    category: 'High Yielding Variety (HYV)',
    durationDays: 100,
    seedRateKgPerAcre: 30,
    packageSizeKg: 30,
    pricePerKg: 88,
    packagePrice: 2640,
    expectedYieldQtlPerAcre: 10,
    suitableSoils: ['Black Soil', 'Alluvial Soil', 'Laterite Soil'],
    suitableSeasons: ['Rabi'],
    keyTraits: ['Desi chickpea with yellowish brown seed', 'Early maturity', 'Wilt resistant'],
    diseaseResistance: ['Fusarium wilt and dry root rot resistant'],
    sowingDepthCm: '6 - 8 cm',
    spacingCm: '30 x 10 cm'
  },
  {
    id: 'gr_02',
    crop: 'Gram / Chickpea',
    varietyName: 'Vijay Phule (Desi Champion)',
    company: 'Mahabeej (MSCSCL)',
    category: 'High Yielding Variety (HYV)',
    durationDays: 105,
    seedRateKgPerAcre: 30,
    packageSizeKg: 30,
    pricePerKg: 90,
    packagePrice: 2700,
    expectedYieldQtlPerAcre: 11,
    suitableSoils: ['Black Soil', 'Clayey Soil'],
    suitableSeasons: ['Rabi'],
    keyTraits: ['Unrivaled drought tolerance', 'Widely preferred for besan flour milling', 'High branch count'],
    diseaseResistance: ['100% Fusarium wilt immune'],
    sowingDepthCm: '6 - 7 cm',
    spacingCm: '30 x 10 cm'
  },
  {
    id: 'gr_03',
    crop: 'Gram / Chickpea',
    varietyName: 'Super Kabuli KAK-2',
    company: 'Ankur Seeds Pvt Ltd',
    category: 'High Yielding Variety (HYV)',
    durationDays: 110,
    seedRateKgPerAcre: 45,
    packageSizeKg: 30,
    pricePerKg: 120,
    packagePrice: 3600,
    expectedYieldQtlPerAcre: 12,
    suitableSoils: ['Black Soil', 'Sandy Loam'],
    suitableSeasons: ['Rabi'],
    keyTraits: ['Bold 400g/1000 grain Kabuli seed', 'Premium export quality price in mandis'],
    diseaseResistance: ['Root rot resistant'],
    sowingDepthCm: '7 cm',
    spacingCm: '35 x 10 cm'
  },

  // ===================== GROUNDNUT (भुईमूग / मूंगफली) =====================
  {
    id: 'gn_01',
    crop: 'Groundnut',
    varietyName: 'TAG-24 (Trombay Akola)',
    company: 'National Seeds Corporation (NSC)',
    category: 'High Yielding Variety (HYV)',
    durationDays: 105,
    seedRateKgPerAcre: 50,
    packageSizeKg: 30,
    pricePerKg: 110,
    packagePrice: 3300,
    expectedYieldQtlPerAcre: 14,
    suitableSoils: ['Sandy Loam', 'Red & Yellow Soil', 'Black Soil'],
    suitableSeasons: ['Kharif', 'Zaid'],
    keyTraits: ['Semi-dwarf bunch type', 'High shelling turnover (74%)', 'Drought tolerant'],
    diseaseResistance: ['Rust and leaf spot tolerant'],
    sowingDepthCm: '5 cm',
    spacingCm: '30 x 10 cm'
  },
  {
    id: 'gn_02',
    crop: 'Groundnut',
    varietyName: 'Kadiri-6 (K-6)',
    company: 'AP State Seeds Development Corp',
    category: 'High Yielding Variety (HYV)',
    durationDays: 100,
    seedRateKgPerAcre: 50,
    packageSizeKg: 30,
    pricePerKg: 105,
    packagePrice: 3150,
    expectedYieldQtlPerAcre: 13.5,
    suitableSoils: ['Red & Yellow Soil', 'Sandy Loam'],
    suitableSeasons: ['Kharif', 'Zaid'],
    keyTraits: ['Early duration Spanish bunch', 'Rose pink kernels with 49% oil content'],
    diseaseResistance: ['Tolerant to peanut bud necrosis'],
    sowingDepthCm: '5 cm',
    spacingCm: '30 x 10 cm'
  },

  // ===================== BAJRA / PEARL MILLET (बाजरी) =====================
  {
    id: 'bj_01',
    crop: 'Bajra / Pearl Millet',
    varietyName: 'Pioneer 86M84',
    company: 'Corteva Agriscience (Pioneer)',
    category: 'Hybrid',
    durationDays: 82,
    seedRateKgPerAcre: 1.8,
    packageSizeKg: 1.5,
    pricePerKg: 420,
    packagePrice: 630,
    expectedYieldQtlPerAcre: 18,
    suitableSoils: ['Sandy Loam', 'Alluvial Soil', 'Red & Yellow Soil'],
    suitableSeasons: ['Kharif', 'Zaid'],
    keyTraits: ['Extra-long dense earhead', 'High grain & green fodder yield', 'Heat resilient in dry belts'],
    diseaseResistance: ['Downy mildew and blast resistant'],
    sowingDepthCm: '2 - 3 cm',
    spacingCm: '45 x 15 cm'
  },
  {
    id: 'bj_02',
    crop: 'Bajra / Pearl Millet',
    varietyName: 'Kaveri Super Boss',
    company: 'Kaveri Seed Company Ltd',
    category: 'Hybrid',
    durationDays: 80,
    seedRateKgPerAcre: 1.8,
    packageSizeKg: 1.5,
    pricePerKg: 390,
    packagePrice: 585,
    expectedYieldQtlPerAcre: 17,
    suitableSoils: ['Sandy Loam', 'Black Soil'],
    suitableSeasons: ['Kharif', 'Zaid'],
    keyTraits: ['Bold pearly grey grains', 'Heavy compact earheads', 'Stays green till harvest'],
    diseaseResistance: ['Downy mildew resistant'],
    sowingDepthCm: '2 - 3 cm',
    spacingCm: '45 x 15 cm'
  },

  // ===================== SUGARCANE (ऊस) =====================
  {
    id: 'sc_01',
    crop: 'Sugarcane',
    varietyName: 'Co-0238 (Karan 4)',
    company: 'State Agro Seed Development Corp',
    category: 'High Yielding Variety (HYV)',
    durationDays: 330,
    seedRateKgPerAcre: 2500, // Sett kg/acre
    packageSizeKg: 100,
    pricePerKg: 4.5,
    packagePrice: 450,
    expectedYieldQtlPerAcre: 420,
    suitableSoils: ['Alluvial Soil', 'Black Soil', 'Clayey Soil'],
    suitableSeasons: ['Rabi', 'Kharif'],
    keyTraits: ['Revolutionary high sucrose sugar content (19%)', 'Tall non-lodging canes'],
    diseaseResistance: ['Red rot resistant'],
    sowingDepthCm: '10 cm furrow',
    spacingCm: '120 x 30 cm'
  },
  {
    id: 'sc_02',
    crop: 'Sugarcane',
    varietyName: 'Co-86032 (Nira / VSI)',
    company: 'Vasantdada Sugar Institute (VSI Pune)',
    category: 'High Yielding Variety (HYV)',
    durationDays: 340,
    seedRateKgPerAcre: 2500,
    packageSizeKg: 100,
    pricePerKg: 4.2,
    packagePrice: 420,
    expectedYieldQtlPerAcre: 450,
    suitableSoils: ['Black Soil', 'Alluvial Soil'],
    suitableSeasons: ['Rabi', 'Kharif'],
    keyTraits: ['Pride of Maharashtra sugar belt', 'Heavy tillering, excellent ratoonability'],
    diseaseResistance: ['Smut and rust resistant'],
    sowingDepthCm: '10 cm furrow',
    spacingCm: '120 x 30 cm'
  },

  // ===================== ONION (कांदा) =====================
  {
    id: 'on_01',
    crop: 'Onion',
    varietyName: 'Panchganga F1 Hybrid Onion',
    company: 'Panchganga Seeds Ltd',
    category: 'Hybrid',
    durationDays: 120,
    seedRateKgPerAcre: 4,
    packageSizeKg: 0.5,
    pricePerKg: 2300,
    packagePrice: 1150,
    expectedYieldQtlPerAcre: 140,
    suitableSoils: ['Sandy Loam', 'Black Soil', 'Alluvial Soil'],
    suitableSeasons: ['Rabi', 'Kharif'],
    keyTraits: ['Uniform dark red globe bulbs', 'High pungency', 'Excellent 5-month storage shelf life'],
    diseaseResistance: ['Purple blotch tolerant'],
    sowingDepthCm: '1 cm',
    spacingCm: '15 x 10 cm'
  },
  {
    id: 'on_02',
    crop: 'Onion',
    varietyName: 'Bhima Super (ICAR-DOGR)',
    company: 'Mahabeej (MSCSCL)',
    category: 'High Yielding Variety (HYV)',
    durationDays: 115,
    seedRateKgPerAcre: 4,
    packageSizeKg: 1,
    pricePerKg: 1650,
    packagePrice: 1650,
    expectedYieldQtlPerAcre: 130,
    suitableSoils: ['Black Soil', 'Sandy Loam'],
    suitableSeasons: ['Kharif', 'Rabi'],
    keyTraits: ['Early maturity', 'No bolting in Kharif', 'Single-centered bulbs'],
    diseaseResistance: ['Thrips damage tolerant'],
    sowingDepthCm: '1 cm',
    spacingCm: '15 x 10 cm'
  }
];

// -------------------------------------------------------------
// 2. Comprehensive Certified Fertilizer Catalog with Exact FCO Prices
// -------------------------------------------------------------
export const FERTILIZER_PRODUCTS: FertilizerProduct[] = [
  // ===================== NITROGENOUS FERTILIZERS =====================
  {
    id: 'fert_urea_01',
    name: 'Kisan Neem Coated Urea (46% N)',
    nutrientType: 'Nitrogen',
    grade: '46% Nitrogen (Neem Coated)',
    company: 'National Fertilizers Limited (NFL)',
    packageSize: '45 kg Bag',
    packageWeightKg: 45,
    subsidizedPricePerUnit: 266.50,
    pricePerKg: 5.92,
    subsidyType: 'Govt. Subsidized (DBT)',
    stage: 'First Top Dressing (Vegetative)',
    applicationMethod: 'Soil Application (Broadcasting)',
    tips: 'Neem coating retards nitrification, ensuring steady slow-release Nitrogen without nitrogenous leaching.'
  },
  {
    id: 'fert_urea_02',
    name: 'Ujjwala Neem Coated Urea 46% N',
    nutrientType: 'Nitrogen',
    grade: '46% Nitrogen',
    company: 'Rashtriya Chemicals & Fertilizers (RCF)',
    packageSize: '45 kg Bag',
    packageWeightKg: 45,
    subsidizedPricePerUnit: 266.50,
    pricePerKg: 5.92,
    subsidyType: 'Govt. Subsidized (DBT)',
    stage: 'First Top Dressing (Vegetative)',
    applicationMethod: 'Soil Application (Broadcasting)',
    tips: 'Apply immediately prior to irrigation or light rain to maximize plant root uptake.'
  },
  {
    id: 'fert_urea_03',
    name: 'IFFCO Neem Coated Urea 46% N',
    nutrientType: 'Nitrogen',
    grade: '46% Nitrogen',
    company: 'Indian Farmers Fertiliser Cooperative (IFFCO)',
    packageSize: '45 kg Bag',
    packageWeightKg: 45,
    subsidizedPricePerUnit: 266.50,
    pricePerKg: 5.92,
    subsidyType: 'Govt. Subsidized (DBT)',
    stage: 'First Top Dressing (Vegetative)',
    applicationMethod: 'Soil Application (Broadcasting)',
    tips: 'Official subsidized price fixed uniformly across India by Dept. of Fertilizers.'
  },
  {
    id: 'fert_nano_u1',
    name: 'IFFCO Nano Urea (Liquid)',
    nutrientType: 'Nitrogen',
    grade: '4% Nanoscale Nitrogen (40,000 ppm)',
    company: 'Indian Farmers Fertiliser Cooperative (IFFCO)',
    packageSize: '500 ml Bottle',
    packageWeightKg: 0.5,
    subsidizedPricePerUnit: 225.00,
    pricePerKg: 450.00,
    subsidyType: 'Direct FCO Control',
    stage: 'First Top Dressing (Vegetative)',
    applicationMethod: 'Foliar Spray',
    tips: '1 bottle (500 ml) replaces 1 full 45 kg bag of conventional urea. Spray with 100-125 liters water per acre.'
  },
  {
    id: 'fert_as_01',
    name: 'Sardar Ammonium Sulphate',
    nutrientType: 'Nitrogen',
    grade: '20.6% N : 24% Sulphur',
    company: 'Gujarat State Fertilizers & Chemicals (GSFC)',
    packageSize: '50 kg Bag',
    packageWeightKg: 50,
    subsidizedPricePerUnit: 980.00,
    pricePerKg: 19.60,
    subsidyType: 'Govt. Subsidized (DBT)',
    stage: 'First Top Dressing (Vegetative)',
    applicationMethod: 'Soil Application (Broadcasting)',
    tips: 'Excellent dual source of ammoniacal Nitrogen and readily available Sulphur for oilseeds, sugarcane, and tea.'
  },

  // ===================== PHOSPHATIC FERTILIZERS =====================
  {
    id: 'fert_dap_01',
    name: 'Gromor DAP (Di-Ammonium Phosphate)',
    nutrientType: 'Phosphorus',
    grade: '18% N : 46% P₂O₅ : 0% K',
    company: 'Coromandel International Ltd',
    packageSize: '50 kg Bag',
    packageWeightKg: 50,
    subsidizedPricePerUnit: 1350.00,
    pricePerKg: 27.00,
    subsidyType: 'Govt. Subsidized (DBT)',
    stage: 'Basal (Land Prep)',
    applicationMethod: 'Soil Application (Broadcasting)',
    tips: 'Apply 100% of DAP during final land preparation before seed sowing to support early root elongation.'
  },
  {
    id: 'fert_dap_02',
    name: 'IFFCO DAP 18:46:0',
    nutrientType: 'Phosphorus',
    grade: '18% N : 46% P₂O₅',
    company: 'Indian Farmers Fertiliser Cooperative (IFFCO)',
    packageSize: '50 kg Bag',
    packageWeightKg: 50,
    subsidizedPricePerUnit: 1350.00,
    pricePerKg: 27.00,
    subsidyType: 'Govt. Subsidized (DBT)',
    stage: 'Basal (Land Prep)',
    applicationMethod: 'Soil Application (Broadcasting)',
    tips: 'Ensure DAP is placed 5 cm away and 5 cm below the seed line to prevent seedling fertilizer scorch.'
  },
  {
    id: 'fert_dap_03',
    name: 'Chambal Uttam DAP 18:46:0',
    nutrientType: 'Phosphorus',
    grade: '18% N : 46% P₂O₅',
    company: 'Chambal Fertilisers and Chemicals',
    packageSize: '50 kg Bag',
    packageWeightKg: 50,
    subsidizedPricePerUnit: 1350.00,
    pricePerKg: 27.00,
    subsidyType: 'Govt. Subsidized (DBT)',
    stage: 'Basal (Land Prep)',
    applicationMethod: 'Soil Application (Broadcasting)',
    tips: 'High water-soluble phosphorus content stimulates vigorous root branching.'
  },
  {
    id: 'fert_nano_dap1',
    name: 'IFFCO Nano DAP (Liquid)',
    nutrientType: 'Phosphorus',
    grade: '8% N : 16% P₂O₅ (Nanoscale)',
    company: 'Indian Farmers Fertiliser Cooperative (IFFCO)',
    packageSize: '500 ml Bottle',
    packageWeightKg: 0.5,
    subsidizedPricePerUnit: 600.00,
    pricePerKg: 1200.00,
    subsidyType: 'Direct FCO Control',
    stage: 'Second Top Dressing (Branching/Tillering)',
    applicationMethod: 'Foliar Spray',
    tips: 'Fast absorption through leaf stomata. Boosts flower retention and increases seed count per earhead.'
  },
  {
    id: 'fert_ssp_01',
    name: 'Sardar Single Super Phosphate (SSP) + Zinc',
    nutrientType: 'Phosphorus',
    grade: '16% P₂O₅ : 11% Sulphur : 0.5% Zn',
    company: 'Gujarat State Fertilizers & Chemicals (GSFC)',
    packageSize: '50 kg Bag',
    packageWeightKg: 50,
    subsidizedPricePerUnit: 480.00,
    pricePerKg: 9.60,
    subsidyType: 'Govt. Subsidized (DBT)',
    stage: 'Basal (Land Prep)',
    applicationMethod: 'Soil Application (Broadcasting)',
    tips: 'Economical choice for oilseeds & pulses (Mustard, Soybean, Groundnut) that thrive on Phosphorus & Sulphur.'
  },
  {
    id: 'fert_ssp_02',
    name: 'Coromandel Gromor SSP Granular',
    nutrientType: 'Phosphorus',
    grade: '16% P₂O₅ : 11% Sulphur',
    company: 'Coromandel International Ltd',
    packageSize: '50 kg Bag',
    packageWeightKg: 50,
    subsidizedPricePerUnit: 490.00,
    pricePerKg: 9.80,
    subsidyType: 'Govt. Subsidized (DBT)',
    stage: 'Basal (Land Prep)',
    applicationMethod: 'Soil Application (Broadcasting)',
    tips: 'Granular formulation allows uniform broadcasting without dust loss.'
  },

  // ===================== POTASSIC FERTILIZERS =====================
  {
    id: 'fert_mop_01',
    name: 'Mahadhan Muriate of Potash (MOP)',
    nutrientType: 'Potassium',
    grade: '0% N : 0% P : 60% K₂O',
    company: 'Deepak Fertilisers & Petrochemicals',
    packageSize: '50 kg Bag',
    packageWeightKg: 50,
    subsidizedPricePerUnit: 1650.00,
    pricePerKg: 33.00,
    subsidyType: 'Govt. Subsidized (DBT)',
    stage: 'Basal (Land Prep)',
    applicationMethod: 'Soil Application (Broadcasting)',
    tips: 'Potash fortifies cell walls, increases lodging resistance, and boosts grain filling test weight.'
  },
  {
    id: 'fert_mop_02',
    name: 'IFFCO MOP 60% K₂O',
    nutrientType: 'Potassium',
    grade: '0% N : 0% P : 60% K₂O',
    company: 'Indian Farmers Fertiliser Cooperative (IFFCO)',
    packageSize: '50 kg Bag',
    packageWeightKg: 50,
    subsidizedPricePerUnit: 1650.00,
    pricePerKg: 33.00,
    subsidyType: 'Govt. Subsidized (DBT)',
    stage: 'Basal (Land Prep)',
    applicationMethod: 'Soil Application (Broadcasting)',
    tips: 'Direct import through cooperative network with guaranteed purity standards.'
  },
  {
    id: 'fert_sop_01',
    name: 'YaraMila SOP (Sulphate of Potash)',
    nutrientType: 'Potassium',
    grade: '0% N : 0% P : 50% K₂O : 17.5% S (Chloride Free)',
    company: 'Yara Fertilizers India',
    packageSize: '25 kg Bag',
    packageWeightKg: 25,
    subsidizedPricePerUnit: 2100.00,
    pricePerKg: 84.00,
    subsidyType: 'Open Market MRP',
    stage: 'Basal (Land Prep)',
    applicationMethod: 'Drip/Fertigation',
    tips: 'Chloride-free premium potash, vital for sensitive crops like grapes, tobacco, potato, and spices.'
  },

  // ===================== COMPLEX NPK FERTILIZERS =====================
  {
    id: 'fert_npk_01',
    name: 'Gromor NPK 10:26:26',
    nutrientType: 'Complex NPK',
    grade: '10% N : 26% P₂O₅ : 26% K₂O',
    company: 'Coromandel International Ltd',
    packageSize: '50 kg Bag',
    packageWeightKg: 50,
    subsidizedPricePerUnit: 1470.00,
    pricePerKg: 29.40,
    subsidyType: 'Govt. Subsidized (DBT)',
    stage: 'Basal (Land Prep)',
    applicationMethod: 'Soil Application (Broadcasting)',
    tips: 'Balanced starter fertilizer especially effective on cotton, sugarcane, and potato fields.'
  },
  {
    id: 'fert_npk_02',
    name: 'IFFCO NPK 12:32:16',
    nutrientType: 'Complex NPK',
    grade: '12% N : 32% P₂O₅ : 16% K₂O',
    company: 'Indian Farmers Fertiliser Cooperative (IFFCO)',
    packageSize: '50 kg Bag',
    packageWeightKg: 50,
    subsidizedPricePerUnit: 1470.00,
    pricePerKg: 29.40,
    subsidyType: 'Govt. Subsidized (DBT)',
    stage: 'Basal (Land Prep)',
    applicationMethod: 'Soil Application (Broadcasting)',
    tips: 'Favored basal starter in wheat and maize belts, delivering rapid phosphorus push.'
  },
  {
    id: 'fert_npk_03',
    name: 'Mahadhan Smartek 24:24:0',
    nutrientType: 'Complex NPK',
    grade: '24% N : 24% P₂O₅',
    company: 'Deepak Fertilisers & Petrochemicals',
    packageSize: '50 kg Bag',
    packageWeightKg: 50,
    subsidizedPricePerUnit: 1550.00,
    pricePerKg: 31.00,
    subsidyType: 'Govt. Subsidized (DBT)',
    stage: 'Basal (Land Prep)',
    applicationMethod: 'Soil Application',
    tips: 'Enhanced efficiency formulation with specialized nutrient release coating.'
  },
  {
    id: 'fert_npk_04',
    name: 'Suphala 15:15:15 Complex',
    nutrientType: 'Complex NPK',
    grade: '15% N : 15% P₂O₅ : 15% K₂O',
    company: 'Rashtriya Chemicals & Fertilizers (RCF)',
    packageSize: '50 kg Bag',
    packageWeightKg: 50,
    subsidizedPricePerUnit: 1420.00,
    pricePerKg: 28.40,
    subsidyType: 'Govt. Subsidized (DBT)',
    stage: 'Basal (Land Prep)',
    applicationMethod: 'Soil Application (Broadcasting)',
    tips: 'Contains both nitrate and ammoniacal nitrogen, boosting instant root vigor.'
  },
  {
    id: 'fert_npk_05',
    name: 'Gromor 20:20:0:13 Ammonium Phosphate Sulphate',
    nutrientType: 'Complex NPK',
    grade: '20% N : 20% P₂O₅ : 0% K : 13% Sulphur',
    company: 'Coromandel International Ltd',
    packageSize: '50 kg Bag',
    packageWeightKg: 50,
    subsidizedPricePerUnit: 1280.00,
    pricePerKg: 25.60,
    subsidyType: 'Govt. Subsidized (DBT)',
    stage: 'Basal (Land Prep)',
    applicationMethod: 'Soil Application',
    tips: 'High sulfur content accelerates protein and oil synthesis in pulses and oilseeds.'
  },

  // ===================== 100% WATER SOLUBLE FERTILIZERS (WSF) =====================
  {
    id: 'fert_foliar_npk',
    name: 'Paras 19:19:19 100% Water Soluble NPK',
    nutrientType: 'Water Soluble WSF',
    grade: '19-19-19 (WSF)',
    company: 'Tata Chemicals / Paras',
    packageSize: '1 kg Pouch',
    packageWeightKg: 1,
    subsidizedPricePerUnit: 180.00,
    pricePerKg: 180.00,
    subsidyType: 'Direct FCO Control',
    stage: 'Foliar Spray (Flowering/Fruit)',
    applicationMethod: 'Foliar Spray',
    tips: 'Spray at early flowering (5g/L water). Provides rapid nutrient shock-proof greening and fruit set.'
  },
  {
    id: 'fert_wsf_02',
    name: 'Mahadhan 00:52:34 MKP (Mono Potassium Phosphate)',
    nutrientType: 'Water Soluble WSF',
    grade: '0% N : 52% P₂O₅ : 34% K₂O',
    company: 'Deepak Fertilisers & Petrochemicals',
    packageSize: '1 kg Pouch',
    packageWeightKg: 1,
    subsidizedPricePerUnit: 240.00,
    pricePerKg: 240.00,
    subsidyType: 'Direct FCO Control',
    stage: 'Foliar Spray (Flowering/Fruit)',
    applicationMethod: 'Foliar Spray',
    tips: 'Controls excessive vegetative flush, induces profuse flowering, and expands fruit size.'
  },
  {
    id: 'fert_wsf_03',
    name: 'Paras 13:00:45 Potassium Nitrate (Multi-K)',
    nutrientType: 'Water Soluble WSF',
    grade: '13% N : 0% P : 45% K₂O',
    company: 'Tata Chemicals / Paras',
    packageSize: '1 kg Pouch',
    packageWeightKg: 1,
    subsidizedPricePerUnit: 220.00,
    pricePerKg: 220.00,
    subsidyType: 'Direct FCO Control',
    stage: 'Foliar Spray (Flowering/Fruit)',
    applicationMethod: 'Foliar Spray',
    tips: 'Spray during grain filling / boll development to maximize test weight and luster.'
  },
  {
    id: 'fert_wsf_04',
    name: 'YaraLiva Calcium Nitrate',
    nutrientType: 'Water Soluble WSF',
    grade: '15.5% N : 18.8% Water Soluble Calcium',
    company: 'Yara Fertilizers India',
    packageSize: '1 kg Pouch',
    packageWeightKg: 1,
    subsidizedPricePerUnit: 160.00,
    pricePerKg: 160.00,
    subsidyType: 'Direct FCO Control',
    stage: 'Second Top Dressing (Branching/Tillering)',
    applicationMethod: 'Drip/Fertigation',
    tips: 'Prevents blossom end rot in tomato and strengthens cell wall firmness across fruits.'
  },

  // ===================== MICRONUTRIENTS =====================
  {
    id: 'fert_zn_01',
    name: 'Uttam Zinc Sulphate (Heptahydrate 21%)',
    nutrientType: 'Micronutrient',
    grade: '21% Zinc : 10% Sulphur',
    company: 'Chambal Fertilisers and Chemicals',
    packageSize: '10 kg Bag',
    packageWeightKg: 10,
    subsidizedPricePerUnit: 480.00,
    pricePerKg: 48.00,
    subsidyType: 'Direct FCO Control',
    stage: 'First Top Dressing (Vegetative)',
    applicationMethod: 'Soil Application (Broadcasting)',
    tips: 'Crucial for correcting "Khaira" disease in paddy and interveinal chlorosis in maize and wheat.'
  },
  {
    id: 'fert_zn_02',
    name: 'Mahadhan Chelated Zinc 12% EDTA',
    nutrientType: 'Micronutrient',
    grade: '12% Chelated Zinc (EDTA)',
    company: 'Deepak Fertilisers & Petrochemicals',
    packageSize: '500 g Pack',
    packageWeightKg: 0.5,
    subsidizedPricePerUnit: 320.00,
    pricePerKg: 640.00,
    subsidyType: 'Direct FCO Control',
    stage: 'Foliar Spray (Flowering/Fruit)',
    applicationMethod: 'Foliar Spray',
    tips: '100% chelated form is not fixed by alkaline soil; rapid 2-hour leaf absorption.'
  },
  {
    id: 'fert_boron_01',
    name: 'YaraMila Boron 20%',
    nutrientType: 'Micronutrient',
    grade: '20% Soluble Boron (Disodium Octaborate)',
    company: 'Yara Fertilizers India',
    packageSize: '250 g Pouch',
    packageWeightKg: 0.25,
    subsidizedPricePerUnit: 220.00,
    pricePerKg: 880.00,
    subsidyType: 'Direct FCO Control',
    stage: 'Foliar Spray (Flowering/Fruit)',
    applicationMethod: 'Foliar Spray',
    tips: 'Prevents pollen sterility in wheat, mustard, and soybean. Guarantees plump grain filling.'
  },
  {
    id: 'fert_sulfur_01',
    name: 'Mahadhan Bensulf 90% Elemental Sulphur (Pastille)',
    nutrientType: 'Micronutrient',
    grade: '90% Elemental Sulphur',
    company: 'Deepak Fertilisers & Petrochemicals',
    packageSize: '10 kg Bag',
    packageWeightKg: 10,
    subsidizedPricePerUnit: 850.00,
    pricePerKg: 85.00,
    subsidyType: 'Direct FCO Control',
    stage: 'Basal (Land Prep)',
    applicationMethod: 'Soil Application',
    tips: 'Increases oil content by 2.5% in mustard and soybean; lowers alkaline soil pH.'
  },

  // ===================== BIO-FERTILIZERS & ORGANIC INPUTS =====================
  {
    id: 'fert_org_01',
    name: 'IFFCO Sagarika Liquid Seaweed Bio-Stimulant',
    nutrientType: 'Bio-Fertilizer',
    grade: 'Red Seaweed Extract (Kappaphycus Alvarezii) + Auxins/Cytokinins',
    company: 'Indian Farmers Fertiliser Cooperative (IFFCO)',
    packageSize: '500 ml Bottle',
    packageWeightKg: 0.5,
    subsidizedPricePerUnit: 260.00,
    pricePerKg: 520.00,
    subsidyType: 'Direct FCO Control',
    stage: 'Foliar Spray (Flowering/Fruit)',
    applicationMethod: 'Foliar Spray',
    tips: 'Natural bio-stimulant extracted from coastal seaweeds. Induces massive root branching and drought resilience.'
  },
  {
    id: 'fert_org_02',
    name: 'IFFCO Sagarika Granules (Z+)',
    nutrientType: 'Bio-Fertilizer',
    grade: 'Seaweed Extract coated on bentonite clay',
    company: 'Indian Farmers Fertiliser Cooperative (IFFCO)',
    packageSize: '10 kg Bucket',
    packageWeightKg: 10,
    subsidizedPricePerUnit: 450.00,
    pricePerKg: 45.00,
    subsidyType: 'Direct FCO Control',
    stage: 'Basal (Land Prep)',
    applicationMethod: 'Soil Application (Broadcasting)',
    tips: 'Rejuvenates soil microbial activity and enhances nutrient availability in root rhizosphere.'
  },
  {
    id: 'fert_org_03',
    name: 'Kisan Bio-Fertilizer Rhizobium Culture',
    nutrientType: 'Bio-Fertilizer',
    grade: 'Rhizobium Leguminosarum Carrier Culture',
    company: 'National Fertilizers Limited (NFL)',
    packageSize: '250 g Packet',
    packageWeightKg: 0.25,
    subsidizedPricePerUnit: 45.00,
    pricePerKg: 180.00,
    subsidyType: 'Govt. Subsidized (DBT)',
    stage: 'Basal (Land Prep)',
    applicationMethod: 'Soil Application (Broadcasting)',
    tips: 'Seed treatment for pulses (Soybean, Gram, Groundnut). Fixes 25-30 kg atmospheric Nitrogen/acre naturally.'
  },
  {
    id: 'fert_org_04',
    name: 'Pure Neem Seed Cake Powder (100% Organic)',
    nutrientType: 'Organic',
    grade: '5% N : 1% P : 1.5% K + Azadirachtin',
    company: 'Godrej Agrovet Ltd',
    packageSize: '25 kg Bag',
    packageWeightKg: 25,
    subsidizedPricePerUnit: 650.00,
    pricePerKg: 26.00,
    subsidyType: 'Open Market MRP',
    stage: 'Basal (Land Prep)',
    applicationMethod: 'Soil Application (Broadcasting)',
    tips: 'Dual action: supplies balanced organic nutrients and naturally kills soil-dwelling termites and root grubs.'
  }
];

// -------------------------------------------------------------
// 3. Indian Soil Profiles & Characteristic Adjustments
// -------------------------------------------------------------
export const SOIL_PROFILES: SoilProfile[] = [
  {
    type: 'Black Soil',
    label: 'काळी जमीन (Black Cotton Soil / Regur)',
    characteristics: 'High moisture retention, high clay content, rich in Calcium, Carbonates, Potassium & Magnesium. Deficient in Nitrogen & Phosphorus.',
    fertilityStatus: 'High',
    dominantRegions: ['Maharashtra', 'Madhya Pradesh', 'Gujarat', 'Northern Karnataka'],
    npkAdjustment: {
      nitrogenMultiplier: 1.1,
      phosphorusMultiplier: 1.15,
      potashMultiplier: 0.8,
      specialCare: 'Avoid over-irrigation during monsoon; ensure deep drainage furrows to prevent waterlogging.'
    }
  },
  {
    type: 'Alluvial Soil',
    label: 'गाळाची जमीन (Alluvial Loam)',
    characteristics: 'Highly fertile deposition soil, balanced porosity, rich in potash and lime. Low to medium in Nitrogen and organic humus.',
    fertilityStatus: 'High',
    dominantRegions: ['Punjab', 'Haryana', 'Uttar Pradesh', 'Bihar', 'West Bengal'],
    npkAdjustment: {
      nitrogenMultiplier: 1.0,
      phosphorusMultiplier: 1.0,
      potashMultiplier: 1.0,
      specialCare: 'Ideal for wheat, paddy, and sugarcane; supplement with Zinc and organic manure.'
    }
  },
  {
    type: 'Red & Yellow Soil',
    label: 'तांबडी जमीन (Red / Yellow Soil)',
    characteristics: 'Porous, friable structure from crystalline rocks. Low moisture retention, acidic to neutral pH, low in Nitrogen, Phosphorus & Humus.',
    fertilityStatus: 'Medium',
    dominantRegions: ['Tamil Nadu', 'Telangana', 'Andhra Pradesh', 'Odisha', 'Chhattisgarh'],
    npkAdjustment: {
      nitrogenMultiplier: 1.15,
      phosphorusMultiplier: 1.2,
      potashMultiplier: 1.0,
      specialCare: 'Requires frequent light irrigations and split fertilizer applications to avoid leaching.'
    }
  },
  {
    type: 'Sandy Loam',
    label: 'वाळूमिश्रित पोयटा (Sandy / Loamy Soil)',
    characteristics: 'High aeration and rapid water percolation. Prone to fast nutrient leaching and low nutrient reserves.',
    fertilityStatus: 'Low',
    dominantRegions: ['Rajasthan', 'South-West Haryana', 'Coastal belts'],
    npkAdjustment: {
      nitrogenMultiplier: 1.25,
      phosphorusMultiplier: 1.1,
      potashMultiplier: 1.15,
      specialCare: 'Split Nitrogen into 3 to 4 smaller doses. Drip fertigation or foliar sprays yield 35% higher efficiency.'
    }
  },
  {
    type: 'Clayey Soil',
    label: 'चिकणमाती (Heavy Clay Soil)',
    characteristics: 'Heavy texture, high nutrient holding capacity, slow drainage. High risk of soil crusting when dry.',
    fertilityStatus: 'Medium',
    dominantRegions: ['Coastal plains', 'River deltas', 'Eastern India'],
    npkAdjustment: {
      nitrogenMultiplier: 0.95,
      phosphorusMultiplier: 1.1,
      potashMultiplier: 0.9,
      specialCare: 'Add Gypsum or organic compost to improve soil friability and aeration.'
    }
  },
  {
    type: 'Laterite Soil',
    label: 'जांभी जमीन (Laterite Soil)',
    characteristics: 'Intensely leached soil in high rainfall zones. Acidic pH (5.0 - 6.2), low in Phosphorus and Potassium.',
    fertilityStatus: 'Low',
    dominantRegions: ['Western Ghats', 'Konkan Maharashtra', 'Kerala', 'Assam hills'],
    npkAdjustment: {
      nitrogenMultiplier: 1.15,
      phosphorusMultiplier: 1.3,
      potashMultiplier: 1.2,
      specialCare: 'Apply Agricultural Lime (500 kg/acre) once in 3 years to correct acidity and free up fixed Phosphorus.'
    }
  }
];

// -------------------------------------------------------------
// 4. Authorized Seed & Fertilizer Manufacturer Directory
// -------------------------------------------------------------
export const AGRI_COMPANIES: AgriCompany[] = [
  {
    id: 'comp_iffco',
    name: 'Indian Farmers Fertiliser Cooperative (IFFCO)',
    type: 'Fertilizer',
    headquarters: 'New Delhi, India',
    popularBrands: ['IFFCO Nano Urea', 'IFFCO Nano DAP', 'IFFCO DAP 18:46:0', 'IFFCO Sagarika Organic Bio-Stimulant'],
    helpline: '1800-103-1967 (Toll Free)',
    certification: 'Govt of India Multi-State Cooperative • ICAR Certified Nano-Biotechnology'
  },
  {
    id: 'comp_coromandel',
    name: 'Coromandel International Ltd (Murugappa Group)',
    type: 'Fertilizer',
    headquarters: 'Secunderabad, Telangana',
    popularBrands: ['Gromor 28:28:0', 'Gromor DAP 18:46:0', 'Gromor 10:26:26', 'Gromor 14:35:14'],
    helpline: '1800-425-2828',
    certification: 'ISO 9001:2015 • Certified Fertilizer Control Order (FCO) Compliant'
  },
  {
    id: 'comp_nsc',
    name: 'National Seeds Corporation (NSC) Ltd',
    type: 'Seed',
    headquarters: 'Pusa Complex, New Delhi',
    popularBrands: ['NSC Pusa Wheat HD-2967', 'NSC Basmati Rice 1509', 'NSC KDS-726 Soybean', 'NSC Chickpea JG-11'],
    helpline: '011-25842267',
    certification: 'Min. of Agriculture & Farmers Welfare, Govt of India (Schedule A PSU)'
  },
  {
    id: 'comp_mahyco',
    name: 'Mahyco (Maharashtra Hybrid Seeds Co. Ltd)',
    type: 'Seed',
    headquarters: 'Jalna, Maharashtra',
    popularBrands: ['Mahyco MRC-7351 BGII Cotton', 'Mahyco JS-335 Soybean', 'Mahyco Hybrid Bajra MBH-149'],
    helpline: '02482-262200',
    certification: 'India Pioneer in Hybrid Cotton • DSIR Recognized R&D'
  },
  {
    id: 'comp_kaveri',
    name: 'Kaveri Seed Company Ltd',
    type: 'Seed',
    headquarters: 'Secunderabad, Telangana',
    popularBrands: ['Kaveri KPH-468 Super Paddy', 'Kaveri Jadoo BGII Cotton', 'Kaveri KMH-218 Maize'],
    helpline: '1800-425-4499',
    certification: 'ISTA (International Seed Testing Association) Accredited'
  },
  {
    id: 'comp_bayer',
    name: 'Bayer CropScience India Ltd',
    type: 'Both',
    headquarters: 'Thane / Mumbai, Maharashtra',
    popularBrands: ['Arize 6444 Gold Hybrid Rice', 'Dekalb Maize', 'Decis', 'Confidor', 'Nativo Fungicide'],
    helpline: '1800-120-4049',
    certification: 'Global Agro-Chemical & Seed Biotech Standard'
  },
  {
    id: 'comp_corteva',
    name: 'Corteva Agriscience (Pioneer Seeds)',
    type: 'Seed',
    headquarters: 'Hyderabad, Telangana',
    popularBrands: ['Pioneer P3522 Maize', 'Pioneer 45S46 Mustard', 'Pioneer 86M84 Bajra', 'Pioneer 27P31 Paddy'],
    helpline: '1800-103-3456',
    certification: 'World Leader in Hybrid Corn, Mustard, & High-Tech Paddy'
  },
  {
    id: 'comp_rasi',
    name: 'Rasi Seeds Pvt Ltd',
    type: 'Seed',
    headquarters: 'Attur, Salem, Tamil Nadu',
    popularBrands: ['Rasi RCH-659 BGII Cotton', 'Rasi RCH-779 BGII', 'Rasi Hybrid Paddy 4001'],
    helpline: '04282-241052',
    certification: 'Premier Bt Cotton Pioneer in Peninsular & Central India'
  },
  {
    id: 'comp_nfl',
    name: 'National Fertilizers Limited (NFL Kisan)',
    type: 'Fertilizer',
    headquarters: 'Noida, Uttar Pradesh',
    popularBrands: ['Kisan Neem Coated Urea', 'Kisan Bio-Fertilizers (Rhizobium & Azotobacter)'],
    helpline: '1800-180-1551',
    certification: 'Govt of India Mini-Ratna PSU'
  },
  {
    id: 'comp_deepak',
    name: 'Deepak Fertilisers & Petrochemicals (Mahadhan)',
    type: 'Fertilizer',
    headquarters: 'Pune, Maharashtra',
    popularBrands: ['Mahadhan Smartek 24:24:0', 'Mahadhan MOP Potash', 'Mahadhan Bensulf 90% Sulphur', 'Mahadhan WSF 19:19:19'],
    helpline: '1800-267-0999',
    certification: 'India’s Leading Smart Yield Enhanced Efficiency Fertilizer Maker'
  },
  {
    id: 'comp_chambal',
    name: 'Chambal Fertilisers and Chemicals Ltd (Uttam)',
    type: 'Fertilizer',
    headquarters: 'Kota, Rajasthan',
    popularBrands: ['Uttam Urea', 'Uttam DAP', 'Uttam Zinc Sulphate', 'Uttam MOP'],
    helpline: '1800-180-6003',
    certification: 'Major North & Central India Fertilizer Producer'
  },
  {
    id: 'comp_gsfc',
    name: 'Gujarat State Fertilizers & Chemicals (GSFC Sardar)',
    type: 'Fertilizer',
    headquarters: 'Vadodara, Gujarat',
    popularBrands: ['Sardar Urea', 'Sardar DAP', 'Sardar SSP', 'Sardar Ammonium Sulphate'],
    helpline: '1800-233-0005',
    certification: 'State of Gujarat Government Enterprise'
  }
];

// -------------------------------------------------------------
// 5. Algorithmic Agronomy Recommendation Engine
// -------------------------------------------------------------
export interface AdvisoryInput {
  crop: string;
  soilType: string;
  fieldSizeAcres: number;
  season: 'Kharif' | 'Rabi' | 'Zaid';
  state: string;
  district: string;
  availableBudget: number;
  selectedVarietyId?: string;
}

export interface FertilizerScheduleItem {
  stageName: string;
  daysAfterSowing: string;
  productName: string;
  companyName: string;
  quantityBagsOrBottles: number;
  unitType: 'Bags (45-50 kg)' | 'Bottles (500 ml)' | 'kg' | 'Pouches (1 kg)';
  estimatedCost: number;
  applicationMethod: string;
  actionInstructions: string;
}

export interface FarmingMilestone {
  dayRange: string;
  stageTitle: string;
  focus: string;
  instructions: string[];
  irrigationNotice: string;
  weatherRiskAlert: string;
}

export interface AgronomicRecommendation {
  crop: string;
  variety: SeedVariety;
  alternativeVarieties: SeedVariety[];
  totalSeedKgNeeded: number;
  seedPacketsNeeded: number;
  seedTotalCost: number;
  
  fertilizerSchedule: FertilizerScheduleItem[];
  fertilizerTotalCost: number;
  
  totalEstimatedInputCost: number;
  budgetStatus: 'Comfortably Within Budget' | 'Optimal Balanced Budget' | 'Budget Deficit Alert';
  budgetVariance: number;
  budgetUsedPercent: number;
  
  projectedYieldQuintals: number;
  officialMspPerQtl: number;
  projectedGrossRevenue: number;
  projectedNetMargin: number;
  
  soilAdjustmentNote: string;
  farmingCalendar: FarmingMilestone[];
  criticalReminders: string[];
  pestAndDiseaseWarnings: string[];
}

export function calculateAgronomicPlan(input: AdvisoryInput): AgronomicRecommendation {
  const { crop, soilType, fieldSizeAcres, season, availableBudget, selectedVarietyId } = input;
  const acres = Math.max(0.25, fieldSizeAcres || 1);

  // 1. Locate best-fit Seed Variety (or user explicitly selected one)
  const matchingSeeds = CERTIFIED_SEEDS.filter(s => 
    s.crop.toLowerCase().includes(crop.toLowerCase()) || 
    crop.toLowerCase().includes(s.crop.toLowerCase())
  );

  let selectedVariety: SeedVariety | undefined;
  if (selectedVarietyId) {
    selectedVariety = CERTIFIED_SEEDS.find(s => s.id === selectedVarietyId);
  }

  if (!selectedVariety) {
    selectedVariety = matchingSeeds.find(s => 
      s.suitableSoils.includes(soilType) && s.suitableSeasons.includes(season)
    );
  }

  if (!selectedVariety && matchingSeeds.length > 0) {
    selectedVariety = matchingSeeds[0];
  }

  if (!selectedVariety) {
    selectedVariety = CERTIFIED_SEEDS[0];
  }

  const alternativeVarieties = matchingSeeds.filter(v => v.id !== selectedVariety!.id);

  // Calculate Seed requirements
  const totalSeedKgNeeded = Math.round(selectedVariety.seedRateKgPerAcre * acres * 10) / 10;
  const seedPacketsNeeded = Math.ceil(totalSeedKgNeeded / selectedVariety.packageSizeKg);
  const seedTotalCost = Math.round(seedPacketsNeeded * selectedVariety.packageSizeKg * selectedVariety.pricePerKg);

  // 2. Locate Soil adjustments
  const soilProfile = SOIL_PROFILES.find(s => s.type === soilType) || SOIL_PROFILES[0];
  const nMult = soilProfile.npkAdjustment.nitrogenMultiplier;
  const pMult = soilProfile.npkAdjustment.phosphorusMultiplier;
  const kMult = soilProfile.npkAdjustment.potashMultiplier;

  // 3. Build Stage-wise Fertilizer Plan with Branded Products
  const fertilizerSchedule: FertilizerScheduleItem[] = [];

  // Stage 1: Basal (Land Preparation)
  if (crop === 'Soybean' || crop === 'Mustard' || crop === 'Groundnut' || crop === 'Gram / Chickpea') {
    const sspBags = Math.ceil(1.5 * acres * pMult);
    const sspCost = sspBags * 480;
    fertilizerSchedule.push({
      stageName: 'Basal Dose (भूमी तयारी / Land Prep)',
      daysAfterSowing: 'Day 0 (At Sowing)',
      productName: 'Sardar Single Super Phosphate (SSP) + 11% Sulphur',
      companyName: 'Gujarat State Fertilizers & Chemicals (GSFC)',
      quantityBagsOrBottles: sspBags,
      unitType: 'Bags (45-50 kg)',
      estimatedCost: sspCost,
      applicationMethod: 'Soil Application (Broadcasting / Seed Drill)',
      actionInstructions: `Broadcast ${sspBags} bags evenly during final ploughing or drill 5 cm below seed line. Supplies essential Phosphorus and Sulphur for oil/protein synthesis.`
    });

    const mopBags = Math.ceil(0.5 * acres * kMult);
    const mopCost = mopBags * 1650;
    fertilizerSchedule.push({
      stageName: 'Basal Potash Supplement',
      daysAfterSowing: 'Day 0 (At Sowing)',
      productName: 'Mahadhan Muriate of Potash (MOP 60% K₂O)',
      companyName: 'Deepak Fertilisers & Petrochemicals',
      quantityBagsOrBottles: mopBags,
      unitType: 'Bags (45-50 kg)',
      estimatedCost: mopCost,
      applicationMethod: 'Soil Application',
      actionInstructions: `Apply ${mopBags} bags MOP to strengthen stem integrity, disease resistance, and seed fullness.`
    });
  } else {
    const dapBags = Math.ceil(1.0 * acres * pMult);
    const dapCost = dapBags * 1350;
    fertilizerSchedule.push({
      stageName: 'Basal Starter Dose (खतांचा पहिला हप्ता)',
      daysAfterSowing: 'Day 0 (At Sowing)',
      productName: 'Gromor DAP (18:46:0) / IFFCO DAP',
      companyName: 'Coromandel International Ltd',
      quantityBagsOrBottles: dapBags,
      unitType: 'Bags (45-50 kg)',
      estimatedCost: dapCost,
      applicationMethod: 'Placement with Seed Drill',
      actionInstructions: `Drill ${dapBags} bags of DAP directly below seed furrow. Kickstarts rapid nodal root establishment and crown root initiation.`
    });

    const mopBags = Math.ceil(0.5 * acres * kMult);
    if (mopBags > 0) {
      fertilizerSchedule.push({
        stageName: 'Basal Potash Booster',
        daysAfterSowing: 'Day 0 (At Sowing)',
        productName: 'Mahadhan MOP (60% K₂O)',
        companyName: 'Deepak Fertilisers & Petrochemicals',
        quantityBagsOrBottles: mopBags,
        unitType: 'Bags (45-50 kg)',
        estimatedCost: mopBags * 1650,
        applicationMethod: 'Soil Application',
        actionInstructions: `Apply ${mopBags} bags MOP. Strengthens straw against wind lodging and increases kernel weight.`
      });
    }
  }

  // Stage 2: First Top Dressing (Vegetative / Tillering)
  const ureaBags = Math.ceil(1.0 * acres * nMult);
  const ureaCost = Math.round(ureaBags * 266.50);
  fertilizerSchedule.push({
    stageName: 'First Top Dressing (पहिली खुरपणी व वाढ)',
    daysAfterSowing: 'Days 21 - 25 (Post 1st Irrigation)',
    productName: 'Kisan Neem Coated Urea (46% N)',
    companyName: 'National Fertilizers Limited (NFL)',
    quantityBagsOrBottles: ureaBags,
    unitType: 'Bags (45-50 kg)',
    estimatedCost: ureaCost,
    applicationMethod: 'Broadcasting in moist soil',
    actionInstructions: `Broadcast ${ureaBags} bags of Neem Coated Urea immediately following first weeding and irrigation. Accelerates tillering and photosynthetic greening.`
  });

  // Stage 3: Second Top Dressing / Modern Nano Technology
  const nanoUreaBottles = Math.ceil(1.0 * acres);
  const nanoCost = nanoUreaBottles * 225;
  fertilizerSchedule.push({
    stageName: 'Active Branching / Tillering Spray',
    daysAfterSowing: 'Days 40 - 45 (Peak Vegetative)',
    productName: 'IFFCO Nano Urea (Liquid 500 ml)',
    companyName: 'Indian Farmers Fertiliser Cooperative (IFFCO)',
    quantityBagsOrBottles: nanoUreaBottles,
    unitType: 'Bottles (500 ml)',
    estimatedCost: nanoCost,
    applicationMethod: 'Foliar Spray (100L Water/acre)',
    actionInstructions: `Dissolve 4 ml Nano Urea per liter water (${nanoUreaBottles} bottles total) and spray over leaves. 80%+ absorption efficiency without soil salinity accumulation.`
  });

  // Stage 4: Flowering & Grain Filling Boost
  const solubleNpkPouches = Math.ceil(2 * acres);
  const solubleCost = solubleNpkPouches * 180;
  fertilizerSchedule.push({
    stageName: 'Flowering & Grain Filling Booster (दाणे भरण्याची वेळ)',
    daysAfterSowing: 'Days 65 - 75 (Flag Leaf / Pre-flowering)',
    productName: 'Paras 19:19:19 100% Water Soluble NPK + Boron',
    companyName: 'Tata Chemicals / Paras',
    quantityBagsOrBottles: solubleNpkPouches,
    unitType: 'Pouches (1 kg)',
    estimatedCost: solubleCost,
    applicationMethod: 'Foliar Spray',
    actionInstructions: `Spray 5g/L water (${solubleNpkPouches} kg total) during morning hours. Prevents flower drop, maximizes grain plumpness and lustre.`
  });

  const fertilizerTotalCost = fertilizerSchedule.reduce((acc, item) => acc + item.estimatedCost, 0);
  const totalEstimatedInputCost = seedTotalCost + fertilizerTotalCost;

  // 4. Budget Evaluation
  const budget = availableBudget > 0 ? availableBudget : totalEstimatedInputCost * 1.2;
  const budgetVariance = Math.round(budget - totalEstimatedInputCost);
  const budgetUsedPercent = Math.min(150, Math.round((totalEstimatedInputCost / budget) * 100));

  let budgetStatus: 'Comfortably Within Budget' | 'Optimal Balanced Budget' | 'Budget Deficit Alert' = 'Optimal Balanced Budget';
  if (budgetVariance >= totalEstimatedInputCost * 0.2) {
    budgetStatus = 'Comfortably Within Budget';
  } else if (budgetVariance < 0) {
    budgetStatus = 'Budget Deficit Alert';
  }

  // 5. Yield & MSP Revenue Projections
  const projectedYieldQuintals = Math.round(selectedVariety.expectedYieldQtlPerAcre * acres * 10) / 10;
  
  const mspTable: Record<string, number> = {
    'Wheat': 2275,
    'Paddy / Rice': 2183,
    'Soybean': 4600,
    'Cotton': 7020,
    'Maize / Corn': 2090,
    'Mustard': 5650,
    'Gram / Chickpea': 5440,
    'Groundnut': 6377,
    'Bajra / Pearl Millet': 2500,
    'Sugarcane': 315,
    'Onion': 1400
  };

  const officialMspPerQtl = mspTable[selectedVariety.crop] || 2500;
  const projectedGrossRevenue = Math.round(projectedYieldQuintals * officialMspPerQtl);
  const projectedNetMargin = Math.round(projectedGrossRevenue - totalEstimatedInputCost);

  // 6. Actionable Farming Calendar & Milestones
  const farmingCalendar: FarmingMilestone[] = [
    {
      dayRange: 'Day 0',
      stageTitle: 'Land Preparation & Seed Treatment',
      focus: 'Soil solarization, seed fungicide inoculation, and basal fertilizer.',
      instructions: [
        `Deep plough field 20 cm, harrow twice for fine tilth.`,
        `Treat seed with Trichoderma viride @ 5g/kg or Thiram @ 2g/kg to prevent root rot and damping off.`,
        `Incorporate basal dose of DAP / SSP & Potash before seed sowing.`
      ],
      irrigationNotice: 'Ensure adequate pre-sowing moisture (Palwa / Rauni irrigation).',
      weatherRiskAlert: 'Avoid sowing if sudden unseasonal rain forecast within 48 hours.'
    },
    {
      dayRange: 'Days 15 - 21',
      stageTitle: 'Germination & Weed Management',
      focus: 'Seedling emergence check and weed eradication.',
      instructions: [
        `Check seedling emergence percentage (aim for >85% plant stand).`,
        `Conduct first shallow inter-cultivation or spray selective herbicide suitable for ${selectedVariety.crop}.`,
        `Thin out crowded seedlings to maintain recommended spacing of ${selectedVariety.spacingCm}.`
      ],
      irrigationNotice: 'First crown root / vegetative irrigation needed on Day 21.',
      weatherRiskAlert: 'Inspect for cutworms and soil grubs in warm moist soils.'
    },
    {
      dayRange: 'Days 35 - 45',
      stageTitle: 'Active Tillering & Foliar Nutrition',
      focus: 'Nitrogen boost and vegetative canopy development.',
      instructions: [
        `Apply First Top Dressing of Neem Coated Urea after irrigation.`,
        `Apply IFFCO Nano Urea foliar spray (4 ml/L) on sunny morning.`,
        `Monitor soil moisture; avoid water stress during node development.`
      ],
      irrigationNotice: 'Maintain consistent soil moisture; avoid ponding in black soils.',
      weatherRiskAlert: 'High humidity (>85%) triggers initial fungal spores; keep sprayers ready.'
    },
    {
      dayRange: 'Days 65 - 75',
      stageTitle: 'Flowering & Earhead Emergence',
      focus: 'Pollen viability and flower retention.',
      instructions: [
        `Foliar spray with 19:19:19 water-soluble fertilizer + 20% Boron.`,
        `DO NOT walk through dense field during peak noon pollen shed.`,
        `Install pheromone traps (5 per acre) to scout for pod borer / pink bollworm.`
      ],
      irrigationNotice: 'CRITICAL IRRIGATION STAGE: Never let crop face drought during flowering.',
      weatherRiskAlert: 'Sudden heat wave (>34°C) requires light evening irrigation to cool microclimate.'
    },
    {
      dayRange: 'Days 90 - 110',
      stageTitle: 'Milking & Grain Filling',
      focus: 'Starch deposition and test weight enlargement.',
      instructions: [
        `Monitor flag leaf health; flag leaf produces 60% of grain carbohydrate.`,
        `Scout for sucking pests, rust pustules, or aphids.`,
        `Cease nitrogenous sprays to prevent vegetative delay.`
      ],
      irrigationNotice: 'Final light irrigation when grains turn dough-soft; stop water 12 days before harvest.',
      weatherRiskAlert: 'Strong winds accompanied by moist soil cause lodging; do not irrigate in high winds.'
    },
    {
      dayRange: `Days ${selectedVariety.durationDays - 10} - ${selectedVariety.durationDays}`,
      stageTitle: 'Maturity, Harvesting & Storage',
      focus: 'Moisture reduction and clean Mandi dispatch.',
      instructions: [
        `Harvest when 90% of panicles / pods turn golden brown and straw turns dry.`,
        `Sun dry harvested grain for 2-3 days on tarpaulin to bring moisture under FCI FAQ standard (Wheat < 12%, Paddy < 17%).`,
        `Pack in new 50 kg jute gunny bags for direct Mandi token booking.`
      ],
      irrigationNotice: 'Field must be completely dry for tractor / combine harvester movement.',
      weatherRiskAlert: 'Store in moisture-proof sheds elevated on wooden dunnage.'
    }
  ];

  // 7. Agronomic Reminders & Warnings
  const criticalReminders = [
    `Soil Health Card note for ${soilProfile.type}: ${soilProfile.characteristics}`,
    `${soilProfile.npkAdjustment.specialCare}`,
    `Certified Seed Authenticity: Always verify the purple/blue certification tag and scratch QR code from ${selectedVariety.company}.`,
    `Subsidized Urea & DAP Quota: Ensure your Aadhaar is linked at the local PACS / IFFCO e-Bazar for direct FCO subsidy.`
  ];

  const pestAndDiseaseWarnings = [
    ...selectedVariety.diseaseResistance.map(d => `Variety Built-in Defense: ${d}`),
    `Proactive Pest Watch: For ${selectedVariety.crop}, scout for stem borers, aphids, and rust spores every 5 days.`
  ];

  return {
    crop: selectedVariety.crop,
    variety: selectedVariety,
    alternativeVarieties,
    totalSeedKgNeeded,
    seedPacketsNeeded,
    seedTotalCost,
    fertilizerSchedule,
    fertilizerTotalCost,
    totalEstimatedInputCost,
    budgetStatus,
    budgetVariance,
    budgetUsedPercent,
    projectedYieldQuintals,
    officialMspPerQtl,
    projectedGrossRevenue,
    projectedNetMargin,
    soilAdjustmentNote: soilProfile.npkAdjustment.specialCare,
    farmingCalendar,
    criticalReminders,
    pestAndDiseaseWarnings
  };
}
