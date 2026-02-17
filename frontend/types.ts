export enum UserRole {
  WORKER = 'WORKER',
  MANAGER = 'MANAGER',
  GENERAL_MANAGER = 'GENERAL_MANAGER',
  OWNER = 'OWNER'
}

export enum LogStatus {
  PENDING = 'PENDING',
  APPROVED = 'APPROVED',
  REJECTED = 'REJECTED'
}

export interface User {
  id: string;
  name: string;
  role: UserRole;
  assignedStoreId?: string; // For Worker/Manager
  assignedRegion?: string; // For GM
  avatar: string;
}

export interface ReceivingLogEntry {
  id: string;
  date: string;
  time: string;
  vendor: string;
  products: string;
  temp: number;
  observations: string;
  correctiveAction: string;
  initials: string;
  status: LogStatus;
}

export interface ColdHoldingEntry {
  id: string;
  unitName: string;
  product: string;
  timeChecks: {
    '6am': number | null;
    '10am': number | null;
    '2pm': number | null;
    '6pm': number | null;
  };
  initials: string;
  status: LogStatus;
}

export interface HotHoldingEntry {
  id: string;
  time: string;
  product: string;
  temp: number;
  initials: string;
  correctiveAction: string;
  status: LogStatus;
}

export interface MenuItem {
  id: string;
  name: string;
  description: string;
  price: number;
  calories: number;
  image: string;
}

export interface RestaurantAward {
  id: string;
  title: string;
  organization: string;
  year: string;
  type: 'safety' | 'quality' | 'service';
}

export interface Review {
  id: string;
  author: string;
  rating: number;
  date: string;
  text: string;
  verified: boolean;
}

export interface DeliveryOption {
  name: string;
  url: string;
  logo?: string; // Optional URL for logo
}

export interface Restaurant {
  id: string;
  name: string;
  type: string;
  region: string;
  description: string;
  image: string;
  rating: number;
  safetyScore: number;
  safetyGrade: 'A' | 'B' | 'C' | 'F';
  address: string;
  managerName: string;
  managerImage: string;
  menu: MenuItem[];
  awards: RestaurantAward[];
  reviews: Review[];
  deliveryOptions: DeliveryOption[];
  receivingLogs: ReceivingLogEntry[];
  coldHoldingLogs: ColdHoldingEntry[];
  hotHoldingLogs: HotHoldingEntry[];
}

export enum ViewMode {
  LANDING = 'LANDING',
  CONSUMER = 'CONSUMER',
  MANAGER = 'MANAGER'
}

export enum LogType {
  RECEIVING = 'Receiving Log',
  COLD_HOLDING = 'Cold Holding',
  HOT_HOLDING = 'Hot Holding'
}