
import { useState, useEffect } from 'react';
import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import { 
  ArrowLeft, 
  Search, 
  Filter, 
  FileText, 
  CheckCircle2, 
  XCircle, 
  Clock, 
  IndianRupee,
  Calendar,
  Layers,
  ChevronRight,
  PlusCircle,
  X,
  Save,
  User,
  MapPin,
  Edit3,
  Eye,
  Trash2
} from 'lucide-react';
import { Enquiry, EnquiryStatus, User as UserType } from '../types';
import { enquiryService } from '../services/enquiryService';
import { engineerService } from '../services/engineerService';
import { useAuth } from '../context/AuthContext';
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

export default function EngineerLeadsView() {
  const { id } = useParams();
  const { user: currentUser } = useAuth();
  const navigate = useNavigate();
  const [engineer, setEngineer] = useState<UserType | null>(null);
  const [enquiries, setEnquiries] = useState<Enquiry[]>([]);
  const [stats, setStats] = useState({ total: 0, won: 0, lost: 0, pending: 0, pipelineValue: 0 });
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [deleteConfirm, setDeleteConfirm] = useState<{ isOpen: boolean; id: string | null }>({ isOpen: false, id: null });
  const [showToast, setShowToast] = useState(false);

  // New Enquiry Form State
  const [newEnquiry, setNewEnquiry] = useState<Partial<Enquiry>>({
    date: new Date().toISOString().split('T')[0],
    sourceType: 'IndiaMART',
    companyName: '',
    industryType: '',
    contactPerson: '',
    mobileNumber: '',
    email: '',
    city: '',
    state: '',
    requirements: [],
    issueSummary: '',
    estimatedValue: 0,
    status: 'New Enquiry',
    followupPriority: 'Medium',
    conversionProbability: 50
  });

  useEffect(() => {
    if (id) {
      loadData();
    }
  }, [id]);

  const loadData = async () => {
    if (!id) return;
    const eng = engineerService.getEngineerById(id);
    if (!eng) {
      navigate('/engineers');
      return;
    }
    setEngineer(eng);

    const allLeads = await enquiryService.getAllEnquiries('ADMIN', 'admin-1');
    const engLeads = allLeads.filter(e => e.assignedEngineerId === id);
    setEnquiries(engLeads);

    const s = await enquiryService.getEngineerStats(id);
    setStats(s);
  };

  const handleCreateEnquiry = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!engineer) return;

    const enquiryData: Partial<Enquiry> = {
      ...newEnquiry,
      assignedEngineerId: engineer.id,
      assignedEngineerName: engineer.name,
      createdBy: currentUser?.id || 'system',
      createdByName: currentUser?.name || 'System User',
    };

    await enquiryService.createEnquiry(enquiryData);
    setIsAddModalOpen(false);
    loadData(); // Refresh list and stats

    // Reset form
    setNewEnquiry({
      date: new Date().toISOString().split('T')[0],
      sourceType: 'IndiaMART',
      companyName: '',
      industryType: '',
      contactPerson: '',
      mobileNumber: '',
      email: '',
      city: '',
      state: '',
      requirements: [],
      issueSummary: '',
      estimatedValue: 0,
      status: 'New Enquiry',
      followupPriority: 'Medium',
      conversionProbability: 50
    });
  };

  const filteredEnquiries = enquiries.filter(enq => {
    const matchesSearch = enq.companyName.toLowerCase().includes(searchTerm.toLowerCase()) || 
                         enq.enquiryId.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = statusFilter === 'All' || enq.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  const handleDelete = async () => {
    if (deleteConfirm.id) {
      await enquiryService.deleteEnquiry(deleteConfirm.id);
      await loadData();
      setShowToast(true);
      setTimeout(() => setShowToast(false), 3000);
    }
  };

  if (!engineer) return null;

  return (
    <div className="space-y-10 animate-in fade-in duration-1000 pb-20">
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
        message="Are you sure you want to delete this enquiry? This action cannot be undone."
        confirmLabel="Yes, Delete"
        cancelLabel="Cancel"
      />

      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-border pb-8">
        <div className="space-y-4">
          {(currentUser?.role === 'ADMIN' || currentUser?.role === 'SUPER_ADMIN') && (
            <button 
              onClick={() => navigate('/engineers')}
              className="flex items-center gap-2 text-[10px] font-black uppercase tracking-widest text-text-muted hover:text-accent transition-colors group"
            >
              <ArrowLeft className="w-3.5 h-3.5 group-hover:-translate-x-1 transition-transform" /> Back to Team Management
            </button>
          )}
          <div>
            <h2 className="text-4xl font-black tracking-tight text-text-primary uppercase">Assigned Enquiries: {engineer.name}</h2>
            <p className="text-sm text-text-muted font-medium mt-1">Granular analysis of active enquiry portfolio and conversion track</p>
          </div>
        </div>
        <div className="flex gap-4">
          <button 
            onClick={() => setIsAddModalOpen(true)}
            className="sleek-btn-primary h-12 px-8 shadow-lg shadow-accent/20"
          >
            <PlusCircle className="w-4 h-4" /> 
            Add New Enquiry
          </button>
        </div>
      </div>

      {/* KPI Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-6">
        <div className="sleek-card p-6 bg-bg-main border-border/60">
          <p className="text-[10px] font-black uppercase tracking-widest text-text-muted mb-2 opacity-60">Total Enquiries</p>
          <p className="text-3xl font-black text-text-primary font-mono">{stats.total}</p>
        </div>
        <div className="sleek-card p-6 border-emerald-100 bg-emerald-50/30">
          <p className="text-[10px] font-black uppercase tracking-widest text-emerald-600 mb-2">Closed Won</p>
          <p className="text-3xl font-black text-emerald-600 font-mono">{stats.won}</p>
        </div>
        <div className="sleek-card p-6 border-rose-100 bg-rose-50/30">
          <p className="text-[10px] font-black uppercase tracking-widest text-rose-600 mb-2">Closed Lost</p>
          <p className="text-3xl font-black text-rose-600 font-mono">{stats.lost}</p>
        </div>
        <div className="sleek-card p-6 border-accent/10 bg-accent/[0.02]">
          <p className="text-[10px] font-black uppercase tracking-widest text-accent mb-2">Active Leads</p>
          <p className="text-3xl font-black text-accent font-mono">{stats.pending}</p>
        </div>
        <div className="sleek-card p-6 bg-text-primary border-transparent">
          <p className="text-[10px] font-black uppercase tracking-widest text-white/50 mb-2">Total Pipeline</p>
          <p className="text-2xl font-black text-white font-mono">₹{(stats.pipelineValue / 100000).toFixed(2)}L</p>
        </div>
      </div>

      {/* Leads Table Container */}
      <div className="sleek-card overflow-hidden">
        <div className="p-6 bg-bg-main border-b border-border flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <Layers className="w-5 h-5 text-accent" />
            <h5 className="text-[11px] font-black uppercase tracking-[0.2em] text-text-primary">Enquiry Sheet</h5>
          </div>
          
          <div className="flex flex-wrap items-center gap-3">
            <div className="relative group">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-text-muted group-focus-within:text-accent" />
              <input 
                type="text" 
                placeholder="Search leads..."
                className="pl-9 pr-4 py-2 bg-white border border-border rounded-lg text-[11px] font-bold w-48 focus:ring-4 focus:ring-accent/5 focus:border-accent outline-none"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
            
            <select 
              className="px-3 py-2 bg-white border border-border rounded-lg text-[11px] font-bold outline-none cursor-pointer focus:border-accent"
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
            >
              <option value="All">All Statuses</option>
              <option value="New Enquiry">New Enquiry</option>
              <option value="Quotation Sent">Quotation Sent</option>
              <option value="Negotiation/F-up">Negotiation</option>
              <option value="Order Closed Won">Closed Won</option>
              <option value="Order Closed Lost">Closed Lost</option>
            </select>
          </div>
        </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left border-separate border-spacing-0 min-w-[1800px]">
                <thead>
                  <tr className="border-b border-border bg-bg-main/50 text-center">
                    <th className="p-5 text-[10px] font-black uppercase tracking-widest text-text-muted sticky left-0 bg-bg-main z-10 w-40 border-b border-border">Date</th>
                    <th className="p-5 text-[10px] font-black uppercase tracking-widest text-text-muted min-w-[220px] border-b border-border text-left">Company Name</th>
                    <th className="p-5 text-[10px] font-black uppercase tracking-widest text-text-muted min-w-[140px] border-b border-border">City</th>
                    <th className="p-5 text-[10px] font-black uppercase tracking-widest text-text-muted min-w-[140px] border-b border-border">State</th>
                    <th className="p-5 text-[10px] font-black uppercase tracking-widest text-text-muted min-w-[150px] border-b border-border">Mobile Number</th>
                    <th className="p-5 text-[10px] font-black uppercase tracking-widest text-text-muted min-w-[200px] border-b border-border text-left">Email Authority</th>
                    <th className="p-5 text-[10px] font-black uppercase tracking-widest text-text-muted min-w-[150px] border-b border-border">Source Type</th>
                    <th className="p-5 text-[10px] font-black uppercase tracking-widest text-text-muted min-w-[200px] border-b border-border">Requirement</th>
                    <th className="p-5 text-[10px] font-black uppercase tracking-widest text-text-muted text-right min-w-[150px] border-b border-border">Total Value</th>
                    <th className="p-5 text-[10px] font-black uppercase tracking-widest text-text-muted min-w-[140px] border-b border-border">Status</th>
                    <th className="p-5 text-[10px] font-black uppercase tracking-widest text-text-muted min-w-[280px] border-b border-border text-left">Remarks</th>
                    <th className="p-5 sticky right-0 bg-bg-main z-10 w-28 border-l border-border border-b border-border">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border font-sans">
                  {filteredEnquiries.length > 0 ? (
                    filteredEnquiries.map((enq) => {
                      const canEdit = currentUser?.role === 'ADMIN' || currentUser?.role === 'SUPER_ADMIN' || enq.assignedEngineerId === currentUser?.id;
                      
                      return (
                        <tr key={enq.id} className="hover:bg-bg-main transition-all group cursor-pointer text-center bg-white">
                          <td className="p-5 sticky left-0 bg-white group-hover:bg-bg-main transition-colors border-r border-border/50 align-middle" onClick={() => navigate(`/enquiries/${enq.id}`)}>
                            <div className="flex flex-col">
                              <span className="text-[11px] font-black text-text-primary">
                                {enq.date ? new Date(enq.date).toLocaleDateString('en-IN') : 'Recent'}
                              </span>
                              <span className="text-[9px] font-bold text-text-muted uppercase tracking-tighter">{enq.enquiryId}</span>
                            </div>
                          </td>
                          <td className="p-5 text-left align-middle" onClick={() => navigate(`/enquiries/${enq.id}`)}>
                            <span className="text-[11px] font-black text-text-primary uppercase truncate block w-full">{enq.companyName}</span>
                          </td>
                          <td className="p-5 text-[11px] font-bold text-text-muted uppercase align-middle" onClick={() => navigate(`/enquiries/${enq.id}`)}>{enq.city || '—'}</td>
                          <td className="p-5 text-[11px] font-bold text-text-muted uppercase align-middle" onClick={() => navigate(`/enquiries/${enq.id}`)}>{enq.state || '—'}</td>
                          <td className="p-5 text-[11px] font-black text-text-primary font-mono align-middle" onClick={() => navigate(`/enquiries/${enq.id}`)}>{enq.mobileNumber || '—'}</td>
                          <td className="p-5 text-[11px] font-bold text-accent text-left align-middle" onClick={() => navigate(`/enquiries/${enq.id}`)}>{enq.email || '—'}</td>
                          <td className="p-5 align-middle" onClick={() => navigate(`/enquiries/${enq.id}`)}>
                             <span className="text-[10px] font-black uppercase px-2.5 py-1 bg-white border border-border rounded shadow-sm">{enq.sourceType}</span>
                          </td>
                          <td className="p-5 align-middle" onClick={() => navigate(`/enquiries/${enq.id}`)}>
                            <div className="flex flex-wrap justify-center gap-1.5">
                              {enq.requirements.map((r, i) => (
                                <span key={i} className="px-2 py-0.5 bg-white border border-border rounded text-[9px] font-black text-text-primary uppercase shadow-sm">{r}</span>
                              ))}
                            </div>
                          </td>
                          <td className="p-5 text-right align-middle" onClick={() => navigate(`/enquiries/${enq.id}`)}>
                            <span className="text-[11px] font-black font-mono text-text-primary tracking-tighter">₹{enq.estimatedValue?.toLocaleString('en-IN')}</span>
                          </td>
                          <td className="p-5 align-middle" onClick={() => navigate(`/enquiries/${enq.id}`)}>
                            <StatusBadge status={enq.status} />
                          </td>
                          <td className="p-5 text-left align-middle" onClick={() => navigate(`/enquiries/${enq.id}`)}>
                            <p className="text-[11px] font-medium text-text-muted max-w-[250px] line-clamp-2 italic leading-relaxed">
                              {enq.remarks || '—'}
                            </p>
                          </td>
                          <td className="p-5 sticky right-0 bg-white group-hover:bg-bg-main transition-colors border-l border-border align-middle">
                            <div className="flex items-center justify-center gap-2.5">
                              <button 
                                onClick={(e) => { e.stopPropagation(); navigate(`/enquiries/${enq.id}`); }}
                                className="p-2 bg-white border border-border rounded-xl text-text-muted hover:bg-accent hover:text-white hover:border-accent hover:shadow-lg hover:shadow-accent/20 transition-all"
                              >
                                <Eye className="w-4 h-4" />
                              </button>
                              {canEdit && (
                                <>
                                  <button 
                                    onClick={(e) => { e.stopPropagation(); navigate(`/enquiries/${enq.id}/edit`); }}
                                    className="p-2 bg-white border border-border rounded-xl text-text-muted hover:bg-emerald-600 hover:text-white hover:border-emerald-600 hover:shadow-lg hover:shadow-emerald-600/20 transition-all"
                                    title="Edit Enquiry"
                                  >
                                    <Edit3 className="w-4 h-4" />
                                  </button>
                                  <button 
                                    onClick={(e) => { 
                                      e.stopPropagation(); 
                                      setDeleteConfirm({ isOpen: true, id: enq.id });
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
                ) : (
                  <tr>
                    <td colSpan={12} className="p-20 text-center">
                      <div className="flex flex-col items-center gap-4 opacity-50">
                        <FileText className="w-12 h-12 text-text-muted" />
                        <p className="text-[10px] font-black uppercase tracking-[0.4em]">No Lead Data Indexed for Current Filter</p>
                      </div>
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>

      {/* Add Enquiry Modal */}
      {isAddModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-6 bg-side-bg/60 backdrop-blur-sm animate-in fade-in duration-300">
          <div className="sleek-card w-full max-w-4xl shadow-2xl animate-in zoom-in-95 duration-300 max-h-[90vh] overflow-hidden flex flex-col">
            <div className="p-6 border-b border-border flex items-center justify-between bg-bg-main">
              <div>
                <h3 className="text-sm font-black uppercase tracking-widest text-text-primary">
                  New Lead Entry
                </h3>
                <p className="text-[10px] font-bold text-text-muted uppercase mt-1">Automatically assigning to {engineer.name}</p>
              </div>
              <button 
                onClick={() => setIsAddModalOpen(false)}
                className="p-2 hover:bg-white rounded-lg transition-colors border border-transparent hover:border-border"
              >
                <X className="w-5 h-5 text-text-muted" />
              </button>
            </div>
            
            <form onSubmit={handleCreateEnquiry} className="flex-1 overflow-y-auto p-8 space-y-8">
              {/* Core Logistics */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="space-y-2">
                  <label className="text-[10px] font-black text-text-muted uppercase tracking-[0.2em] ml-1">Enquiry Date</label>
                  <input 
                    required
                    type="date" 
                    className="sleek-input h-14 font-bold text-sm" 
                    value={newEnquiry.date}
                    onChange={(e) => setNewEnquiry({...newEnquiry, date: e.target.value})}
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-black text-text-muted uppercase tracking-[0.2em] ml-1">Source Type</label>
                  <select 
                    className="sleek-input h-14 font-bold text-sm"
                    value={newEnquiry.sourceType}
                    onChange={(e) => setNewEnquiry({...newEnquiry, sourceType: e.target.value as any})}
                  >
                    <option value="IndiaMART">IndiaMART</option>
                    <option value="Direct Call">Direct Call</option>
                    <option value="Site Visit">Site Visit</option>
                    <option value="Reference">Reference</option>
                    <option value="Existing Customer">Existing Customer</option>
                    <option value="Other">Other Source</option>
                  </select>
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-black text-text-muted uppercase tracking-[0.2em] ml-1">Source Detail</label>
                  <input 
                    type="text" 
                    className="sleek-input h-14 font-bold text-sm px-4" 
                    placeholder="Reference name, Site info, etc."
                    value={newEnquiry.sourceDetail}
                    onChange={(e) => setNewEnquiry({...newEnquiry, sourceDetail: e.target.value})}
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-black text-text-muted uppercase tracking-[0.2em] ml-1">Company Name</label>
                  <input 
                    required
                    type="text" 
                    className="sleek-input h-14 font-bold text-sm" 
                    placeholder="Legal Entity Name"
                    value={newEnquiry.companyName}
                    onChange={(e) => setNewEnquiry({...newEnquiry, companyName: e.target.value})}
                  />
                </div>
              </div>

              {/* Identity & Contact */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                <div className="space-y-2">
                  <label className="text-[10px] font-black text-text-muted uppercase tracking-[0.2em] ml-1">Contact Person</label>
                  <input 
                    required
                    type="text" 
                    className="sleek-input h-14 font-bold text-sm" 
                    placeholder="Full Name"
                    value={newEnquiry.contactPerson}
                    onChange={(e) => setNewEnquiry({...newEnquiry, contactPerson: e.target.value})}
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-black text-text-muted uppercase tracking-[0.2em] ml-1">Mobile Number</label>
                  <input 
                    required
                    type="text" 
                    className="sleek-input h-14 font-bold text-sm" 
                    placeholder="+91..."
                    value={newEnquiry.mobileNumber}
                    onChange={(e) => setNewEnquiry({...newEnquiry, mobileNumber: e.target.value})}
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-black text-text-muted uppercase tracking-[0.2em] ml-1">Email</label>
                  <input 
                    required
                    type="email" 
                    className="sleek-input h-14 font-bold text-sm" 
                    placeholder="official@entity.com"
                    value={newEnquiry.email}
                    onChange={(e) => setNewEnquiry({...newEnquiry, email: e.target.value})}
                  />
                </div>
              </div>

              {/* Geo Params */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-[10px] font-black text-text-muted uppercase tracking-[0.2em] ml-1">City</label>
                  <input 
                    required
                    type="text" 
                    className="sleek-input h-14 font-bold text-sm" 
                    placeholder="Deployment City"
                    value={newEnquiry.city}
                    onChange={(e) => setNewEnquiry({...newEnquiry, city: e.target.value})}
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-black text-text-muted uppercase tracking-[0.2em] ml-1">State</label>
                  <input 
                    required
                    type="text" 
                    className="sleek-input h-14 font-bold text-sm" 
                    placeholder="State"
                    value={newEnquiry.state}
                    onChange={(e) => setNewEnquiry({...newEnquiry, state: e.target.value})}
                  />
                </div>
              </div>

              {/* Technical Requirement */}
              <div className="space-y-4">
                <label className="text-[10px] font-black text-text-muted uppercase tracking-[0.2em] ml-1">Requirement</label>
                <div className="flex flex-wrap gap-4">
                  {['SVG', 'AHF', 'PQ Analysis Demo Kit', 'APFC Replacement Discussion', 'Harmonic Study', 'Other'].map((req) => (
                    <label key={req} className="flex items-center gap-3 cursor-pointer group">
                      <div className="relative flex items-center justify-center">
                        <input 
                          type="checkbox"
                          className="peer appearance-none w-6 h-6 border-2 border-border rounded-lg checked:bg-accent checked:border-accent transition-all cursor-pointer"
                          checked={newEnquiry.requirements?.includes(req)}
                          onChange={(e) => {
                            const prev = newEnquiry.requirements || [];
                            if (e.target.checked) {
                              setNewEnquiry({...newEnquiry, requirements: [...prev, req]});
                            } else {
                              setNewEnquiry({...newEnquiry, requirements: prev.filter(r => r !== req)});
                            }
                          }}
                        />
                        <div className="absolute opacity-0 peer-checked:opacity-100 text-white pointer-events-none transition-opacity">
                          <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"></polyline></svg>
                        </div>
                      </div>
                      <span className="text-xs font-black text-text-muted group-hover:text-text-primary transition-colors uppercase tracking-tight">{req}</span>
                    </label>
                  ))}
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-[10px] font-black text-text-muted uppercase tracking-[0.2em] ml-1">Remarks</label>
                <textarea 
                  className="sleek-input min-h-[100px] p-4 font-bold text-sm resize-none" 
                  placeholder="Capture critical lead context..."
                  value={newEnquiry.remarks}
                  onChange={(e) => setNewEnquiry({...newEnquiry, remarks: e.target.value})}
                ></textarea>
              </div>

              <div className="space-y-2">
                <label className="text-[10px] font-black text-text-muted uppercase tracking-[0.2em] ml-1">Application Details</label>
                <textarea 
                  className="sleek-input min-h-[100px] p-4 font-bold text-sm resize-none" 
                  placeholder="Elaborate on specific requirements..."
                  value={newEnquiry.issueSummary}
                  onChange={(e) => setNewEnquiry({...newEnquiry, issueSummary: e.target.value})}
                ></textarea>
              </div>

              {/* Fiscal & Status */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                <div className="space-y-2">
                  <label className="text-[10px] font-black text-text-muted uppercase tracking-[0.2em] ml-1">Total Value (₹)</label>
                  <input 
                    type="number" 
                    className="sleek-input h-14 font-bold text-sm" 
                    placeholder="Deployment Scale"
                    value={newEnquiry.estimatedValue}
                    onChange={(e) => setNewEnquiry({...newEnquiry, estimatedValue: Number(e.target.value)})}
                  />
                </div>
                <div className="space-y-2 border-x border-border/10 px-0 lg:px-6">
                  <label className="text-[10px] font-black text-text-muted uppercase tracking-[0.2em] ml-1">Priority</label>
                  <select 
                    className="sleek-input h-14 font-bold text-sm"
                    value={newEnquiry.followupPriority}
                    onChange={(e) => setNewEnquiry({...newEnquiry, followupPriority: e.target.value as any})}
                  >
                    <option value="High">High Priority</option>
                    <option value="Medium">Medium Utility</option>
                    <option value="Low">Low Priority</option>
                  </select>
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-black text-text-muted uppercase tracking-[0.2em] ml-1">Status</label>
                  <select 
                    className="sleek-input h-14 font-bold text-sm"
                    value={newEnquiry.status}
                    onChange={(e) => setNewEnquiry({...newEnquiry, status: e.target.value as any})}
                  >
                    <option value="New Enquiry">New Enquiry Inflow</option>
                    <option value="Quotation Sent">Initial Quotation Sent</option>
                    <option value="Negotiation/F-up">Final Negotiation</option>
                  </select>
                </div>
              </div>

              <div className="pt-6 border-t border-border flex gap-4 bg-bg-main -mx-8 -mb-8 p-8 mt-auto">
                <button 
                  type="button" 
                  onClick={() => setIsAddModalOpen(false)}
                  className="flex-1 sleek-btn-secondary h-16 uppercase tracking-widest text-[10px]"
                >
                  Terminate
                </button>
                <button 
                  type="submit" 
                  className="flex-1 sleek-btn-primary h-16 uppercase tracking-widest text-[10px] shadow-lg shadow-accent/20"
                >
                  <Save className="w-4 h-4" /> Save Enquiry
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
