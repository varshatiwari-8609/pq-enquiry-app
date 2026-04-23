
import { useState } from 'react';
import { 
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer,
  ComposedChart, Line, AreaChart, Area
} from 'recharts';
import { 
  FileDown, 
  Filter, 
  Calendar, 
  CheckCircle2, 
  Target, 
  Zap, 
  Activity,
  Layers,
  ArrowUpRight,
  TrendingUp,
  Download,
  Search
} from 'lucide-react';

const SLEEK_COLORS = ['#2563eb', '#3b82f6', '#60a5fa', '#93c5fd', '#bfdbfe'];

const monthlyPerformance = [
  { month: 'Oct', target: 40, achieved: 32 },
  { month: 'Nov', target: 45, achieved: 41 },
  { month: 'Dec', target: 50, achieved: 55 },
  { month: 'Jan', target: 40, achieved: 38 },
  { month: 'Feb', target: 55, achieved: 50 },
  { month: 'Mar', target: 70, achieved: 75 },
];

const requirementBreakdown = [
  { name: 'SVG', count: 120, value: 450 },
  { name: 'AHF', count: 85, value: 380 },
  { name: 'PQ Demo', count: 200, value: 50 },
  { name: 'Harmonic Study', count: 45, value: 25 },
  { name: 'Others', count: 30, value: 40 },
];

function ReportStatCard({ label, value, icon: Icon, trend }: any) {
  return (
    <div className="sleek-card p-6 flex flex-col justify-between group">
      <div className="flex justify-between items-start mb-4">
        <span className="text-[10px] font-black uppercase tracking-widest text-text-muted">{label}</span>
        <div className="p-2.5 bg-bg-main border border-border rounded-xl group-hover:bg-accent group-hover:text-white transition-all shadow-sm">
          <Icon className="w-4 h-4" />
        </div>
      </div>
      <div>
        <p className="text-2xl font-black text-text-primary tracking-tight">{value}</p>
        <div className="mt-2 flex items-center gap-1">
          <ArrowUpRight className="w-3 h-3 text-green-600" />
          <span className="text-[10px] font-black text-green-600 uppercase tracking-tighter">{trend || '8.2% Index'}</span>
        </div>
      </div>
    </div>
  );
}

export default function Reports() {
  const [reportType, setReportType] = useState('engineer-wise');

  return (
    <div className="space-y-10 animate-in fade-in duration-1000 pb-20">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-border pb-8">
        <div>
          <h2 className="text-4xl font-black tracking-tight text-text-primary uppercase">Strategic Intelligence</h2>
          <p className="text-sm text-text-muted font-medium mt-1">Advanced analytical breakdown of power quality business indices</p>
        </div>
        <div className="flex items-center gap-3">
          <div className="flex bg-bg-main border border-border p-1 rounded-xl">
            <button 
              onClick={() => setReportType('engineer-wise')}
              className={`px-6 py-2 text-[10px] font-black uppercase tracking-widest transition-all rounded-lg ${reportType === 'engineer-wise' ? 'bg-white text-accent shadow-sm border border-border' : 'text-text-muted hover:text-text-primary'}`}
            >
              Engineer Metrics
            </button>
            <button 
              onClick={() => setReportType('commercial')}
              className={`px-6 py-2 text-[10px] font-black uppercase tracking-widest transition-all rounded-lg ${reportType === 'commercial' ? 'bg-white text-accent shadow-sm border border-border' : 'text-text-muted hover:text-text-primary'}`}
            >
              Commercial Index
            </button>
          </div>
          <button className="sleek-btn-secondary h-12 px-6">
            <FileDown className="w-4 h-4" /> Export records
          </button>
        </div>
      </div>

      {/* Report Filters */}
      <div className="grid grid-cols-1 md:grid-cols-4 lg:grid-cols-6 gap-6 sleek-card p-6 border-accent/20 bg-accent/[0.02]">
        <div className="space-y-2">
          <label className="text-[9px] font-black uppercase tracking-widest text-text-muted ml-1">Period Range</label>
          <div className="flex items-center gap-2 sleek-input h-11 bg-white px-3 text-[11px] font-bold cursor-pointer hover:border-accent group">
            <Calendar className="w-4 h-4 text-text-muted group-hover:text-accent" /> Last 30 Cycles
          </div>
        </div>
        <div className="space-y-2">
          <label className="text-[9px] font-black uppercase tracking-widest text-text-muted ml-1">Team Member / Engineer</label>
          <select className="w-full h-11 sleek-input bg-white text-[11px] font-bold outline-none cursor-pointer">
            <option>Consolidated Team View</option>
            <option>Rahul Sharma (Sales Engineer)</option>
            <option>Priya Kapoor (PQ Engineer)</option>
            <option>Amit Mishra (Service Engineer)</option>
          </select>
        </div>
        <div className="space-y-2">
          <label className="text-[9px] font-black uppercase tracking-widest text-text-muted ml-1">Source Channel</label>
          <select className="w-full h-11 sleek-input bg-white text-[11px] font-bold outline-none cursor-pointer">
            <option>Global Sources</option>
            <option>IndiaMART Protocol</option>
            <option>Direct Intelligence</option>
          </select>
        </div>
        <div className="flex items-end lg:col-span-3">
          <button className="sleek-btn-primary h-11 w-full shadow-lg shadow-accent/20">
            <Filter className="w-4 h-4" /> Execute Analysis
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <ReportStatCard label="Conversion Index" value="68.4%" icon={CheckCircle2} />
        <ReportStatCard label="Avg. Cycle Latency" value="18.2 Days" icon={Activity} />
        <ReportStatCard label="Deal Density Index" value="₹4.24 Lakh" icon={Target} />
        <ReportStatCard label="Retention Protocol" value="92/100" icon={Zap} />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="sleek-card p-8">
          <div className="mb-8">
            <h4 className="text-lg font-black text-text-primary tracking-tight">Achievement Velocity</h4>
            <p className="text-[10px] font-bold text-text-muted uppercase tracking-widest mt-1">Target vs Achieved Capacity (Consolidated)</p>
          </div>
          <div className="h-[350px]">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={monthlyPerformance}>
                <defs>
                  <linearGradient id="colorAch" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#2563eb" stopOpacity={0.1}/>
                    <stop offset="95%" stopColor="#2563eb" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
                <XAxis dataKey="month" axisLine={false} tickLine={false} tick={{fontSize: 10, fill: '#64748b', fontWeight: 600}} />
                <YAxis axisLine={false} tickLine={false} tick={{fontSize: 10, fill: '#64748b', fontWeight: 600}} />
                <Tooltip 
                   contentStyle={{ backgroundColor: '#fff', borderRadius: '12px', border: '1px solid #e2e8f0', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)', fontSize: '11px', fontWeight: 'bold' }}
                />
                <Area type="monotone" dataKey="achieved" stroke="#2563eb" strokeWidth={3} fillOpacity={1} fill="url(#colorAch)" />
                <Line type="monotone" dataKey="target" stroke="#94a3b8" strokeWidth={2} strokeDasharray="5 5" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="sleek-card p-8">
          <div className="mb-8">
            <h4 className="text-lg font-black text-text-primary tracking-tight">Vertical Distribution</h4>
            <p className="text-[10px] font-bold text-text-muted uppercase tracking-widest mt-1">Resource allocation by tech requirement</p>
          </div>
          <div className="h-[350px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={requirementBreakdown} layout="vertical">
                <CartesianGrid strokeDasharray="3 3" horizontal={false} stroke="#e2e8f0" />
                <XAxis type="number" hide />
                <YAxis dataKey="name" type="category" axisLine={false} tickLine={false} tick={{fontSize: 10, fill: '#1e293b', fontWeight: 800}} width={100} />
                <Tooltip cursor={{fill: 'rgba(0,0,0,0.02)'}} />
                <Bar dataKey="value" fill="#2563eb" radius={[0, 8, 8, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
      
      {/* Detailed Report Table */}
      <div className="sleek-card overflow-hidden">
        <div className="p-5 bg-bg-main border-b border-border flex items-center justify-between">
            <h5 className="text-[10px] font-black uppercase tracking-[0.2em] text-text-primary flex items-center gap-2">
              <Layers className="w-4 h-4 text-accent" /> Granular Performance Ledger
            </h5>
            <div className="flex items-center gap-2">
              <span className="text-[9px] font-bold text-text-muted uppercase py-1 px-3 bg-white border border-border rounded-full">Consolidated Audit Mode</span>
            </div>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-border">
                <th className="p-5 text-[11px] font-black uppercase tracking-widest text-text-muted">Metric Category</th>
                <th className="p-5 text-[11px] font-black uppercase tracking-widest text-text-muted text-center">Protocol Integrity</th>
                <th className="p-5 text-[11px] font-black uppercase tracking-widest text-text-muted">Current Index</th>
                <th className="p-5 text-[11px] font-black uppercase tracking-widest text-text-muted">Variance %</th>
                <th className="p-5 text-[11px] font-black uppercase tracking-widest text-text-muted">Health Rating</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {[
                { m: 'IndiaMART Inflow Velocity', c: '42.4 P/D', p: '38.1 P/D', d: '+11.2%', h: 'Optimized' },
                { m: 'Follow-up Adherence Index', c: '94.2%', p: '88.4%', d: '+5.8%', h: 'Stable' },
                { m: 'Tech Demo Success Rate', c: '72.1%', p: '75.4%', d: '-3.3%', h: 'Critical' },
                { m: 'Quotation Ingestion Latency', c: '1.2 Days', p: '2.4 Days', d: '+50.0%', h: 'Excellent' }
              ].map((row, i) => (
                <tr key={i} className="hover:bg-bg-main/50 transition-colors group">
                  <td className="p-5">
                    <p className="text-xs font-black text-text-primary uppercase tracking-tight group-hover:text-accent transition-colors">{row.m}</p>
                  </td>
                  <td className="p-5 text-center">
                    <div className="w-24 h-2 bg-border rounded-full mx-auto overflow-hidden">
                      <div className="h-full bg-accent" style={{ width: i === 2 ? '40%' : '85%' }} />
                    </div>
                  </td>
                  <td className="p-5">
                    <span className="text-[11px] font-bold font-mono text-text-primary px-3 py-1 bg-bg-main border border-border rounded-lg">{row.c}</span>
                  </td>
                  <td className="p-5">
                    <div className={`flex items-center gap-1 text-[11px] font-black font-mono ${row.d.startsWith('+') ? 'text-green-600' : 'text-rose-600'}`}>
                      {row.d.startsWith('+') ? <ArrowUpRight className="w-3 h-3" /> : <TrendingUp className="w-3 h-3 rotate-180" />}
                      {row.d}
                    </div>
                  </td>
                  <td className="p-5">
                    <span className={`text-[9px] font-black uppercase px-3 py-1 border rounded-full ${
                      row.h === 'Optimized' || row.h === 'Excellent' ? 'bg-emerald-50 border-emerald-200 text-emerald-700' : 
                      row.h === 'Stable' ? 'bg-blue-50 border-blue-200 text-blue-700' : 'bg-rose-50 border-rose-200 text-rose-700'
                    }`}>
                      {row.h}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
