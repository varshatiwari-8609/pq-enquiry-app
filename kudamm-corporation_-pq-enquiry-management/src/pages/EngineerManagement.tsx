
import { useState, useEffect } from 'react';
import React from 'react';
import { 
  Users, 
  UserPlus, 
  Search, 
  MoreVertical, 
  Mail, 
  Phone, 
  MapPin, 
  CheckCircle2, 
  XCircle,
  Briefcase,
  X,
  Save,
  Eye,
  Edit3,
  ExternalLink
} from 'lucide-react';
import { User, UserRole } from '../types';
import { engineerService } from '../services/engineerService';
import { enquiryService } from '../services/enquiryService';
import { useNavigate } from 'react-router-dom';

interface EngineerStats {
  total: number;
  won: number;
  lost: number;
  pending: number;
  pipelineValue: number;
}

export default function EngineerManagement() {
  const navigate = useNavigate();
  const [engineers, setEngineers] = useState<User[]>([]);
  const [engineerStatsMap, setEngineerStatsMap] = useState<Record<string, EngineerStats>>({});
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingEngineer, setEditingEngineer] = useState<User | null>(null);
  const [searchTerm, setSearchTerm] = useState('');

  // Form State
  const [formData, setFormData] = useState<Partial<User>>({
    name: '',
    email: '',
    mobile: '',
    role: 'ENGINEER',
    designation: '',
    isActive: true,
    password: '123456'
  });

  useEffect(() => {
    loadEngineers();
  }, []);

  const loadEngineers = async () => {
    const data = engineerService.getEngineers();
    const engineerOnlyData = data.filter(u => u.role === 'ENGINEER');
    setEngineers(engineerOnlyData);
    
    // Load stats for each engineer
    const stats: Record<string, EngineerStats> = {};
    for (const eng of engineerOnlyData) {
      const s = await enquiryService.getEngineerStats(eng.id);
      stats[eng.id] = s;
    }
    setEngineerStatsMap(stats);
  };

  const handleOpenModal = (eng: User | null = null) => {
    if (eng) {
      setEditingEngineer(eng);
      setFormData(eng);
    } else {
      setEditingEngineer(null);
      setFormData({
        name: '',
        email: '',
        mobile: '',
        role: 'ENGINEER',
        designation: '',
        isActive: true,
        password: '123456'
      });
    }
    setIsModalOpen(true);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (editingEngineer) {
      engineerService.updateEngineer(editingEngineer.id, formData);
    } else {
      engineerService.addEngineer(formData as any);
    }
    setIsModalOpen(false);
    loadEngineers();
  };

  const filteredEngineers = engineers.filter(eng => 
    eng.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
    eng.email.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="space-y-10 animate-in fade-in duration-1000">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-border pb-8">
        <div>
          <h2 className="text-4xl font-black tracking-tight text-text-primary uppercase">Team Management</h2>
          <p className="text-sm text-text-muted font-medium mt-1">Personnel infrastructure and operational deployment metrics</p>
        </div>
        <div className="flex items-center gap-4">
          <div className="relative group">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-text-muted transition-colors group-focus-within:text-accent" />
            <input 
              type="text" 
              placeholder="Filter by name or identity..."
              className="pl-10 pr-4 py-2.5 bg-white border border-border rounded-xl text-xs w-64 focus:ring-4 focus:ring-accent/10 focus:border-accent focus:outline-none transition-all shadow-sm"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
          <button 
            onClick={() => handleOpenModal()}
            className="sleek-btn-primary h-12 px-8 shadow-lg shadow-accent/20"
          >
            <UserPlus className="w-4 h-4" /> 
            Add Team Member
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {filteredEngineers.map(engineer => {
          const stats = engineerStatsMap[engineer.id] || { total: 0, won: 0, lost: 0, pending: 0, pipelineValue: 0 };
          
          return (
            <div key={engineer.id} className="sleek-card p-8 relative group overflow-hidden transition-all hover:border-accent/40">
              <div className="absolute top-0 right-0 p-5">
                {engineer.isActive ? (
                  <span className="px-3 py-1 bg-emerald-50 text-emerald-700 text-[10px] font-black uppercase border border-emerald-200 rounded-full tracking-tighter">Active</span>
                ) : (
                  <span className="px-3 py-1 bg-rose-50 text-rose-700 text-[10px] font-black uppercase border border-rose-200 rounded-full tracking-tighter">Inactive</span>
                )}
              </div>

              <div className="flex items-center gap-5 mb-8">
                <div className="w-14 h-14 bg-bg-main border border-border flex items-center justify-center text-xl font-black text-text-primary rounded-2xl group-hover:bg-accent group-hover:text-white transition-all shadow-sm">
                  {engineer.name.split(' ').map(n => n[0]).join('')}
                </div>
                <div>
                  <h3 className="text-base font-black text-text-primary uppercase tracking-tight">{engineer.name}</h3>
                  <p className="text-[10px] font-mono font-bold text-accent mt-0.5 tracking-widest uppercase">{engineer.designation}</p>
                  <p className="text-[9px] font-mono font-bold text-text-muted mt-0.5 tracking-widest">{engineer.role.replace('_', ' ')} • {engineer.id.toUpperCase()}</p>
                </div>
              </div>

              <div className="space-y-4 mb-10">
                <div className="flex items-center gap-3 text-xs font-bold text-text-muted">
                  <div className="p-2 bg-bg-main border border-border rounded-lg">
                    <Mail className="w-3.5 h-3.5" />
                  </div>
                  {engineer.email}
                </div>
                <div className="flex items-center gap-3 text-xs font-bold text-text-muted">
                  <div className="p-2 bg-bg-main border border-border rounded-lg">
                    <Phone className="w-3.5 h-3.5" />
                  </div>
                  {engineer.mobile || '— No mobile indexed'}
                </div>
              </div>

              <div className="grid grid-cols-3 gap-6 pt-8 border-t border-border">
                <div className="text-center">
                  <p className="text-[9px] font-black uppercase text-text-muted tracking-widest mb-1.5 opacity-60">Enquiry Vol.</p>
                  <p className="text-lg font-black text-text-primary font-mono">{stats.total}</p>
                </div>
                <div className="text-center border-x border-border">
                  <p className="text-[9px] font-black uppercase text-text-muted tracking-widest mb-1.5 opacity-60">Won Index</p>
                  <p className="text-lg font-black text-emerald-600 font-mono">{stats.won}</p>
                </div>
                <div className="text-center">
                  <p className="text-[9px] font-black uppercase text-text-muted tracking-widest mb-1.5 opacity-60">Pipeline</p>
                  <p className="text-lg font-black text-accent font-mono truncate px-1">₹{(stats.pipelineValue / 100000).toFixed(1)}L</p>
                </div>
              </div>

              <div className="mt-8 pt-6 border-t border-border flex gap-3 opacity-0 group-hover:opacity-100 transition-all translate-y-4 group-hover:translate-y-0">
                <button 
                  onClick={() => handleOpenModal(engineer)}
                  className="flex-1 sleek-btn-secondary h-11 text-[10px] tracking-widest"
                >
                  <Edit3 className="w-3.5 h-3.5" /> EDIT PROFILE
                </button>
                <button 
                  onClick={() => navigate(`/engineers/${engineer.id}/leads`)}
                  className="flex-1 sleek-btn-primary h-11 text-[10px] tracking-widest"
                >
                  <Eye className="w-3.5 h-3.5" /> VIEW LEADS
                </button>
              </div>
            </div>
          );
        })}
      </div>

      {/* Persistence Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-6 bg-side-bg/60 backdrop-blur-sm animate-in fade-in duration-300">
          <div className="sleek-card w-full max-w-lg shadow-2xl animate-in zoom-in-95 duration-300">
            <div className="p-6 border-b border-border flex items-center justify-between bg-bg-main">
              <h3 className="text-sm font-black uppercase tracking-widest text-text-primary">
                {editingEngineer ? 'Edit Personnel Profile' : 'Ingest New Personnel'}
              </h3>
              <button 
                onClick={() => setIsModalOpen(false)}
                className="p-2 hover:bg-white rounded-lg transition-colors border border-transparent hover:border-border"
              >
                <X className="w-5 h-5 text-text-muted" />
              </button>
            </div>
            
            <form onSubmit={handleSubmit} className="p-8 space-y-6">
              <div className="grid grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-[10px] font-black text-text-muted uppercase tracking-[0.2em] ml-1">Full Legal Name</label>
                  <input 
                    required
                    type="text" 
                    className="sleek-input h-14 font-bold text-sm" 
                    placeholder="e.g. Rahul Sharma"
                    value={formData.name}
                    onChange={(e) => setFormData({...formData, name: e.target.value})}
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-black text-text-muted uppercase tracking-[0.2em] ml-1">Job Title / Designation</label>
                  <input 
                    required
                    type="text" 
                    className="sleek-input h-14 font-bold text-sm" 
                    placeholder="e.g. Sales Engineer"
                    value={formData.designation}
                    onChange={(e) => setFormData({...formData, designation: e.target.value})}
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-[10px] font-black text-text-muted uppercase tracking-[0.2em] ml-1">Corporate Email</label>
                  <input 
                    required
                    type="email" 
                    className="sleek-input h-14 font-bold text-sm" 
                    placeholder="email@kudammcorp.in"
                    value={formData.email}
                    onChange={(e) => setFormData({...formData, email: e.target.value})}
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-black text-text-muted uppercase tracking-[0.2em] ml-1">Mobile Access</label>
                  <input 
                    type="text" 
                    className="sleek-input h-14 font-bold text-sm" 
                    placeholder="+91..."
                    value={formData.mobile}
                    onChange={(e) => setFormData({...formData, mobile: e.target.value})}
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-[10px] font-black text-text-muted uppercase tracking-[0.2em] ml-1">Assigned Role</label>
                  <select 
                    className="sleek-input h-14 font-bold text-sm"
                    value={formData.role}
                    onChange={(e) => setFormData({...formData, role: e.target.value as UserRole})}
                  >
                    <option value="ENGINEER">FE (Field Engineer)</option>
                    <option value="ADMIN">ADMIN (Central Console)</option>
                  </select>
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-black text-text-muted uppercase tracking-[0.2em] ml-1">System Access Status</label>
                  <select 
                    className="sleek-input h-14 font-bold text-sm"
                    value={formData.isActive ? 'active' : 'inactive'}
                    onChange={(e) => setFormData({...formData, isActive: e.target.value === 'active'})}
                  >
                    <option value="active">Active Entry</option>
                    <option value="inactive">Archived/Inactive</option>
                  </select>
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-[10px] font-black text-text-muted uppercase tracking-[0.2em] ml-1">System Credentials (Password)</label>
                <input 
                  required
                  type="text" 
                  className="sleek-input h-14 font-bold text-sm" 
                  placeholder="Access key..."
                  value={formData.password}
                  onChange={(e) => setFormData({...formData, password: e.target.value})}
                />
              </div>

              <div className="pt-6 flex gap-4">
                <button 
                  type="button" 
                  onClick={() => setIsModalOpen(false)}
                  className="flex-1 sleek-btn-secondary h-14 uppercase tracking-widest text-[10px]"
                >
                  Cancel
                </button>
                <button 
                  type="submit" 
                  className="flex-1 sleek-btn-primary h-14 uppercase tracking-widest text-[10px] shadow-lg shadow-accent/20"
                >
                  <Save className="w-4 h-4" /> Save Engineer
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
