
export type UserRole = 'SUPER_ADMIN' | 'ADMIN' | 'ENGINEER';

export interface User {
  id: string;
  name: string;
  email: string;
  mobile?: string;
  password?: string;
  role: UserRole;
  designation: string;
  isActive: boolean;
  createdAt: any;
}

export type LeadSourceType = 
  | 'IndiaMART' 
  | 'Direct Call' 
  | 'Site Visit' 
  | 'Reference' 
  | 'Existing Customer' 
  | 'Other';

export type RequirementType = 
  | 'SVG' 
  | 'AHF' 
  | 'PQ Analysis Demo Kit' 
  | 'APFC Replacement Discussion' 
  | 'Harmonic Study' 
  | 'Other';

export type UrgencyLevel = 'High' | 'Medium' | 'Low';

export type EnquiryStatus = 
  | 'New Enquiry'
  | 'Initial Discussion'
  | 'Technical Discussion'
  | 'Site Visit Planned'
  | 'Site Visit Completed'
  | 'Data Awaited from Customer'
  | 'Quotation Under Preparation'
  | 'Quotation Sent'
  | 'Follow-up Pending'
  | 'Negotiation in Progress'
  | 'Waiting for Approval'
  | 'PO Received'
  | 'Order Closed Won'
  | 'Order Closed Lost'
  | 'No Current Requirement'
  | 'On Hold';

export interface EnquiryRequirement {
  type: RequirementType;
  capacity?: string;
}

export interface EnquiryRemark {
  id: string;
  content: string;
  userId: string;
  userName: string;
  timestamp: any;
}

export interface ActivityLog {
  id: string;
  action: string;
  userId: string;
  userName: string;
  timestamp: any;
  note?: string;
}

export interface Enquiry {
  id: string; // Firestore ID
  enquiryId: string; // Auto-generated human-readable ID (e.g., PQ-2026-0001)
  date: any;
  
  // Lead Info
  sourceType: LeadSourceType;
  sourceDetail?: string;
  assignedEngineerId: string;
  assignedEngineerName: string;
  
  // Customer Info
  companyName: string;
  contactPerson: string;
  mobileNumber: string;
  alternateMobile?: string;
  email: string;
  city: string;
  state: string;
  address?: string;
  
  // Requirements
  requirements: RequirementType[];
  capacity?: string;
  voltageLevel?: string;
  industryType?: string;
  applicationDetails?: string;
  issueSummary: string;
  siteVisitRequired: boolean;
  siteVisitDate?: any;
  urgency: UrgencyLevel;
  
  // Commercials
  estimatedValue: number;
  estimatedPotential: number;
  quotationAmount?: number;
  finalOrderValue?: number;
  expectedClosureDate?: any;
  conversionProbability: number; // 0-100
  
  // Status & Tracking
  status: EnquiryStatus;
  lastFollowupDate?: any;
  nextFollowupDate?: any;
  followupPriority: UrgencyLevel;
  remarks?: string;
  
  // Metadata
  createdBy: string;
  createdByName: string;
  updatedBy: string;
  updatedByName: string;
  createdAt: any;
  updatedAt: any;
}

export interface DashboardStats {
  totalEnquiries: number;
  indiaMartEnquiries: number;
  otherSourceEnquiries: number;
  svgEnquiries: number;
  ahfEnquiries: number;
  demoKitEnquiries: number;
  totalPotentialValue: number;
  totalQuotationValue: number;
  totalOrderValue: number;
  closedWonCount: number;
  closedLostCount: number;
  pendingFollowups: number;
  todaysFollowups: number;
  overdueFollowups: number;
  thisMonthEnquiries: number;
  thisMonthClosures: number;
}
