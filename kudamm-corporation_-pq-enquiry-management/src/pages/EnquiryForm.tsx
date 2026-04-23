
import React, { useState, useEffect } from 'react';
import { 
  Building2, 
  User as UserIcon, 
  Smartphone, 
  Mail, 
  MapPin, 
  Globe, 
  Briefcase, 
  AlertCircle,
  FileText,
  ChevronRight,
  ChevronLeft,
  Search,
  CheckCircle2,
  Save,
  ArrowRight,
  IndianRupee,
  Target,
  ArrowLeft
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { enquiryService } from '../services/enquiryService';
import { engineerService } from '../services/engineerService';
import { useNavigate, useParams } from 'react-router-dom';
import { LeadSourceType, RequirementType, EnquiryStatus, UrgencyLevel, Enquiry, User } from '../types';
import { LEAD_SOURCE_TYPES, REQUIREMENT_TYPES, ENQUIRY_STATUSES, URGENCY_LEVELS, STATES, INDUSTRY_TYPES } from '../constants';

export default function EnquiryForm() {
  const { id } = useParams();
  const { user } = useAuth();
  const navigate = useNavigate();
  const [step, setStep] = useState(1);
  const [loading, setLoading] = useState(false);
  const [fetching, setFetching] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [engineers, setEngineers] = useState<User[]>([]);

  const [formData, setFormData] = useState<Partial<Enquiry>>({
    companyName: '',
    industryType: 'Manufacturing',
    contactPerson: '',
    mobileNumber: '',
    email: '',
    city: '',
    state: 'Maharashtra',
    sourceType: 'IndiaMART',
    assignedEngineerId: user?.id || '',
    assignedEngineerName: user?.name || '',
    requirements: [],
    urgency: 'Medium',
    status: 'New Enquiry',
    estimatedValue: 0,
    estimatedPotential: 0,
    issueSummary: '',
    applicationDetails: '',
    conversionProbability: 50,
    siteVisitRequired: false,
    followupPriority: 'Medium',
  });

  useEffect(() => {
    const list = engineerService.getEngineers();
    setEngineers(list.filter(e => e.isActive));
    
    if (id) {
      const fetchEnquiry = async () => {
        setFetching(true);
        try {
          const data = await enquiryService.getEnquiryById(id);
          if (data) {
            setFormData(data);
          }
        } catch (err) {
          console.error('Fetch failed:', err);
        } finally {
          setFetching(false);
        }
      };
      fetchEnquiry();
    }
  }, [id]);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleRequirementToggle = (req: RequirementType) => {
    setFormData(prev => {
      const current = prev.requirements || [];
      const updated = current.includes(req)
        ? current.filter(r => r !== req)
        : [...current, req];
      return { ...prev, requirements: updated };
    });
  };

  const handleSubmit = async () => {
    if (!user) return;
    setLoading(true);
    setError(null);
    try {
      if (id) {
        await enquiryService.updateEnquiry(id, formData);
        navigate(`/enquiries/${id}`);
      } else {
        const docId = await enquiryService.createEnquiry(formData as Enquiry);
        navigate(`/enquiries/${docId}`);
      }
    } catch (err: any) {
      setError(err.message || 'System fault during lead synchronization');
    } finally {
      setLoading(false);
    }
  };

  const totalSteps = 3;

  if (fetching) {
    return (
      <div className="h-96 flex flex-col items-center justify-center font-mono space-y-4">
        <div className="w-12 h-12 border-4 border-accent/20 border-t-accent rounded-full animate-spin" />
        <p className="text-[10px] uppercase tracking-[0.3em] font-bold text-text-muted">Synching Protocol Parameters</p>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto space-y-10 animate-in fade-in slide-in-from-bottom-10 duration-1000 pb-20">
      {/* Dynamic Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div className="flex flex-col gap-4">
          <button 
            onClick={() => navigate(-1)}
            className="flex items-center gap-2 text-[10px] font-black uppercase tracking-widest text-text-muted hover:text-accent transition-colors group w-fit"
          >
            <ArrowLeft className="w-3.5 h-3.5 group-hover:-translate-x-1 transition-transform" /> Back
          </button>
          <div>
            <h2 className="text-4xl font-black tracking-tight text-text-primary uppercase">
              {id ? 'Edit Enquiry' : 'Add New Enquiry'}
            </h2>
            <p className="text-sm text-text-muted font-medium mt-1">Enter lead details below for sales tracking</p>
          </div>
        </div>
      </div>

      {error && (
        <div className="p-4 bg-rose-50 border border-rose-200 rounded-xl flex items-center gap-3 text-rose-700 animate-in shake duration-500">
          <AlertCircle className="w-5 h-5" />
          <p className="text-xs font-bold uppercase tracking-wide">{error}</p>
        </div>
      )}

      {/* Modern Form Body */}
      <div className="sleek-card overflow-hidden">
        <div className="p-8 md:p-12 space-y-10">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="space-y-2">
              <label className="text-[10px] font-black text-text-muted uppercase tracking-[0.2em] ml-1">Date</label>
              <input 
                type="date" 
                name="date" 
                className="sleek-input h-14 font-bold text-sm" 
                value={formData.date?.split('T')[0]}
                onChange={handleInputChange}
                required
              />
            </div>
            <div className="space-y-2">
              <label className="text-[10px] font-black text-text-muted uppercase tracking-[0.2em] ml-1">Company Name</label>
              <div className="relative group">
                <Building2 className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-text-muted group-focus-within:text-accent transition-colors" />
                <input 
                  type="text" 
                  name="companyName" 
                  className="sleek-input h-14 pl-12 font-bold text-sm" 
                  placeholder="Enter Company Name"
                  value={formData.companyName}
                  onChange={handleInputChange}
                  required
                />
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="space-y-2">
              <label className="text-[10px] font-black text-text-muted uppercase tracking-[0.2em] ml-1">Contact Person</label>
              <div className="relative group">
                <UserIcon className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-text-muted group-focus-within:text-accent transition-colors" />
                <input 
                  type="text" 
                  name="contactPerson" 
                  className="sleek-input h-14 pl-12 font-bold text-sm" 
                  placeholder="Contact Person Name"
                  value={formData.contactPerson}
                  onChange={handleInputChange}
                  required
                />
              </div>
            </div>
            <div className="space-y-2">
              <label className="text-[10px] font-black text-text-muted uppercase tracking-[0.2em] ml-1">Mobile Number</label>
              <div className="relative group">
                <Smartphone className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-text-muted group-focus-within:text-accent transition-colors" />
                <input 
                  type="text" 
                  name="mobileNumber" 
                  className="sleek-input h-14 pl-12 font-bold text-sm" 
                  placeholder="Mobile Number"
                  value={formData.mobileNumber}
                  onChange={handleInputChange}
                  required
                />
              </div>
            </div>
            <div className="space-y-2">
              <label className="text-[10px] font-black text-text-muted uppercase tracking-[0.2em] ml-1">Email</label>
              <div className="relative group">
                <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-text-muted group-focus-within:text-accent transition-colors" />
                <input 
                  type="email" 
                  name="email" 
                  className="sleek-input h-14 pl-12 font-bold text-sm" 
                  placeholder="Email Address"
                  value={formData.email}
                  onChange={handleInputChange}
                  required
                />
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="space-y-2">
              <label className="text-[10px] font-black text-text-muted uppercase tracking-[0.2em] ml-1">City</label>
              <div className="relative group">
                <MapPin className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-text-muted group-focus-within:text-accent transition-colors" />
                <input 
                  type="text" 
                  name="city" 
                  className="sleek-input h-14 pl-12 font-bold text-sm" 
                  placeholder="City"
                  value={formData.city}
                  onChange={handleInputChange}
                  required
                />
              </div>
            </div>
            <div className="space-y-2">
              <label className="text-[10px] font-black text-text-muted uppercase tracking-[0.2em] ml-1">State</label>
              <select name="state" className="sleek-input h-14 font-bold text-sm" value={formData.state} onChange={handleInputChange} required>
                {STATES.map(state => <option key={state} value={state}>{state}</option>)}
              </select>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="space-y-2">
              <label className="text-[10px] font-black text-text-muted uppercase tracking-[0.2em] ml-1">Source Type</label>
              <select name="sourceType" className="sleek-input h-14 font-bold text-sm" value={formData.sourceType} onChange={handleInputChange} required>
                {LEAD_SOURCE_TYPES.map(source => <option key={source} value={source}>{source}</option>)}
              </select>
            </div>
            <div className="space-y-2">
              <label className="text-[10px] font-black text-text-muted uppercase tracking-[0.2em] ml-1">Status</label>
              <select name="status" className="sleek-input h-14 font-bold text-sm" value={formData.status} onChange={handleInputChange} required>
                {ENQUIRY_STATUSES.map(status => <option key={status} value={status}>{status}</option>)}
              </select>
            </div>
          </div>

          <div className="space-y-4">
            <label className="text-[10px] font-black text-text-muted uppercase tracking-[0.2em] ml-1">Requirement (SVG / AHF / PQ Study)</label>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {REQUIREMENT_TYPES.map(type => (
                <button
                  key={type}
                  type="button"
                  onClick={() => handleRequirementToggle(type as RequirementType)}
                  className={`p-4 rounded-xl border text-[11px] font-black uppercase text-left transition-all ${
                    formData.requirements?.includes(type as RequirementType)
                    ? 'bg-accent border-accent text-white shadow-lg shadow-accent/20'
                    : 'bg-bg-main border-border text-text-muted hover:border-accent hover:text-accent'
                  }`}
                >
                  {type}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="space-y-2">
              <label className="text-[10px] font-black text-text-muted uppercase tracking-[0.2em] ml-1">Total Value (₹)</label>
              <div className="relative group">
                <IndianRupee className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-text-muted group-focus-within:text-accent transition-colors" />
                <input 
                  type="number" 
                  name="estimatedValue" 
                  className="sleek-input h-14 pl-12 font-bold text-sm text-accent" 
                  placeholder="Enter total value"
                  value={formData.estimatedValue}
                  onChange={handleInputChange}
                />
              </div>
            </div>
            {(user?.role === 'ADMIN' || user?.role === 'SUPER_ADMIN' || user?.role === 'ENGINEER') && !id && (
              <div className="space-y-2">
                <label className="text-[10px] font-black text-text-muted uppercase tracking-[0.2em] ml-1">Assign Engineer</label>
                <select 
                  name="assignedEngineerId" 
                  className="sleek-input h-14 font-bold text-sm disabled:opacity-50 disabled:cursor-not-allowed" 
                  value={formData.assignedEngineerId} 
                  disabled={user?.role === 'ENGINEER'}
                  onChange={(e) => {
                    const eng = engineers.find(eng => eng.id === e.target.value);
                    setFormData({
                      ...formData,
                      assignedEngineerId: e.target.value,
                      assignedEngineerName: eng?.name || ''
                    });
                  }}
                >
                  <option value="">Select Engineer</option>
                  {engineers.map(eng => (
                    <option key={eng.id} value={eng.id}>{eng.name}</option>
                  ))}
                </select>
              </div>
            )}
          </div>

          <div className="space-y-2">
            <label className="text-[10px] font-black text-text-muted uppercase tracking-[0.2em] ml-1">Remarks</label>
            <textarea 
              name="remarks" 
              rows={4} 
              className="sleek-input p-6 font-medium text-sm leading-relaxed" 
              placeholder="Enter context or specific details..."
              value={formData.remarks}
              onChange={handleInputChange}
            ></textarea>
          </div>
        </div>

        {/* Form Footer Action Bar */}
        <div className="bg-bg-main p-8 border-t border-border flex items-center justify-end gap-6">
          <button 
            type="button"
            onClick={() => navigate(-1)}
            className="text-[10px] font-black text-text-muted uppercase tracking-widest hover:text-text-primary transition-colors"
          >
            Cancel
          </button>
          <button 
            onClick={handleSubmit}
            disabled={loading}
            className="sleek-btn-primary h-14 px-12 bg-accent hover:bg-accent/90 shadow-xl shadow-accent/20"
          >
            {loading ? (
              <div className="w-6 h-6 border-4 border-white/30 border-t-white rounded-full animate-spin" />
            ) : (
              <>
                <Save className="w-5 h-5 mr-3" />
                {id ? 'Edit Enquiry' : 'Save Enquiry'}
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
}
