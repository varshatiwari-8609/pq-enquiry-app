
import React, { useState, useEffect } from 'react';
import { 
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  PieChart, Pie, Cell, LineChart, Line, AreaChart, Area
} from 'recharts';
import { 
  TrendingUp, 
  Target, 
  Users, 
  AlertCircle, 
  ArrowUpRight, 
  ArrowDownRight,
  IndianRupee,
  Briefcase,
  CheckCircle2,
  XCircle,
  FileText,
  Clock,
  Download,
  PlusCircle,
  ShieldCheck,
  Database
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import { enquiryService } from '../services/enquiryService';

const SLEEK_COLORS = ['#2563eb', '#3b82f6', '#60a5fa', '#93c5fd', '#bfdbfe'];

function StatCard({ title, value, subValue, trend, icon: Icon }: any) {
  return (
    <div className="sleek-card p-6 group relative overflow-hidden">
      <div className="absolute top-0 right-0 w-24 h-24 -mr-8 -mt-8 bg-accent/5 rounded-full transition-transform group-hover:scale-125" />
      <div className="flex justify-between items-start relative z-10">
        <div>
          <p className="text-[10px] uppercase font-bold tracking-widest text-text-muted mb-1">{title}</p>
          <h3 className="text-3xl font-extrabold text-text-primary tracking-tight">{value}</h3>
          {subValue && (
            <p className="text-[10px] uppercase tracking-tighter mt-1 text-text-muted font-medium">
              {subValue}
            </p>
          )}
        </div>
        <div className="p-3 bg-bg-main border border-border rounded-xl group-hover:bg-accent group-hover:text-white transition-all shadow-sm">
          <Icon className="w-5 h-5" />
        </div>
      </div>
    </div>
  );
}

export default function Dashboard() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [stats, setStats] = useState({ total: 0, won: 0, lost: 0, pending: 0, pipelineValue: 0, conversionIndex: 0 });
  const [sources, setSources] = useState<any[]>([]);
  const [trend, setTrend] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadDashboardData = async () => {
      try {
        const s = await enquiryService.getGlobalStats();
        const dist = await enquiryService.getSourceDistribution();
        const t = await enquiryService.getMonthlyTrend();
        
        setStats(s);
        setSources(dist);
        setTrend(t);
      } catch (error) {
        console.error("Dashboard load error:", error);
      } finally {
        setLoading(false);
      }
    };
    loadDashboardData();
  }, []);

  const formatCurrency = (val: number) => {
    if (val >= 10000000) return `₹${(val / 10000000).toFixed(2)} Cr`;
    if (val >= 100000) return `₹${(val / 100000).toFixed(2)} L`;
    return `₹${val.toLocaleString('en-IN')}`;
  };

  if (loading) {
    return (
      <div className="h-96 flex flex-col items-center justify-center font-mono space-y-4">
        <div className="w-12 h-12 border-4 border-accent/20 border-t-accent rounded-full animate-spin" />
        <p className="text-[10px] uppercase tracking-[0.3em] font-bold text-text-muted animate-pulse">Aggregating Kudamm Pipeline Data</p>
      </div>
    );
  }
  
  return (
    <div className="space-y-10 animate-in fade-in duration-1000">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-border pb-8">
        <div>
          <h2 className="text-4xl font-black tracking-tight text-text-primary uppercase">Kudamm Corporation</h2>
          <p className="text-sm text-text-muted font-medium mt-1">PQ Enquiry Management Dashboard</p>
        </div>
        <div className="flex gap-3">
          <button 
            onClick={() => navigate('/admins')}
            className="sleek-btn-primary h-12 px-8 shadow-lg shadow-accent/20"
          >
            <ShieldCheck className="w-4 h-4" />
            Admin Console
          </button>
          <button className="sleek-btn-secondary h-12 px-8">
            <Download className="w-4 h-4" />
            Export Core Analytics
          </button>
        </div>
      </div>

      {/* KPI Row */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard title="Active Enquiries" value={stats.total.toLocaleString()} subValue="Live Pipeline Intake" icon={FileText} />
        <StatCard title="Pipeline Value" value={formatCurrency(stats.pipelineValue)} subValue="Aggregate Asset Value" icon={IndianRupee} />
        <StatCard title="Conversion Index" value={`${stats.conversionIndex.toFixed(1)}%`} subValue="Won / PO Index" icon={CheckCircle2} />
        <StatCard title="Pending Status" value={stats.pending.toLocaleString()} subValue="Active Negotiations" icon={Clock} />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Main Area Chart */}
        <div className="lg:col-span-2 sleek-card p-8 text-center flex flex-col">
          <div className="flex items-center justify-between mb-10">
            <div className="text-left">
              <h4 className="text-lg font-extrabold text-text-primary tracking-tight uppercase">Momentum Analysis</h4>
              <p className="text-xs text-text-muted font-medium uppercase tracking-widest mt-1">Value Trajectory Index</p>
            </div>
            <div className="flex items-center gap-2">
              <span className="w-3 h-1 bg-accent rounded-full" />
              <span className="text-[10px] font-bold text-text-primary uppercase tracking-widest leading-none">Gross Pipeline</span>
            </div>
          </div>
          <div className="h-[350px] w-full">
            {trend.length > 0 ? (
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={trend}>
                  <defs>
                    <linearGradient id="colorEnq" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#2563eb" stopOpacity={0.1}/>
                      <stop offset="95%" stopColor="#2563eb" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
                  <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fontSize: 10, fill: '#64748b', fontWeight: 600}} dy={10} />
                  <YAxis axisLine={false} tickLine={false} tick={{fontSize: 10, fill: '#64748b', fontWeight: 600}} />
                  <Tooltip 
                    contentStyle={{ backgroundColor: '#fff', borderRadius: '12px', border: '1px solid #e2e8f0', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)', fontSize: '11px', fontWeight: 'bold' }}
                    formatter={(value: any) => [`₹${Number(value).toLocaleString('en-IN')}`, 'Value']}
                  />
                  <Area type="monotone" dataKey="enquiries" stroke="#2563eb" strokeWidth={3} fillOpacity={1} fill="url(#colorEnq)" />
                </AreaChart>
              </ResponsiveContainer>
            ) : (
              <div className="h-full flex flex-col items-center justify-center opacity-30">
                <Database className="w-12 h-12 mb-4" />
                <p className="text-xs font-black uppercase tracking-[0.4em]">No Temporal Data Indexed</p>
              </div>
            )}
          </div>
        </div>

        {/* Source Distribution */}
        <div className="sleek-card p-8 flex flex-col">
          <div className="mb-8">
            <h4 className="text-lg font-extrabold text-text-primary tracking-tight uppercase">Channel Intake</h4>
            <p className="text-xs text-text-muted font-medium uppercase tracking-widest mt-1">Lead source distribution</p>
          </div>
          {sources.length > 0 ? (
            <>
              <div className="h-[250px] relative">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={sources}
                      innerRadius={70}
                      outerRadius={90}
                      paddingAngle={8}
                      dataKey="value"
                      stroke="none"
                    >
                      {sources.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={SLEEK_COLORS[index % SLEEK_COLORS.length]} />
                      ))}
                    </Pie>
                    <Tooltip />
                  </PieChart>
                </ResponsiveContainer>
                <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
                  <span className="text-2xl font-black text-text-primary">{stats.total}</span>
                  <span className="text-[9px] font-bold text-text-muted uppercase tracking-widest">Total Leads</span>
                </div>
              </div>
              <div className="mt-8 space-y-3">
                {sources.map((source, i) => (
                  <div key={source.name} className="flex items-center justify-between p-2 rounded-lg hover:bg-bg-main transition-colors group">
                    <div className="flex items-center gap-3">
                      <div className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: SLEEK_COLORS[i % SLEEK_COLORS.length] }} />
                      <span className="text-[11px] font-bold text-text-primary uppercase tracking-tight">{source.name}</span>
                    </div>
                    <span className="text-[11px] font-mono font-black text-accent">{((source.value / stats.total) * 100).toFixed(1)}%</span>
                  </div>
                ))}
              </div>
            </>
          ) : (
            <div className="flex-1 flex flex-col items-center justify-center opacity-30">
              <Database className="w-12 h-12 mb-4" />
              <p className="text-xs font-black uppercase tracking-[0.4em]">No Channel Data Indexed</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
