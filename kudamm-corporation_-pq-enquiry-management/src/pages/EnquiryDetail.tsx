
import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { 
  Building2, 
  User, 
  Smartphone, 
  Mail, 
  MapPin, 
  Clock, 
  FileText, 
  Activity, 
  MessageSquare, 
  ChevronLeft,
  Calendar,
  IndianRupee,
  Briefcase,
  AlertCircle,
  CheckCircle2,
  Edit3,
  Share2,
  Trash2,
  MoreVertical,
  History,
  Send,
  Zap,
  Globe,
  TrendingUp,
  ChevronRight
} from 'lucide-react';
import { Enquiry, EnquiryStatus } from '../types';
import { enquiryService } from '../services/enquiryService';
import { useAuth } from '../context/AuthContext';

function DetailRow({ icon: Icon, label, value, highlight = false }: any) {
  return (
    <div className="group flex items-start gap-4 p-4 rounded-2xl hover:bg-bg-main transition-all">
      <div className={`p-3 rounded-xl ${highlight ? 'bg-accent/10 text-accent' : 'bg-slate-50 text-text-muted'} group-hover:scale-110 transition-transform`}>
        <Icon className="w-4 h-4" />
      </div>
      <div>
        <p className="text-[10px] uppercase font-bold text-text-muted tracking-widest mb-0.5">{label}</p>
        <p className={`text-sm font-extrabold ${highlight ? 'text-accent' : 'text-text-primary'} tracking-tight`}>{value || '—'}</p>
      </div>
    </div>
  );
}

export default function EnquiryDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();
  const [enquiry, setEnquiry] = useState<Enquiry | null>(null);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState<'profile' | 'technical' | 'activity' | 'remarks'>('profile');

  useEffect(() => {
    const fetchEnquiry = async () => {
      if (!id) return;
      try {
        const data = await enquiryService.getEnquiryById(id);
        
        // Strict Access Control for Engineers
        if (data && user?.role === 'ENGINEER') {
          if (data.assignedEngineerId !== user.id) {
            navigate(`/engineers/${user.id}/leads`, { replace: true });
            return;
          }
        }
        
        setEnquiry(data);
      } catch (err) {
        console.error('Fetch failed:', err);
      } finally {
        setLoading(false);
      }
    };
    fetchEnquiry();
  }, [id, user, navigate]);

  if (loading) return (
    <div className="h-screen flex flex-col items-center justify-center font-mono space-y-6">
      <div className="w-16 h-16 border-4 border-accent/20 border-t-accent rounded-full animate-spin shadow-2xl" />
      <div className="text-center">
        <p className="text-sm font-black uppercase tracking-[0.4em] text-accent animate-pulse">Accessing Secure Vault</p>
        <p className="text-[10px] text-text-muted mt-2 uppercase font-bold tracking-widest">Retrieving Asset ID: {id?.slice(0, 8)}</p>
      </div>
    </div>
  );

  if (!enquiry) return (
    <div className="max-w-xl mx-auto mt-20 text-center space-y-6 p-12 sleek-card">
      <AlertCircle className="w-16 h-16 text-rose-500 mx-auto opacity-20" />
      <div>
        <h2 className="text-2xl font-black text-text-primary uppercase tracking-tight">Index Record Not Found</h2>
        <p className="text-sm text-text-muted mt-2 font-medium">The requested enquiry reference does not exist or has been archived.</p>
      </div>
      <button onClick={() => navigate('/enquiries')} className="sleek-btn-primary w-full h-12">Return to Registry</button>
    </div>
  );

  return (
    <div className="max-w-6xl mx-auto space-y-8 animate-in fade-in slide-in-from-bottom-10 duration-1000 pb-20">
      {/* Header Info */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 border-b border-border pb-8">
        <div className="flex items-center gap-6">
          <button 
            onClick={() => navigate('/enquiries')}
            className="p-3 sleek-card hover:bg-accent hover:text-white hover:border-accent group"
          >
            <ChevronLeft className="w-5 h-5 group-hover:-translate-x-1 transition-transform" />
          </button>
          <div>
            <div className="flex items-center gap-3 mb-2">
              <span className="text-[11px] font-black font-mono text-accent uppercase tracking-[0.2em]">{enquiry.enquiryId}</span>
              <span className={`px-3 py-0.5 text-[9px] font-black uppercase border rounded-full tracking-widest ${enquiry.status === 'Order Closed Won' ? 'bg-emerald-50 text-emerald-700 border-emerald-200' : 'bg-blue-50 text-blue-700 border-blue-200'}`}>
                {enquiry.status}
              </span>
            </div>
            <h2 className="text-3xl font-black tracking-tight text-text-primary uppercase leading-tight">{enquiry.companyName}</h2>
            <div className="flex items-center gap-4 mt-2">
              <p className="text-[10px] text-text-muted font-bold flex items-center gap-1 uppercase tracking-widest">
                <Calendar className="w-3.5 h-3.5 opacity-50" />
                Indexed {enquiry.createdAt?.toDate?.() ? enquiry.createdAt.toDate().toLocaleDateString() : 'Today'}
              </p>
              <div className="h-3 w-px bg-border"></div>
              <p className="text-[10px] text-text-muted font-bold flex items-center gap-1 uppercase tracking-widest">
                <User className="w-3.5 h-3.5 opacity-50" />
                Technical Representative: {enquiry.assignedEngineerName}
              </p>
            </div>
          </div>
        </div>
        <div className="flex items-center gap-3">
          <button className="sleek-btn-secondary p-3"><Share2 className="w-5 h-5" /></button>
          {(user?.role === 'ADMIN' || user?.role === 'SUPER_ADMIN' || enquiry.assignedEngineerId === user?.id) && (
            <button 
              onClick={() => navigate(`/enquiries/${enquiry.id}/edit`)}
              className="sleek-btn-primary h-12 px-8"
            >
              <Zap className="w-4 h-4" />
              Edit Enquiry
            </button>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
        {/* Sidebar Mini Summary */}
        <div className="lg:col-span-1 space-y-6">
          <div className="sleek-card p-6 bg-gradient-to-br from-side-bg to-slate-800 text-white border-0 shadow-xl shadow-side-bg/20">
            <h3 className="text-[10px] font-black uppercase tracking-widest opacity-60 mb-6">Commercial Detail</h3>
            <div className="space-y-1">
              <span className="text-xs font-bold text-accent">Total Value</span>
              <p className="text-3xl font-black tracking-tight">₹{enquiry.estimatedValue?.toLocaleString()}</p>
            </div>
            <div className="mt-8 pt-6 border-t border-white/10 flex items-center justify-between">
              <div>
                <p className="text-[9px] font-bold opacity-50 uppercase tracking-widest">Enquiry Priority</p>
                <p className="text-xs font-black mt-0.5">{enquiry.urgency}</p>
              </div>
              <TrendingUp className="w-8 h-8 opacity-20" />
            </div>
          </div>

          <div className="sleek-card p-0 overflow-hidden">
            <div className="p-4 bg-bg-main border-b border-border flex items-center justify-between">
              <h4 className="text-[10px] font-black uppercase tracking-widest text-text-muted">Quick Actions</h4>
            </div>
            <div className="divide-y divide-border">
              <button className="w-full text-left p-4 text-[11px] font-black uppercase tracking-tight text-text-primary hover:bg-bg-main flex items-center justify-between group transition-colors">
                Initiate Follow-up
                <ChevronRight className="w-4 h-4 text-accent opacity-0 group-hover:opacity-100 group-hover:translate-x-1 transition-all" />
              </button>
              <button className="w-full text-left p-4 text-[11px] font-black uppercase tracking-tight text-text-primary hover:bg-bg-main flex items-center justify-between group transition-colors">
                Generate Quotation
                <ChevronRight className="w-4 h-4 text-accent opacity-0 group-hover:opacity-100 group-hover:translate-x-1 transition-all" />
              </button>
              <button className="w-full text-left p-4 text-[11px] font-black uppercase tracking-tight text-rose-600 hover:bg-rose-50 flex items-center justify-between group transition-colors">
                Terminal Closure
                <ChevronRight className="w-4 h-4 opacity-0 group-hover:opacity-100 group-hover:translate-x-1 transition-all" />
              </button>
            </div>
          </div>
        </div>

        {/* Main Content Area */}
        <div className="lg:col-span-3 space-y-8">
          {/* Navigation Tabs */}
          <div className="flex gap-1 p-1 bg-bg-main border border-border rounded-2xl w-fit">
            {[
              { id: 'profile', label: 'Company Profile', icon: Building2 },
              { id: 'technical', label: 'Requirement Details', icon: Zap },
              { id: 'activity', label: 'History', icon: History },
              { id: 'remarks', label: 'Remarks', icon: MessageSquare }
            ].map(tab => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as any)}
                className={`flex items-center gap-2 px-6 py-2.5 rounded-[14px] text-[11px] font-black uppercase tracking-tight transition-all ${
                  activeTab === tab.id 
                    ? 'bg-white text-accent shadow-sm border border-border' 
                    : 'text-text-muted hover:text-text-primary'
                }`}
              >
                <tab.icon className="w-4 h-4" />
                {tab.label}
              </button>
            ))}
          </div>

          <div className="sleek-card p-10 min-h-[500px] animate-in fade-in duration-500">
            {activeTab === 'profile' && (
              <div className="space-y-12">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-10">
                  <DetailRow icon={Building2} label="Company Name" value={enquiry.companyName} />
                  <DetailRow icon={Globe} label="Industry" value={enquiry.industryType} />
                  <DetailRow icon={User} label="Contact Person" value={enquiry.contactPerson} />
                  <DetailRow icon={Smartphone} label="Mobile Number" value={enquiry.mobileNumber} highlight={true} />
                  <DetailRow icon={Mail} label="Email" value={enquiry.email} />
                  <DetailRow icon={MapPin} label="Location" value={`${enquiry.city}, ${enquiry.state}`} />
                  <DetailRow icon={Globe} label="Source Type" value={enquiry.sourceType} />
                  <DetailRow icon={FileText} label="Source Detail" value={enquiry.sourceDetail} />
                </div>
              </div>
            )}

            {activeTab === 'technical' && (
              <div className="space-y-10">
                <div className="flex flex-wrap gap-4">
                  {enquiry.requirements?.map(req => (
                    <div key={req} className="px-6 py-4 sleek-card bg-bg-main border-accent/20 flex flex-col gap-2">
                       <Zap className="w-5 h-5 text-accent" />
                       <span className="text-[11px] font-black text-text-primary uppercase tracking-widest">{req}</span>
                    </div>
                  ))}
                </div>
                <div className="p-8 bg-bg-main rounded-3xl border border-border">
                  <h4 className="text-[10px] font-black uppercase tracking-[0.2em] text-accent mb-4">Application Details</h4>
                  <p className="text-sm font-medium text-text-primary leading-relaxed whitespace-pre-wrap">
                    {enquiry.issueSummary || "No details provided."}
                  </p>
                </div>
              </div>
            )}

            {activeTab === 'activity' && (
              <div className="space-y-8">
                <div className="relative pl-8 space-y-10 border-l-2 border-border ml-4">
                  {[1, 2, 3].map(i => (
                    <div key={i} className="relative">
                      <div className="absolute -left-11 top-0 w-6 h-6 bg-accent rounded-full border-4 border-white shadow-lg" />
                      <div>
                        <div className="flex items-center justify-between mb-2">
                          <h5 className="text-[11px] font-black text-text-primary uppercase tracking-tight">System Update • Inflow Ingested</h5>
                          <span className="text-[9px] font-bold text-text-muted uppercase">20 Apr 2026, 09:46</span>
                        </div>
                        <p className="text-xs text-text-muted font-medium bg-bg-main p-4 rounded-xl border border-border">
                          Lead officially ingested into the central registry via {enquiry.sourceType} protocol. Assigned to {enquiry.assignedEngineerName} for initial screening.
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {activeTab === 'remarks' && (
              <div className="space-y-8">
                <div className="p-8 bg-blue-50/30 border border-blue-100 rounded-3xl flex flex-col gap-4">
                  <h4 className="text-[11px] font-black text-blue-800 uppercase tracking-widest">Remarks</h4>
                  <p className="text-sm font-black text-blue-900/80 leading-relaxed italic">
                    "{enquiry.remarks || 'No remarks added yet.'}"
                  </p>
                </div>

                <div className="p-8 bg-bg-main border border-border rounded-3xl flex flex-col gap-4">
                  <h4 className="text-[11px] font-black text-text-muted uppercase tracking-widest">Internal Details</h4>
                  <p className="text-sm font-medium text-text-primary leading-relaxed">
                    {enquiry.applicationDetails || 'Additional application details here.'}
                  </p>
                </div>
                
                <div className="flex gap-4 items-end bg-bg-main/50 p-6 rounded-[28px] border border-border">
                   <div className="flex-1 space-y-2">
                     <label className="text-[10px] font-black text-text-muted uppercase tracking-[0.2em] ml-2">Add Remark</label>
                     <textarea className="sleek-input h-24 p-5 font-bold text-black" placeholder="Note down client temperament or technical breakthroughs..."></textarea>
                   </div>
                   <button className="sleek-btn-primary w-14 h-14 p-0 rounded-full shadow-2xl shadow-accent/40 mb-1">
                     <Send className="w-5 h-5 translate-x-0.5" />
                   </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
