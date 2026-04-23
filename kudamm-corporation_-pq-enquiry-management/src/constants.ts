
import { EnquiryStatus, LeadSourceType, RequirementType, UrgencyLevel } from './types';

export const LEAD_SOURCE_TYPES: LeadSourceType[] = [
  'IndiaMART',
  'Direct Call',
  'Site Visit',
  'Reference',
  'Existing Customer',
  'Other'
];

export const REQUIREMENT_TYPES: RequirementType[] = [
  'SVG',
  'AHF',
  'PQ Analysis / Study' as any,
  'Other'
];

export const URGENCY_LEVELS: UrgencyLevel[] = ['High', 'Medium', 'Low'];

export const ENQUIRY_STATUSES: EnquiryStatus[] = [
  'New Enquiry',
  'Initial Discussion',
  'Technical Discussion',
  'Site Visit Planned',
  'Site Visit Completed',
  'Data Awaited from Customer',
  'Quotation Under Preparation',
  'Quotation Sent',
  'Follow-up Pending',
  'Negotiation in Progress',
  'Waiting for Approval',
  'PO Received',
  'Order Closed Won',
  'Order Closed Lost',
  'No Current Requirement',
  'On Hold'
];

export const STATES = [
  'Andhra Pradesh', 'Arunachal Pradesh', 'Assam', 'Bihar', 'Chhattisgarh', 'Goa', 'Gujarat', 
  'Haryana', 'Himachal Pradesh', 'Jharkhand', 'Karnataka', 'Kerala', 'Madhya Pradesh', 
  'Maharashtra', 'Manipur', 'Meghalaya', 'Mizoram', 'Nagaland', 'Odisha', 'Punjab', 
  'Rajasthan', 'Sikkim', 'Tamil Nadu', 'Telangana', 'Tripura', 'Uttar Pradesh', 
  'Uttarakhand', 'West Bengal'
];

export const INDUSTRY_TYPES = [
  'Steel & Metals',
  'Textiles',
  'Automobile',
  'Chemicals & Pharmaceuticals',
  'Commercial Buildings',
  'Data Centers',
  'Food & Beverages',
  'Cement',
  'Plastic',
  'Other'
];
