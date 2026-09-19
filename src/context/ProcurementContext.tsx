import React, { createContext, useContext, useState, useEffect } from 'react';
import { 
  User, 
  UserRole, 
  MandiToken, 
  DispatchChit, 
  DepotReceipt, 
  Farmer, 
  DSRReportRow 
} from '../types';
import {
  MANDI_HUBS,
  INDIAN_STATES,
  OFFICIAL_MSP_COMMODITIES,
  MandiHub,
  IndianState,
  MspCommodity
} from '../data/allIndiaData';

export const USERS: Record<UserRole, User> = {
  farmer: {
    username: 'user40_Farmer',
    name: 'Ramesh Sharma (Farmer)',
    role: 'farmer',
    roleName: 'Farmer (शेतकरी)',
    initials: 'FR',
    location: 'Karnal Mandi Yard'
  },
  merchant: {
    username: 'user37_Merchant',
    name: 'Suresh Kumar (Merchant)',
    role: 'merchant',
    roleName: 'Merchant (व्यापारी)',
    initials: 'MC',
    location: 'FSD Karnal Depot'
  },
  weighbridge_incharge: {
    username: 'user32_WI',
    name: 'Anil Verma (WI)',
    role: 'weighbridge_incharge',
    roleName: 'Weighbridge In-charge',
    initials: 'WI',
    location: 'Karnal Weighbridge'
  },
  mandi_ta: {
    username: 'user40_Farmer',
    name: 'Ramesh Sharma (Farmer)',
    role: 'farmer',
    roleName: 'Farmer (शेतकरी)',
    initials: 'FR',
    location: 'Karnal Mandi Yard'
  },
  depot_manager: {
    username: 'user37_Merchant',
    name: 'Suresh Kumar (Merchant)',
    role: 'merchant',
    roleName: 'Merchant (व्यापारी)',
    initials: 'MC',
    location: 'FSD Karnal Depot'
  }
};

export const REGISTERED_FARMERS: Farmer[] = [
  {
    regNo: 'f_hr070001',
    name: 'Karnal Farmer',
    address: 'A1, A2, A3, Karnal',
    mobile: '3211233213'
  },
  {
    regNo: 'f_hr070002',
    name: 'Gurmeet Singh',
    address: 'Village Taraori, Karnal',
    mobile: '9876543210'
  },
  {
    regNo: 'f_hr070003',
    name: 'Rajinder Kumar',
    address: 'Near Mandi Gate, Gharaunda',
    mobile: '9812345678'
  }
];

interface ProcurementContextType {
  currentUser: User | null;
  isAuthenticated: boolean;
  login: (role: UserRole, customUser?: Partial<User>) => void;
  logout: () => void;
  switchRole: (role: UserRole) => void;
  
  tokens: MandiToken[];
  dispatches: DispatchChit[];
  depotReceipts: DepotReceipt[];
  
  bookToken: (tokenData: Omit<MandiToken, 'id' | 'status'>) => MandiToken;
  submitQualityCheck: (tokenId: string, quality: MandiToken['quality']) => void;
  submitWeighment: (tokenId: string, weighment: MandiToken['weighment']) => void;
  submitPayment: (tokenId: string, payment: MandiToken['payment']) => void;
  generateDispatchChit: (chit: Omit<DispatchChit, 'status' | 'dispatchDate'>) => DispatchChit;
  
  createDepotToken: (refNo: string, depotTokenNo: string) => DepotReceipt;
  submitInWeight: (refNo: string, grossWeightQtls: number) => void;
  submitDepotQuality: (refNo: string, remarks: string) => void;
  submitStacking: (refNo: string, shed: string, stacks: string[]) => void;
  submitOutWeight: (refNo: string, tareWeightQtls: number) => void;
  submitGatePassExit: (refNo: string) => void;
  
  getDsrRows: () => DSRReportRow[];
  resetDemoData: () => void;

  // All-India Procurement
  activeMandi: MandiHub;
  setActiveMandi: (mandi: MandiHub) => void;
  activeState: IndianState;
  allIndiaMandis: MandiHub[];
  allIndiaStates: IndianState[];
  mspCommodities: MspCommodity[];
  getMspForCommodity: (commodityName: string) => number;
}

const STORAGE_KEY = 'anna_darpan_fci_procurement_state_v1';

const INITIAL_TOKENS: MandiToken[] = [
  {
    id: '7',
    tokenNo: '7',
    mandiName: 'KarnalMandi01',
    cropYear: '2021-22',
    marketingSeason: 'RMS-RABI',
    farmerRegNo: 'f_hr070001',
    farmerName: 'Karnal Farmer',
    farmerAddress: 'A1, A2, A3',
    farmerMobile: '3211233213',
    commodity: 'Wheat',
    variety: 'Not Applicable',
    scheduleDate: '02-11-2025',
    scheduledTime: '5:30 PM',
    quality: {
      moisture: 9,
      specification: 'FQA',
      parameters: [
        { id: '1', name: 'Luster Loss', maxValue: 1, result: 1 },
        { id: '2', name: 'Other Food grains', maxValue: 2, result: 1 },
        { id: '3', name: 'Damaged grains', maxValue: 2, result: 1 },
        { id: '4', name: 'Slightly damaged grains', maxValue: 4, result: 1 },
      ],
      status: 'Accepted',
      remarks: 'Accepted standard FAQ wheat grains',
      consentGiven: true,
      checkedAt: '02-11-2025 15:30:00'
    },
    weighment: {
      bagType: 'SBT[580]',
      bagWeightGrams: 580,
      noOfBags: 10,
      quantityQtls: 5,
      weighedAt: '02-11-2025 15:45:00'
    },
    payment: {
      mspPerQtl: 560,
      deductions: 100,
      netAmount: 2700,
      status: 'Success',
      paidAt: '02-11-2025 16:00:00',
      slipNo: 'SLIP-KRN-2025-007'
    },
    status: 'PAID'
  }
];

const INITIAL_DISPATCHES: DispatchChit[] = [
  {
    refNo: '2',
    mandiName: 'KarnalMandi01',
    mandiDistrict: 'Karnal',
    cropYear: '2021-22',
    seasonType: 'RMS-RABI',
    agencyInvolved: 'AgencyKarnal',
    commodity: 'Wheat',
    variety: 'Not Applicable',
    specification: 'FQA',
    bagType: 'SBT[580]',
    bagWeightGrams: 580,
    noOfBags: 10,
    declaredQuantityQtls: 5,
    truckNumber: 'KA0534235',
    transportContractor: 'RAM Logistics Pvt Ltd',
    taName: 'user40_TA_Karnal',
    remarks: 'Dispatched to Karnal Depot',
    dispatchDate: '02-11-2025',
    status: 'DEPOT_IN_PROGRESS'
  }
];

const INITIAL_DEPOT_RECEIPTS: DepotReceipt[] = [
  {
    refNo: '2',
    tokenNo: '95 (KA0534235)',
    truckNumber: 'KA0534235',
    mandiName: 'KarnalMandi01',
    consignorAddress: 'a1',
    transporterName: 'RAM',
    taName: 'user40_TA_Karnal',
    commodity: 'Wheat',
    cropYear: '2021-22',
    marketingSeason: 'Rabi Marketing Season',
    specification: 'FQA',
    variety: 'Not Applicable',
    bagType: 'SBT',
    noOfBags: 10,
    grossWeightQtls: 1000.00,
    emptyBagsWeightQtls: 0.0665,
    tareWeightQtls: 900.00,
    netWeightQtls: 99.9335,
    shed: '3',
    stacks: ['3B01A', '3B03B'],
    qualityRecorded: true,
    gatePassExit: true,
    status: 'EXIT_GATEPASS_ISSUED'
  }
];

const ProcurementContext = createContext<ProcurementContextType | undefined>(undefined);

export const ProcurementProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(() => {
    return sessionStorage.getItem('shetkari_auth_session') === 'true';
  });

  const [currentUser, setCurrentUser] = useState<User | null>(() => {
    const isAuth = sessionStorage.getItem('shetkari_auth_session') === 'true';
    if (!isAuth) {
      return null;
    }
    const savedRole = (sessionStorage.getItem('shetkari_auth_role') as UserRole) || 'farmer';
    const savedUserStr = sessionStorage.getItem('shetkari_auth_user');
    if (savedUserStr) {
      try {
        return JSON.parse(savedUserStr);
      } catch {
        // fallback
      }
    }
    return USERS[savedRole] || USERS.farmer;
  });
  
  const [tokens, setTokens] = useState<MandiToken[]>(() => {
    const saved = localStorage.getItem(`${STORAGE_KEY}_tokens`);
    return saved ? JSON.parse(saved) : INITIAL_TOKENS;
  });

  const [dispatches, setDispatches] = useState<DispatchChit[]>(() => {
    const saved = localStorage.getItem(`${STORAGE_KEY}_dispatches`);
    return saved ? JSON.parse(saved) : INITIAL_DISPATCHES;
  });

  const [depotReceipts, setDepotReceipts] = useState<DepotReceipt[]>(() => {
    const saved = localStorage.getItem(`${STORAGE_KEY}_depot`);
    return saved ? JSON.parse(saved) : INITIAL_DEPOT_RECEIPTS;
  });

  useEffect(() => {
    localStorage.setItem(`${STORAGE_KEY}_tokens`, JSON.stringify(tokens));
  }, [tokens]);

  useEffect(() => {
    localStorage.setItem(`${STORAGE_KEY}_dispatches`, JSON.stringify(dispatches));
  }, [dispatches]);

  useEffect(() => {
    localStorage.setItem(`${STORAGE_KEY}_depot`, JSON.stringify(depotReceipts));
  }, [depotReceipts]);

  const [activeMandi, setActiveMandiState] = useState<MandiHub>(() => {
    const saved = localStorage.getItem(`${STORAGE_KEY}_active_mandi`);
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (e) {
        // fallback
      }
    }
    return MANDI_HUBS[0]; // Default: Lasalgaon Mandi, Maharashtra
  });

  const setActiveMandi = (mandi: MandiHub) => {
    setActiveMandiState(mandi);
    localStorage.setItem(`${STORAGE_KEY}_active_mandi`, JSON.stringify(mandi));
  };

  const activeState = INDIAN_STATES.find(s => s.code === activeMandi.stateCode) || INDIAN_STATES[0];

  const getMspForCommodity = (commodityName: string): number => {
    const found = OFFICIAL_MSP_COMMODITIES.find(
      c => c.name.toLowerCase() === commodityName.toLowerCase() ||
           commodityName.toLowerCase().includes(c.name.toLowerCase()) ||
           c.nameHindi.toLowerCase() === commodityName.toLowerCase() ||
           c.nameMarathi.toLowerCase() === commodityName.toLowerCase()
    );
    return found ? found.mspPerQtl : 2275; // fallback to wheat MSP
  };

  const login = (role: UserRole, customUser?: Partial<User>) => {
    const base = USERS[role] || USERS.farmer;
    const user: User = customUser ? {
      ...base,
      ...customUser,
      role,
      roleName: role === 'merchant' ? 'Merchant (व्यापारी)' : 'Farmer (शेतकरी)'
    } : base;
    setCurrentUser(user);
    setIsAuthenticated(true);
    sessionStorage.setItem('shetkari_auth_session', 'true');
    sessionStorage.setItem('shetkari_auth_role', role);
    sessionStorage.setItem('shetkari_auth_user', JSON.stringify(user));
  };

  const logout = () => {
    setCurrentUser(null);
    setIsAuthenticated(false);
    sessionStorage.removeItem('shetkari_auth_session');
    sessionStorage.removeItem('shetkari_auth_role');
    sessionStorage.removeItem('shetkari_auth_user');
  };

  const switchRole = (role: UserRole) => {
    const user = USERS[role] || USERS.farmer;
    setCurrentUser(user);
    sessionStorage.setItem('shetkari_auth_role', role);
    sessionStorage.setItem('shetkari_auth_user', JSON.stringify(user));
  };

  const bookToken = (tokenData: Omit<MandiToken, 'id' | 'status'>): MandiToken => {
    const newToken: MandiToken = {
      ...tokenData,
      id: tokenData.tokenNo || String(tokens.length + 8),
      status: 'BOOKED'
    };
    setTokens(prev => [newToken, ...prev]);
    return newToken;
  };

  const submitQualityCheck = (tokenId: string, quality: MandiToken['quality']) => {
    setTokens(prev => prev.map(t => {
      if (t.id === tokenId || t.tokenNo === tokenId) {
        return {
          ...t,
          quality,
          status: 'QUALITY_CHECKED'
        };
      }
      return t;
    }));
  };

  const submitWeighment = (tokenId: string, weighment: MandiToken['weighment']) => {
    setTokens(prev => prev.map(t => {
      if (t.id === tokenId || t.tokenNo === tokenId) {
        return {
          ...t,
          weighment,
          status: 'WEIGHED'
        };
      }
      return t;
    }));
  };

  const submitPayment = (tokenId: string, payment: MandiToken['payment']) => {
    setTokens(prev => prev.map(t => {
      if (t.id === tokenId || t.tokenNo === tokenId) {
        return {
          ...t,
          payment,
          status: 'PAID'
        };
      }
      return t;
    }));
  };

  const generateDispatchChit = (chitData: Omit<DispatchChit, 'status' | 'dispatchDate'>): DispatchChit => {
    const newChit: DispatchChit = {
      ...chitData,
      dispatchDate: new Date().toLocaleDateString('en-GB', { day: '2-digit', month: '2-digit', year: 'numeric' }).replace(/\//g, '-'),
      status: 'DISPATCHED'
    };
    setDispatches(prev => [newChit, ...prev]);
    return newChit;
  };

  const createDepotToken = (refNo: string, depotTokenNo: string): DepotReceipt => {
    const chit = dispatches.find(d => d.refNo === refNo) || dispatches[0];
    const newReceipt: DepotReceipt = {
      refNo,
      tokenNo: depotTokenNo || `${Math.floor(Math.random() * 90) + 10} (${chit.truckNumber})`,
      truckNumber: chit.truckNumber,
      mandiName: chit.mandiName,
      consignorAddress: 'a1',
      transporterName: chit.transportContractor || 'RAM Logistics',
      taName: chit.taName || 'user40_TA_Karnal',
      commodity: chit.commodity,
      cropYear: chit.cropYear,
      marketingSeason: chit.seasonType,
      specification: chit.specification,
      variety: chit.variety,
      bagType: chit.bagType,
      noOfBags: chit.noOfBags,
      status: 'TOKEN_CREATED'
    };
    setDepotReceipts(prev => [newReceipt, ...prev]);
    return newReceipt;
  };

  const submitInWeight = (refNo: string, grossWeightQtls: number) => {
    setDepotReceipts(prev => prev.map(r => {
      if (r.refNo === refNo) {
        return {
          ...r,
          grossWeightQtls,
          emptyBagsWeightQtls: 0.0665,
          status: 'GROSS_WEIGHED'
        };
      }
      return r;
    }));
  };

  const submitDepotQuality = (refNo: string, _remarks: string) => {
    setDepotReceipts(prev => prev.map(r => {
      if (r.refNo === refNo) {
        return {
          ...r,
          qualityRecorded: true,
          status: 'QUALITY_CONFIRMED'
        };
      }
      return r;
    }));
  };

  const submitStacking = (refNo: string, shed: string, stacks: string[]) => {
    setDepotReceipts(prev => prev.map(r => {
      if (r.refNo === refNo) {
        return {
          ...r,
          shed,
          stacks,
          status: 'STACKED'
        };
      }
      return r;
    }));
  };

  const submitOutWeight = (refNo: string, tareWeightQtls: number) => {
    setDepotReceipts(prev => prev.map(r => {
      if (r.refNo === refNo) {
        const gross = r.grossWeightQtls || 1000;
        const emptyBags = r.emptyBagsWeightQtls || 0.0665;
        const net = gross - tareWeightQtls - emptyBags;
        return {
          ...r,
          tareWeightQtls,
          netWeightQtls: Number(net.toFixed(5)),
          status: 'TARE_WEIGHED'
        };
      }
      return r;
    }));
  };

  const submitGatePassExit = (refNo: string) => {
    setDepotReceipts(prev => prev.map(r => {
      if (r.refNo === refNo) {
        return {
          ...r,
          gatePassExit: true,
          status: 'EXIT_GATEPASS_ISSUED'
        };
      }
      return r;
    }));
  };

  const getDsrRows = (): DSRReportRow[] => {
    const rows: DSRReportRow[] = [];
    depotReceipts.forEach(r => {
      if (r.stacks && r.stacks.length > 0) {
        const bagsPerStack = Math.floor(r.noOfBags / r.stacks.length);
        const mtPerStack = ((r.noOfBags * 50) / 1000) / r.stacks.length;
        r.stacks.forEach(stack => {
          rows.push({
            shedStack: `${r.shed || '3'}/${stack}`,
            sourceOfReceipt: r.mandiName || 'KarnalMandi01',
            variety: r.variety || 'Not Applicable',
            cropYear: r.cropYear || '2021-22',
            bagType: r.bagType || 'SBT',
            transBags: bagsPerStack,
            transNettMT: Number(mtPerStack.toFixed(5)),
            truckNumber: r.truckNumber || 'KA0534235'
          });
        });
      }
    });

    if (rows.length === 0) {
      return [
        {
          shedStack: '3/3B01A',
          sourceOfReceipt: 'KarnalMandi01',
          variety: 'Not Applicable',
          cropYear: '2021-22',
          bagType: 'SBT',
          transBags: 5,
          transNettMT: 0.25000,
          truckNumber: 'KA0534235'
        },
        {
          shedStack: '3/3B03B',
          sourceOfReceipt: 'KarnalMandi01',
          variety: 'Not Applicable',
          cropYear: '2021-22',
          bagType: 'SBT',
          transBags: 5,
          transNettMT: 0.25000,
          truckNumber: 'KA0534235'
        }
      ];
    }
    return rows;
  };

  const resetDemoData = () => {
    setTokens(INITIAL_TOKENS);
    setDispatches(INITIAL_DISPATCHES);
    setDepotReceipts(INITIAL_DEPOT_RECEIPTS);
    localStorage.removeItem(`${STORAGE_KEY}_tokens`);
    localStorage.removeItem(`${STORAGE_KEY}_dispatches`);
    localStorage.removeItem(`${STORAGE_KEY}_depot`);
  };

  return (
    <ProcurementContext.Provider
      value={{
        currentUser,
        isAuthenticated,
        login,
        logout,
        switchRole,
        tokens,
        dispatches,
        depotReceipts,
        bookToken,
        submitQualityCheck,
        submitWeighment,
        submitPayment,
        generateDispatchChit,
        createDepotToken,
        submitInWeight,
        submitDepotQuality,
        submitStacking,
        submitOutWeight,
        submitGatePassExit,
        getDsrRows,
        resetDemoData,
        activeMandi,
        setActiveMandi,
        activeState,
        allIndiaMandis: MANDI_HUBS,
        allIndiaStates: INDIAN_STATES,
        mspCommodities: OFFICIAL_MSP_COMMODITIES,
        getMspForCommodity
      }}
    >
      {children}
    </ProcurementContext.Provider>
  );
};

export const useProcurement = () => {
  const context = useContext(ProcurementContext);
  if (!context) {
    throw new Error('useProcurement must be used within a ProcurementProvider');
  }
  return context;
};
