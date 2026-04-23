
import React, { useState, useEffect } from 'react';
import { 
  Search, 
  Filter, 
  Download, 
  MoreHorizontal, 
  Eye, 
  Edit3, 
  Trash2,
  ArrowUpDown,
  MapPin,
  Calendar,
  User,
  Phone,
  PlusCircle,
  ChevronLeft,
  ChevronRight,
  Database,
  X,
  UserCheck,
  Tag,
  Activity,
  Milestone,
  CheckCircle2
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { Enquiry, EnquiryStatus, User as UserType } from '../types';
import { enquiryService } from '../services/enquiryService';
import { engineerService } from '../services/engineerService';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import { LEAD_SOURCE_TYPES, REQUIREMENT_TYPES, ENQUIRY_STATUSES, STATES } from '../constants';
import ConfirmDialog from '../components/ConfirmDialog';

function StatusBadge({ status }: { status: EnquiryStatus }) {
  const getColors = () => {
    switch (status) {
      case 'New Enquiry': return 'bg-blue-50 text-blue-700 border-blue-200';
      case 'Order Closed Won': return 'bg-emerald-50 text-emerald-700 border-emerald-200';
      case 'Order Closed Lost': return 'bg-rose-50 text-rose-700 border-rose-200';
      case 'Technical Discussion': return 'bg-violet-50 text-violet-700 border-violet-200';
      case 'Quotation Sent': return 'bg-amber-50 text-amber-700 border-amber-200';
      case 'PO Received': return 'bg-cyan-50 text-cyan-700 border-cyan-200';
      default: return 'bg-slate-50 text-slate-700 border-slate-200';
    }
  };

  return (
    <span className={`px-2.5 py-1 text-[10px] font-extrabold uppercase border rounded-full ${getColors()} tracking-wider shadow-sm inline-flex items-center gap-1.5`}>
      <div className={`w-1.5 h-1.5 rounded-full ${getColors().split(' ')[1].replace('text-', 'bg-')}`} />
      {status}
    </span>
  );
}

export default function EnquiryList() {
  const navigate = useNavigate();
  const { user } = useAuth();
  const [enquiries, setEnquiries] = useState<Enquiry[]>([]);
  const [engineers, setEngineers] = useState<UserType[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  
  // Filters State
  const [filters, setFilters] = useState({
    engineerId: '',
    sourceType: '',
    requirementType: '',
    status: '',
    city: '',
    state: '',
    startDate: '',
    endDate: ''
  });

  const [isFilterOpen, setIsFilterOpen] = useState(false);
  const [deleteConfirm, setDeleteConfirm] = useState<{ isOpen: boolean; id: string | null }>({ isOpen: false, id: null });
  const [showToast, setShowToast] = useState(false);

  const loadEnquiries = async () => {
    if (!user) return;
    try {
      setLoading(true);
      const engData = engineerService.getEngineers();
      setEngineers(engData);

      const data = await enquiryService.getAllEnquiries(user.role, user.id);
      setEnquiries(data || []);
    } catch (error) {
      console.error('Fetch failed:', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadEnquiries();
  }, [user]);

  const filteredEnquiries = enquiries.filter(e => {
    const matchesSearch = 
      e.companyName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      e.enquiryId.toLowerCase().includes(searchTerm.toLowerCase()) ||
      e.mobileNumber.includes(searchTerm) ||
      e.contactPerson.toLowerCase().includes(searchTerm.toLowerCase());

    const matchesEngineer = filters.engineerId === '' || e.assignedEngineerId === filters.engineerId;
    const matchesSource = filters.sourceType === '' || e.sourceType === filters.sourceType;
    const matchesReq = filters.requirementType === '' || e.requirements.includes(filters.requirementType as any);
    const matchesStatus = filters.status === '' || e.status === filters.status;
    const matchesCity = filters.city === '' || e.city.toLowerCase().includes(filters.city.toLowerCase());
    const matchesState = filters.state === '' || e.state === filters.state;
    
    let matchesDate = true;
    if (filters.startDate && e.date) {
      matchesDate = matchesDate && new Date(e.date) >= new Date(filters.startDate);
    }
    if (filters.endDate && e.date) {
      matchesDate = matchesDate && new Date(e.date) <= new Date(filters.endDate);
    }

    return matchesSearch && matchesEngineer && matchesSource && matchesReq && matchesStatus && matchesCity && matchesState && matchesDate;
  });

  const resetFilters = () => {
    setFilters({
      engineerId: '',
      sourceType: '',
      requirementType: '',
      status: '',
      city: '',
      state: '',
      startDate: '',
      endDate: ''
    });
  };

  const activeFilterCount = Object.values(filters).filter(v => v !== '').length;

  const handleDelete = async () => {
    if (deleteConfirm.id) {
      await enquiryService.deleteEnquiry(deleteConfirm.id);
      await loadEnquiries();
      setShowToast(true);
      setTimeout(() => setShowToast(false), 3000);
    }
  };

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-6 duration-1000">
      {/* Toast Notification */}
      <AnimatePresence>
        {showToast && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="fixed top-24 right-8 z-[60] bg-emerald-600 text-white px-6 py-4 rounded-2xl shadow-2xl shadow-emerald-600/30 flex items-center gap-3 border border-emerald-500"
          >
            <div className="w-8 h-8 bg-white/20 rounded-lg flex items-center justify-center">
              <CheckCircle2 className="w-5 h-5" />
            </div>
            <p className="text-xs font-black uppercase tracking-widest">Enquiry deleted successfully</p>
          </motion.div>
        )}
      </AnimatePresence>

      <ConfirmDialog 
        isOpen={deleteConfirm.isOpen}
        onClose={() => setDeleteConfirm({ isOpen: false, id: null })}
        onConfirm={handleDelete}
        title="Confirm Delete"
        message="Are you sure you want to delete this enquiry? This action cannot be undone and will be logged in the system."
        confirmLabel="Yes, Delete"
        cancelLabel="Cancel"
      />

      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 border-b border-border pb-8">
        <div>
          <h2 className="text-3xl font-black tracking-tight text-text-primary uppercase">Kudamm Corporation</h2>
          <p className="text-sm text-text-muted font-medium mt-1">PQ Enquiry Management Master Sheet</p>
        </div>
        <div className="flex items-center gap-3">
          <div className="relative group">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-text-muted transition-colors group-focus-within:text-accent" />
            <input 
              type="text" 
              placeholder="Search by ID, Company, Person..."
              className="pl-10 pr-4 py-2.5 bg-white border border-border rounded-xl text-xs w-72 focus:ring-4 focus:ring-accent/10 focus:border-accent focus:outline-none transition-all shadow-sm"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
          <button 
            onClick={() => setIsFilterOpen(!isFilterOpen)}
            className={`sleek-btn-secondary p-2.5 relative ${isFilterOpen || activeFilterCount > 0 ? 'border-accent text-accent' : ''}`}
          >
            <Filter className="w-4 h-4" />
            {activeFilterCount > 0 && (
              <span className="absolute -top-1 -right-1 w-4 h-4 bg-accent text-white text-[9px] font-black rounded-full flex items-center justify-center">
                {activeFilterCount}
              </span>
            )}
          </button>
          <button className="sleek-btn-secondary p-2.5">
            <Download className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Filter Matrix */}
      {isFilterOpen && (
        <div className="sleek-card p-8 bg-bg-main border-accent/20 animate-in slide-in-from-top-4 duration-500">
          <div className="flex items-center justify-between mb-6">
            <h4 className="text-[10px] font-black uppercase tracking-widest text-accent flex items-center gap-2">
              <Filter className="w-3.5 h-3.5" /> Analytical Filter Matrix
            </h4>
            <button onClick={resetFilters} className="text-[9px] font-black uppercase tracking-widest text-text-muted hover:text-rose-600 transition-colors">Reset All Filters</button>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            <div className="space-y-1.5">
              <label className="text-[9px] font-black text-text-muted uppercase tracking-widest ml-1">Assigned Engineer</label>
              <select 
                className="sleek-input h-11 text-[11px] font-bold"
                value={filters.engineerId}
                onChange={(e) => setFilters({...filters, engineerId: e.target.value})}
              >
                <option value="">All Engineers</option>
                {engineers.map(eng => <option key={eng.id} value={eng.id}>{eng.name}</option>)}
              </select>
            </div>
            <div className="space-y-1.5">
              <label className="text-[9px] font-black text-text-muted uppercase tracking-widest ml-1">Source Type</label>
              <select 
                className="sleek-input h-11 text-[11px] font-bold"
                value={filters.sourceType}
                onChange={(e) => setFilters({...filters, sourceType: e.target.value})}
              >
                <option value="">All Sources</option>
                {LEAD_SOURCE_TYPES.map(s => <option key={s} value={s}>{s}</option>)}
              </select>
            </div>
            <div className="space-y-1.5">
              <label className="text-[9px] font-black text-text-muted uppercase tracking-widest ml-1">Requirement</label>
              <select 
                className="sleek-input h-11 text-[11px] font-bold"
                value={filters.requirementType}
                onChange={(e) => setFilters({...filters, requirementType: e.target.value})}
              >
                <option value="">All Requirements</option>
                {REQUIREMENT_TYPES.map(r => <option key={r} value={r}>{r}</option>)}
              </select>
            </div>
            <div className="space-y-1.5">
              <label className="text-[9px] font-black text-text-muted uppercase tracking-widest ml-1">Status</label>
              <select 
                className="sleek-input h-11 text-[11px] font-bold"
                value={filters.status}
                onChange={(e) => setFilters({...filters, status: e.target.value})}
              >
                <option value="">All Statuses</option>
                {ENQUIRY_STATUSES.map(s => <option key={s} value={s}>{s}</option>)}
              </select>
            </div>
            <div className="space-y-1.5">
              <label className="text-[9px] font-black text-text-muted uppercase tracking-widest ml-1">City</label>
              <input 
                className="sleek-input h-11 text-[11px] font-bold px-4"
                placeholder="Search City..."
                value={filters.city}
                onChange={(e) => setFilters({...filters, city: e.target.value})}
              />
            </div>
            <div className="space-y-1.5">
              <label className="text-[9px] font-black text-text-muted uppercase tracking-widest ml-1">State</label>
              <select 
                className="sleek-input h-11 text-[11px] font-bold"
                value={filters.state}
                onChange={(e) => setFilters({...filters, state: e.target.value})}
              >
                <option value="">All States</option>
                {STATES.map(s => <option key={s} value={s}>{s}</option>)}
              </select>
            </div>
            <div className="space-y-1.5">
              <label className="text-[9px] font-black text-text-muted uppercase tracking-widest ml-1">Start Date</label>
              <input 
                type="date"
                className="sleek-input h-11 text-[11px] font-bold"
                value={filters.startDate}
                onChange={(e) => setFilters({...filters, startDate: e.target.value})}
              />
            </div>
            <div className="space-y-1.5">
              <label className="text-[9px] font-black text-text-muted uppercase tracking-widest ml-1">End Date</label>
              <input 
                type="date"
                className="sleek-input h-11 text-[11px] font-bold"
                value={filters.endDate}
                onChange={(e) => setFilters({...filters, endDate: e.target.value})}
              />
            </div>
          </div>
        </div>
      )}

      {loading ? (
        <div className="h-96 flex flex-col items-center justify-center font-mono space-y-4">
          <div className="w-12 h-12 border-4 border-accent/20 border-t-accent rounded-full animate-spin" />
          <p className="text-[10px] uppercase tracking-[0.3em] font-bold text-text-muted animate-pulse">Synchronizing Global Records</p>
        </div>
      ) : (
        <div className="sleek-card overflow-hidden flex flex-col min-h-[600px]">
          <div className="overflow-x-auto flex-1">
            <div className="min-w-[2100px]">
              <table className="w-full text-left border-separate border-spacing-0">
                <thead>
                  <tr className="bg-bg-main border-b border-border">
                    <th className="p-5 text-[10px] font-black uppercase tracking-widest text-text-muted sticky left-0 bg-bg-main z-10 w-40 border-b border-border">Date</th>
                    <th className="p-5 text-[10px] font-black uppercase tracking-widest text-text-muted min-w-[180px] border-b border-border text-center">Engineer Name</th>
                    <th className="p-5 text-[10px] font-black uppercase tracking-widest text-text-muted min-w-[220px] border-b border-border">Company Name</th>
                    <th className="p-5 text-[10px] font-black uppercase tracking-widest text-text-muted min-w-[140px] border-b border-border text-center">City</th>
                    <th className="p-5 text-[10px] font-black uppercase tracking-widest text-text-muted min-w-[140px] border-b border-border text-center">State</th>
                    <th className="p-5 text-[10px] font-black uppercase tracking-widest text-text-muted min-w-[150px] border-b border-border text-center">Mobile Number</th>
                    <th className="p-5 text-[10px] font-black uppercase tracking-widest text-text-muted min-w-[200px] border-b border-border">Email Authority</th>
                    <th className="p-5 text-[10px] font-black uppercase tracking-widest text-text-muted min-w-[150px] border-b border-border text-center">Source Type</th>
                    <th className="p-5 text-[10px] font-black uppercase tracking-widest text-text-muted min-w-[200px] border-b border-border text-center">Requirement</th>
                    <th className="p-5 text-[10px] font-black uppercase tracking-widest text-text-muted min-w-[160px] border-b border-border text-center">Status</th>
                    <th className="p-5 text-[10px] font-black uppercase tracking-widest text-text-muted text-right min-w-[150px] border-b border-border">Total Value</th>
                    <th className="p-5 text-[10px] font-black uppercase tracking-widest text-text-muted min-w-[300px] border-b border-border">Remarks</th>
                    <th className="p-5 text-[10px] font-black uppercase tracking-widest text-text-muted sticky right-0 bg-bg-main z-10 w-28 border-l border-border border-b border-border text-center">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border">
                  {filteredEnquiries.length === 0 ? (
                    <tr>
                      <td colSpan={13} className="p-20 text-center bg-white">
                        <div className="flex flex-col items-center justify-center opacity-30">
                          <Database className="w-12 h-12 mb-4" />
                          <p className="text-sm font-bold uppercase tracking-widest text-text-primary">No matching records found in central vault</p>
                        </div>
                      </td>
                    </tr>
                  ) : (
                    filteredEnquiries.map((enquiry) => {
                      const canEdit = user?.role === 'ADMIN' || user?.role === 'SUPER_ADMIN' || enquiry.assignedEngineerId === user?.id;
                      
                      return (
                        <tr 
                          key={enquiry.id} 
                          className="group hover:bg-bg-main/50 transition-all cursor-pointer bg-white"
                        >
                          <td className="p-5 sticky left-0 bg-white group-hover:bg-bg-main transition-colors border-r border-border/50 align-middle" onClick={() => navigate(`/enquiries/${enquiry.id}`)}>
                            <div className="flex flex-col">
                              <span className="text-[11px] font-black text-text-primary">
                                {enquiry.date ? new Date(enquiry.date).toLocaleDateString('en-IN') : 'Recent'}
                              </span>
                              <span className="text-[9px] font-bold text-text-muted uppercase tracking-tighter">{enquiry.enquiryId}</span>
                            </div>
                          </td>
                          <td className="p-5 text-center align-middle" onClick={() => navigate(`/enquiries/${enquiry.id}`)}>
                             <span className="text-[11px] font-black text-text-primary uppercase tracking-tight">{enquiry.assignedEngineerName}</span>
                          </td>
                          <td className="p-5 text-left align-middle" onClick={() => navigate(`/enquiries/${enquiry.id}`)}>
                            <span className="text-[11px] font-black text-text-primary uppercase truncate block w-full">{enquiry.companyName}</span>
                          </td>
                          <td className="p-5 text-[11px] font-bold text-text-muted uppercase text-center align-middle" onClick={() => navigate(`/enquiries/${enquiry.id}`)}>{enquiry.city || '—'}</td>
                          <td className="p-5 text-[11px] font-bold text-text-muted uppercase text-center align-middle" onClick={() => navigate(`/enquiries/${enquiry.id}`)}>{enquiry.state || '—'}</td>
                          <td className="p-5 text-[11px] font-mono font-black text-text-primary text-center align-middle" onClick={() => navigate(`/enquiries/${enquiry.id}`)}>{enquiry.mobileNumber || '—'}</td>
                          <td className="p-5 text-[11px] font-bold text-accent text-left align-middle" onClick={() => navigate(`/enquiries/${enquiry.id}`)}>{enquiry.email || '—'}</td>
                          <td className="p-5 text-center align-middle" onClick={() => navigate(`/enquiries/${enquiry.id}`)}>
                             <span className={`px-2.5 py-1 rounded text-[10px] font-black uppercase border ${enquiry.sourceType === 'IndiaMART' ? 'bg-amber-50 text-amber-700 border-amber-200 shadow-sm shadow-amber-900/5' : 'bg-slate-50 text-slate-700 border-slate-200'}`}>
                               {enquiry.sourceType}
                             </span>
                          </td>
                          <td className="p-5 align-middle" onClick={() => navigate(`/enquiries/${enquiry.id}`)}>
                             <div className="flex flex-wrap justify-center gap-1.5 line-clamp-2">
                               {enquiry.requirements?.map(r => (
                                 <span key={r} className="px-2 py-0.5 bg-white border border-border rounded text-[9px] font-black text-text-primary uppercase shadow-sm">{r}</span>
                               ))}
                             </div>
                          </td>
                          <td className="p-5 text-center align-middle" onClick={() => navigate(`/enquiries/${enquiry.id}`)}>
                            <StatusBadge status={enquiry.status as EnquiryStatus} />
                          </td>
                          <td className="p-5 text-right align-middle" onClick={() => navigate(`/enquiries/${enquiry.id}`)}>
                            <span className="text-[11px] font-black font-mono text-text-primary">
                              ₹{enquiry.estimatedValue?.toLocaleString('en-IN')}
                            </span>
                          </td>
                          <td className="p-5 text-left align-middle" onClick={() => navigate(`/enquiries/${enquiry.id}`)}>
                            <p className="text-[11px] font-medium text-text-muted max-w-[280px] line-clamp-2 italic leading-relaxed">
                              {enquiry.remarks || '—'}
                            </p>
                          </td>
                          <td className="p-5 sticky right-0 bg-white group-hover:bg-bg-main transition-colors border-l border-border align-middle">
                            <div className="flex items-center justify-center gap-2.5">
                              <button 
                                onClick={(e) => { e.stopPropagation(); navigate(`/enquiries/${enquiry.id}`); }}
                                className="p-2 bg-white border border-border rounded-xl text-text-muted hover:bg-accent hover:text-white hover:border-accent hover:shadow-lg hover:shadow-accent/20 transition-all"
                              >
                                <Eye className="w-4 h-4" />
                              </button>
                              {canEdit && (
                                <>
                                  <button 
                                    onClick={(e) => { e.stopPropagation(); navigate(`/enquiries/${enquiry.id}/edit`); }}
                                    className="p-2 bg-white border border-border rounded-xl text-text-muted hover:bg-emerald-600 hover:text-white hover:border-emerald-600 hover:shadow-lg hover:shadow-emerald-600/20 transition-all"
                                    title="Edit Enquiry"
                                  >
                                    <Edit3 className="w-4 h-4" />
                                  </button>
                                  <button 
                                    onClick={(e) => { 
                                      e.stopPropagation(); 
                                      setDeleteConfirm({ isOpen: true, id: enquiry.id });
                                    }}
                                    className="p-2 bg-white border border-border rounded-xl text-text-muted hover:bg-rose-600 hover:text-white hover:border-rose-600 hover:shadow-lg hover:shadow-rose-600/20 transition-all"
                                    title="Delete Enquiry"
                                  >
                                    <Trash2 className="w-4 h-4" />
                                  </button>
                                </>
                              )}
                            </div>
                          </td>
                        </tr>
                      );
                    })
                  )}
                </tbody>
              </table>
            </div>
          </div>
          
          <div className="bg-bg-main/50 border-t border-border p-5 flex items-center justify-between shadow-inner">
            <div className="flex items-center gap-4">
              <p className="text-[10px] font-bold text-text-muted uppercase tracking-widest">
                Showing <span className="text-text-primary text-xs">{filteredEnquiries.length}</span> Assets Synchronized
              </p>
              <div className="h-4 w-px bg-border"></div>
              <button className="text-[10px] font-black text-accent uppercase tracking-widest hover:underline">Download Master Sheet Audit CSV</button>
            </div>
            
            <div className="flex items-center gap-2">
              <button className="p-2 rounded-lg border border-border bg-white text-text-muted hover:bg-accent hover:text-white transition-all shadow-sm">
                <ChevronLeft className="w-4 h-4" />
              </button>
              <div className="flex gap-1">
                <button className="w-8 h-8 rounded-lg bg-accent text-white text-[11px] font-black shadow-lg shadow-accent/20">1</button>
                <button className="w-8 h-8 rounded-lg hover:bg-bg-main text-text-muted text-[11px] font-bold">2</button>
              </div>
              <button className="p-2 rounded-lg border border-border bg-white text-text-muted hover:bg-accent hover:text-white transition-all shadow-sm">
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
