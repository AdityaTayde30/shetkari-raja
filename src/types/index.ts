export type UserRole = 'farmer' | 'merchant' | 'weighbridge_incharge' | 'mandi_ta' | 'depot_manager';

export interface User {
  username: string;
  name: string;
  role: UserRole;
  roleName: string;
  initials: string;
  location: string;
}

export interface Farmer {
  regNo: string;
  name: string;
  address: string;
  mobile: string;
}

export interface QualityParameter {
  id: string;
  name: string;
  maxValue: number;
  result: number;
}

export interface QualityAnalysis {
  moisture: number;
  specification: string;
  parameters: QualityParameter[];
  status: 'Accepted' | 'Rejected';
  remarks: string;
  consentGiven: boolean;
  checkedAt: string;
}

export interface Weighment {
  bagType: string;
  bagWeightGrams: number;
  noOfBags: number;
  quantityQtls: number;
  weighedAt: string;
}

export interface Payment {
  mspPerQtl: number;
  deductions: number;
  netAmount: number;
  status: 'Pending' | 'Success' | 'Paid';
  paidAt?: string;
  slipNo?: string;
}

export interface MandiToken {
  id: string;
  tokenNo: string;
  mandiName: string;
  cropYear: string;
  marketingSeason: string;
  farmerRegNo: string;
  farmerName: string;
  farmerAddress: string;
  farmerMobile: string;
  commodity: string;
  variety: string;
  scheduleDate: string;
  scheduledTime: string;
  quality?: QualityAnalysis;
  weighment?: Weighment;
  payment?: Payment;
  status: 'BOOKED' | 'QUALITY_CHECKED' | 'WEIGHED' | 'PAID' | 'DISPATCHED' | 'DEPOT_RECEIVED' | 'STORED';
}

export interface DispatchChit {
  refNo: string;
  mandiName: string;
  mandiDistrict: string;
  cropYear: string;
  seasonType: string;
  agencyInvolved: string;
  commodity: string;
  variety: string;
  specification: string;
  bagType: string;
  bagWeightGrams: number;
  noOfBags: number;
  declaredQuantityQtls: number;
  truckNumber: string;
  transportContractor: string;
  taName: string;
  remarks: string;
  dispatchDate: string;
  status: 'DISPATCHED' | 'DEPOT_IN_PROGRESS' | 'COMPLETED';
}

export interface DepotReceipt {
  refNo: string;
  tokenNo: string;
  truckNumber: string;
  mandiName: string;
  consignorAddress: string;
  transporterName: string;
  taName: string;
  commodity: string;
  cropYear: string;
  marketingSeason: string;
  specification: string;
  variety: string;
  bagType: string;
  noOfBags: number;
  grossWeightQtls?: number;
  tareWeightQtls?: number;
  emptyBagsWeightQtls?: number;
  netWeightQtls?: number;
  shed?: string;
  stacks?: string[];
  qualityRecorded?: boolean;
  gatePassExit?: boolean;
  status: 'TOKEN_CREATED' | 'GROSS_WEIGHED' | 'QUALITY_CONFIRMED' | 'STACKED' | 'TARE_WEIGHED' | 'EXIT_GATEPASS_ISSUED';
}

export interface DSRReportRow {
  shedStack: string;
  sourceOfReceipt: string;
  variety: string;
  cropYear: string;
  bagType: string;
  transBags: number;
  transNettMT: number;
  truckNumber: string;
}
