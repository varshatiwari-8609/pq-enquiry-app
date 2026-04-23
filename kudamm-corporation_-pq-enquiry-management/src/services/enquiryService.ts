
import { Enquiry } from '../types';
import { engineerService } from './engineerService';

const ENQUIRIES_STORAGE_KEY = 'pq_enquiries';

// Initial Mock data if nothing exists in storage
const INITIAL_MOCK_ENQUIRIES: Enquiry[] = [
  {
    id: 'enq-1',
    enquiryId: 'PQ-2026-001',
    date: new Date().toISOString(),
    companyName: 'Reliance Industries',
    industryType: 'Manufacturing',
    contactPerson: 'Amit Shah',
    mobileNumber: '9876543210',
    email: 'amit@reliance.com',
    city: 'Mumbai',
    state: 'Maharashtra',
    sourceType: 'Direct Call',
    requirements: ['SVG'],
    urgency: 'High',
    status: 'New Enquiry',
    estimatedValue: 1200000,
    estimatedPotential: 2000000,
    issueSummary: 'Requires 400kV SVG installation for power factor correction.',
    siteVisitRequired: true,
    conversionProbability: 70,
    assignedEngineerId: 'user-3', // Rahul Sharma
    assignedEngineerName: 'Rahul Sharma',
    followupPriority: 'High',
    createdBy: 'admin-mukesh',
    createdByName: 'Mukesh Kumar',
    updatedBy: 'admin-mukesh',
    updatedByName: 'Mukesh Kumar',
    createdAt: { toDate: () => new Date() } as any,
    updatedAt: { toDate: () => new Date() } as any,
  },
  {
    id: 'enq-2',
    enquiryId: 'PQ-2026-002',
    date: new Date().toISOString(),
    companyName: 'Tata Steel',
    industryType: 'Manufacturing',
    contactPerson: 'Suresh Raina',
    mobileNumber: '9988776655',
    email: 'suresh@tatasteel.com',
    city: 'Jamshedpur',
    state: 'Jharkhand',
    sourceType: 'IndiaMART',
    requirements: ['AHF'],
    urgency: 'Medium',
    status: 'Quotation Sent',
    estimatedValue: 850000,
    estimatedPotential: 1500000,
    issueSummary: 'AHF required for resolving low voltage harmonic distortion.',
    siteVisitRequired: false,
    conversionProbability: 40,
    assignedEngineerId: 'user-4', // Priya Kapoor
    assignedEngineerName: 'Priya Kapoor',
    followupPriority: 'Medium',
    createdBy: 'admin-mukesh',
    createdByName: 'Mukesh Kumar',
    updatedBy: 'admin-mukesh',
    updatedByName: 'Mukesh Kumar',
    createdAt: { toDate: () => new Date() } as any,
    updatedAt: { toDate: () => new Date() } as any,
  },
  {
    id: 'enq-3',
    enquiryId: 'PQ-2026-003',
    date: new Date().toISOString(),
    companyName: 'Larsen & Toubro',
    industryType: 'Construction',
    contactPerson: 'Rahul Dravid',
    mobileNumber: '9112233445',
    email: 'dhoni@lt.com',
    city: 'Chennai',
    state: 'Tamil Nadu',
    sourceType: 'Site Visit',
    requirements: ['PQ Analysis Demo Kit'],
    urgency: 'Medium',
    status: 'Technical Discussion',
    estimatedValue: 450000,
    estimatedPotential: 1000000,
    issueSummary: 'PQ study required for new factory site.',
    siteVisitRequired: true,
    conversionProbability: 60,
    assignedEngineerId: 'user-3', // Rahul Sharma
    assignedEngineerName: 'Rahul Sharma',
    followupPriority: 'Medium',
    createdBy: 'user-3',
    createdByName: 'Rahul Sharma',
    updatedBy: 'user-3',
    updatedByName: 'Rahul Sharma',
    createdAt: { toDate: () => new Date() } as any,
    updatedAt: { toDate: () => new Date() } as any,
  }
];

const getEnquiriesFromStorage = (): Enquiry[] => {
  const stored = localStorage.getItem(ENQUIRIES_STORAGE_KEY);
  if (!stored) {
    localStorage.setItem(ENQUIRIES_STORAGE_KEY, JSON.stringify(INITIAL_MOCK_ENQUIRIES));
    return INITIAL_MOCK_ENQUIRIES;
  }
  const data: Enquiry[] = JSON.parse(stored);
  // Filter out any persistent dummy data that might have "Engineer One" or "Engineer Two" or "Test Engineer"
  return data.filter(e => 
    !e.assignedEngineerName?.toLowerCase().includes('engineer one') && 
    !e.assignedEngineerName?.toLowerCase().includes('engineer two') &&
    !e.assignedEngineerName?.toLowerCase().includes('test engineer')
  );
};

const saveEnquiriesToStorage = (enquiries: Enquiry[]) => {
  localStorage.setItem(ENQUIRIES_STORAGE_KEY, JSON.stringify(enquiries));
};

export const enquiryService = {
  async getAllEnquiries(userRole: string, userId: string) {
    const rawEnquiries = getEnquiriesFromStorage();
    const engineers = engineerService.getEngineers();
    
    // Map IDs to Names dynamically for accurate reporting
    const enquiries = rawEnquiries.map(e => {
      const engineer = engineers.find(eng => eng.id === e.assignedEngineerId);
      return {
        ...e,
        assignedEngineerName: engineer ? engineer.name : (e.assignedEngineerName || 'Unassigned')
      };
    });

    if (userRole === 'ADMIN' || userRole === 'SUPER_ADMIN') {
      return [...enquiries];
    }
    return enquiries.filter(e => e.assignedEngineerId === userId);
  },

  async createEnquiry(enquiryData: Partial<Enquiry>) {
    const enquiries = getEnquiriesFromStorage();
    const newEnquiry: Enquiry = {
      ...enquiryData,
      id: Math.random().toString(36).substr(2, 9),
      enquiryId: `ENQ-${new Date().getFullYear()}-${Math.floor(Math.random() * 1000).toString().padStart(3, '0')}`,
      createdAt: new Date().toISOString() as any, // Simple string for local storage
      updatedAt: new Date().toISOString() as any,
    } as Enquiry;
    
    const updatedEnquiries = [newEnquiry, ...enquiries];
    saveEnquiriesToStorage(updatedEnquiries);
    return newEnquiry.id;
  },

  async getEnquiryById(id: string) {
    const rawEnquiry = getEnquiriesFromStorage().find(e => e.id === id);
    if (!rawEnquiry) return null;
    
    const engineers = engineerService.getEngineers();
    const engineer = engineers.find(eng => eng.id === rawEnquiry.assignedEngineerId);
    
    return {
      ...rawEnquiry,
      assignedEngineerName: engineer ? engineer.name : (rawEnquiry.assignedEngineerName || 'Unassigned')
    };
  },

  async updateEnquiry(id: string, updates: Partial<Enquiry>) {
    const enquiries = getEnquiriesFromStorage();
    const updatedEnquiries = enquiries.map(e => 
      e.id === id ? { ...e, ...updates, updatedAt: new Date().toISOString() as any } : e
    );
    saveEnquiriesToStorage(updatedEnquiries);
  },

  async deleteEnquiry(id: string) {
    const enquiries = getEnquiriesFromStorage();
    const updatedEnquiries = enquiries.filter(e => e.id !== id);
    saveEnquiriesToStorage(updatedEnquiries);
  },

  async getEngineerStats(engineerId: string) {
    const enquiries = getEnquiriesFromStorage();
    const engineerEnquiries = enquiries.filter(e => e.assignedEngineerId === engineerId);
    
    const won = engineerEnquiries.filter(e => e.status === 'Order Closed Won' || e.status === 'PO Received').length;
    const lost = engineerEnquiries.filter(e => e.status === 'Order Closed Lost').length;
    const pending = engineerEnquiries.length - won - lost;
    const pipelineValue = engineerEnquiries.reduce((sum, e) => sum + (Number(e.estimatedValue) || 0), 0);

    return {
      total: engineerEnquiries.length,
      won,
      lost,
      pending,
      pipelineValue
    };
  },

  async getGlobalStats() {
    const enquiries = getEnquiriesFromStorage();
    const won = enquiries.filter(e => e.status === 'Order Closed Won' || e.status === 'PO Received').length;
    const lost = enquiries.filter(e => e.status === 'Order Closed Lost').length;
    const pending = enquiries.length - won - lost;
    const pipelineValue = enquiries.reduce((sum, e) => sum + (Number(e.estimatedValue) || 0), 0);
    const conversionIndex = enquiries.length > 0 ? (won / enquiries.length) * 100 : 0;

    return {
      total: enquiries.length,
      won,
      lost,
      pending,
      pipelineValue,
      conversionIndex
    };
  },

  async getSourceDistribution() {
    const enquiries = getEnquiriesFromStorage();
    const distribution: Record<string, number> = {};
    
    enquiries.forEach(e => {
      const source = e.sourceType || 'Other';
      distribution[source] = (distribution[source] || 0) + 1;
    });

    return Object.entries(distribution).map(([name, value]) => ({ name, value }));
  },

  async getMonthlyTrend() {
    const enquiries = getEnquiriesFromStorage();
    const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
    const currentYear = new Date().getFullYear();
    
    const trend = months.map((month, index) => {
      const monthEnquiries = enquiries.filter(e => {
        const d = new Date(e.date);
        return d.getMonth() === index && d.getFullYear() === currentYear;
      });

      const value = monthEnquiries.reduce((sum, e) => sum + (Number(e.estimatedValue) || 0), 0);
      return { name: month, enquiries: value, count: monthEnquiries.length };
    });

    // Return last 6 months
    const currentMonth = new Date().getMonth();
    return trend.slice(Math.max(0, currentMonth - 5), currentMonth + 1);
  },

  async getEngineerTrend(engineerId: string) {
    const all = getEnquiriesFromStorage();
    const enquiries = all.filter(e => e.assignedEngineerId === engineerId);
    
    const months = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun']; // Using days for engineer specific look
    const today = new Date();
    
    // Last 7 days trend
    const trend = Array.from({ length: 7 }).map((_, i) => {
      const date = new Date();
      date.setDate(today.getDate() - (6 - i));
      const dateStr = date.toLocaleDateString('en-IN');
      
      const dayEnquiries = enquiries.filter(e => {
        return new Date(e.date).toLocaleDateString('en-IN') === dateStr;
      });

      const dayName = date.toLocaleDateString('en-US', { weekday: 'short' });
      return { name: dayName, count: dayEnquiries.length };
    });

    return trend;
  }
};
