
import React, { useState, useEffect } from 'react';
import { 
  XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  AreaChart, Area
} from 'recharts';
import { 
  TrendingUp, 
  AlertCircle, 
  ArrowUpRight, 
  ArrowDownRight,
  IndianRupee,
  CheckCircle2,
  FileText,
  Clock,
  PlusCircle,
  ClipboardList,
  MapPin
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { enquiryService } from '../services/enquiryService';
import { useNavigate } from 'react-router-dom';

const SLEEK_COLORS = ['#2563eb', '#3b82f6', '#60a5fa', '#93c5fd', '#bfdbfe'];

function PlanCard({ title, value, status, icon: Icon }: any) {
  return (
    <div className="sleek-card p-6 flex flex-col justify-between">
      <div className="flex items-center justify-between mb-4">
        <div className="p-3 bg-accent/5 rounded-xl text-accent">
          <Icon className="w-5 h-5" />
        </div>
        <span className={`px-2 py-0.5 text-[8px] font-black uppercase rounded-full tracking-widest ${status === 'High' ? 'bg-rose-50 text-rose-600 border border-rose-100' : 'bg-slate-100 text-slate-600'}`}>{status}</span>
      </div>
      <div>
        <h4 className="text-[10px] font-black text-text-muted uppercase tracking-widest mb-1">{title}</h4>
        <p className="text-xl font-extrabold text-text-primary tracking-tight">{value}</p>
      </div>
    </div>
  );
}

export default function EngineerDashboard() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [stats, setStats] = useState({ total: 0, won: 0, lost: 0, pending: 0, pipelineValue: 0 });
  const [loading, setLoading] = useState(true);
  
  const [highPriorityLeads, setHighPriorityLeads] = useState<any[]>([]);
  
  useEffect(() => {
    const loadStats = async () => {
      if (user) {
        const s = await enquiryService.getEngineerStats(user.id);
        setStats(s);
        
        // Load high priority leads
        const all = await enquiryService.getAllEnquiries(user.role, user.id);
        const filtered = all
          .filter(e => e.status !== 'Order Closed Won' && e.status !== 'Order Closed Lost')
          .slice(0, 3);
        setHighPriorityLeads(filtered);
        
        const t = await enquiryService.getEngineerTrend(user.id);
        setTrend(t);
        
        setLoading(false);
      }
    };
    loadStats();
  }, [user]);

  const [trend, setTrend] = useState<any[]>([]);

  const formatPipeline = (val: number) => {
    if (val >= 100000) return `₹${(val / 100000).toFixed(1)}L`;
    return `₹${val.toLocaleString('en-IN')}`;
  };

  const engineerStatsList = [
    { name: 'My Total Enquiries', value: stats.total.toLocaleString(), trend: 'up', icon: FileText },
    { name: 'Won Index', value: stats.won.toLocaleString(), trend: 'up', icon: CheckCircle2 },
    { name: 'Pipeline Value', value: formatPipeline(stats.pipelineValue), trend: 'up', icon: IndianRupee },
    { name: 'Pending Items', value: stats.pending.toLocaleString(), trend: 'down', icon: ClipboardList },
  ];
  
  if (loading) {
    return (
      <div className="h-96 flex flex-col items-center justify-center font-mono space-y-4">
        <div className="w-12 h-12 border-4 border-accent/20 border-t-accent rounded-full animate-spin" />
        <p className="text-[10px] uppercase tracking-[0.3em] font-bold text-text-muted">Loading My Performance Console</p>
      </div>
    );
  }

  return (
    <div className="space-y-10 animate-in fade-in duration-1000">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-border pb-8">
        <div>
          <div className="flex items-center gap-2 mb-2">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
            <span className="text-[10px] font-black text-text-muted uppercase tracking-[0.3em]">Operational Console • Active</span>
          </div>
          <h2 className="text-4xl font-black tracking-tight text-text-primary uppercase">Welcome back, {user?.name?.split(' ')[0]}</h2>
          <p className="text-sm text-text-muted font-medium mt-1">Directing your personal enquiry portfolio and field metrics</p>
        </div>
        <div className="flex gap-3">
          <button 
            onClick={() => navigate('/enquiries/new')}
            className="sleek-btn-primary h-12 px-8"
          >
            <PlusCircle className="w-4 h-4" />
            Add New Enquiry
          </button>
        </div>
      </div>

      {/* Engineer KPI Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {engineerStatsList.map((stat) => (
          <div key={stat.name} className="sleek-card p-6 group transition-all hover:-translate-y-1">
             <div className="flex items-start justify-between mb-4">
               <div className="p-3 bg-bg-main border border-border rounded-xl group-hover:bg-accent group-hover:text-white transition-all">
                 <stat.icon className="w-5 h-5" />
               </div>
               {stat.trend && (
                 <div className={`p-1 rounded-lg ${stat.trend === 'up' ? 'bg-green-50 text-green-600' : 'bg-rose-50 text-rose-600'}`}>
                   {stat.trend === 'up' ? <ArrowUpRight className="w-4 h-4" /> : <ArrowDownRight className="w-4 h-4" />}
                 </div>
               )}
             </div>
             <p className="text-[10px] uppercase font-bold tracking-widest text-text-muted mb-1">{stat.name}</p>
             <h3 className="text-3xl font-black text-text-primary tracking-tight">{stat.value}</h3>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 sleek-card p-8">
          <h3 className="text-lg font-extrabold text-text-primary tracking-tight mb-8 uppercase">My Performance Curve</h3>
          <div className="h-[300px]">
            {trend.length > 0 ? (
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={trend}>
                  <defs>
                    <linearGradient id="colorCount" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#2563eb" stopOpacity={0.1}/>
                      <stop offset="95%" stopColor="#2563eb" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
                  <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fontSize: 10, fill: '#64748b'}} />
                  <YAxis axisLine={false} tickLine={false} tick={{fontSize: 10, fill: '#64748b'}} />
                  <Tooltip 
                    contentStyle={{ backgroundColor: '#fff', borderRadius: '12px', border: '1px solid #e2e8f0', shadow: 'none' }}
                  />
                  <Area type="monotone" dataKey="count" stroke="#2563eb" strokeWidth={3} fillOpacity={1} fill="url(#colorCount)" />
                </AreaChart>
              </ResponsiveContainer>
            ) : (
              <div className="h-full flex flex-col items-center justify-center opacity-30">
                <ClipboardList className="w-8 h-8 mb-2" />
                <p className="text-[10px] font-bold uppercase tracking-widest">No Activity Curves Indexed</p>
              </div>
            )}
          </div>
        </div>

        <div className="space-y-6">
          <h3 className="text-lg font-extrabold text-text-primary tracking-tight uppercase px-2">High Priority Focus</h3>
          <div className="grid gap-4">
             {highPriorityLeads.length > 0 ? (
               highPriorityLeads.map(lead => (
                 <div key={lead.id} onClick={() => navigate(`/enquiries/${lead.id}`)} className="cursor-pointer">
                    <PlanCard title={lead.status} value={lead.companyName} status={lead.urgency || 'Normal'} icon={FileText} />
                 </div>
               ))
             ) : (
               <div className="p-8 sleek-card bg-bg-main border-dashed flex flex-col items-center justify-center text-center opacity-40">
                 <ClipboardList className="w-8 h-8 mb-2" />
                 <p className="text-[10px] font-bold uppercase tracking-widest">No active leads indexed</p>
               </div>
             )}
          </div>
        </div>
      </div>
    </div>
  );
}
