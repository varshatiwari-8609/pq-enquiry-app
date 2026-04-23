
import { useState, useEffect } from 'react';
import React from 'react';
import { 
  ShieldCheck, 
  UserPlus, 
  Search, 
  Mail, 
  Phone, 
  CheckCircle2, 
  XCircle,
  X,
  Save,
  Edit3,
  Lock
} from 'lucide-react';
import { User, UserRole } from '../types';
import { engineerService } from '../services/engineerService';

export default function AdminManagement() {
  const [admins, setAdmins] = useState<User[]>([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingAdmin, setEditingAdmin] = useState<User | null>(null);
  const [searchTerm, setSearchTerm] = useState('');

  // Form State
  const [formData, setFormData] = useState<Partial<User>>({
    name: '',
    email: '',
    mobile: '',
    role: 'ADMIN',
    designation: 'Administrator',
    isActive: true,
    password: '123456'
  });

  useEffect(() => {
    loadAdmins();
  }, []);

  const loadAdmins = async () => {
    const data = engineerService.getEngineers();
    const adminData = data.filter(u => u.role === 'ADMIN' || u.role === 'SUPER_ADMIN');
    setAdmins(adminData);
  };

  const handleOpenModal = (admin: User | null = null) => {
    if (admin) {
      setEditingAdmin(admin);
      setFormData(admin);
    } else {
      setEditingAdmin(null);
      setFormData({
        name: '',
        email: '',
        mobile: '',
        role: 'ADMIN',
        designation: 'Administrator',
        isActive: true,
        password: '123456'
      });
    }
    setIsModalOpen(true);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (editingAdmin) {
      engineerService.updateEngineer(editingAdmin.id, formData);
    } else {
      engineerService.addEngineer(formData as any);
    }
    setIsModalOpen(false);
    loadAdmins();
  };

  const filteredAdmins = admins.filter(admin => 
    admin.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
    admin.email.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="space-y-10 animate-in fade-in duration-1000">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-border pb-8">
        <div>
          <h2 className="text-4xl font-black tracking-tight text-text-primary uppercase">Control Console: Admin Users</h2>
          <p className="text-sm text-text-muted font-medium mt-1">High-level access management and system administrator registry</p>
        </div>
        <div className="flex items-center gap-4">
          <div className="relative group">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-text-muted transition-colors group-focus-within:text-accent" />
            <input 
              type="text" 
              placeholder="Search administration..."
              className="pl-10 pr-4 py-2.5 bg-white border border-border rounded-xl text-xs w-64 focus:ring-4 focus:ring-accent/10 focus:border-accent focus:outline-none transition-all shadow-sm"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
          <button 
            onClick={() => handleOpenModal()}
            className="sleek-btn-primary h-12 px-8 shadow-lg shadow-accent/20"
          >
            <ShieldCheck className="w-4 h-4" /> 
            Add Admin User
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-8">
        {filteredAdmins.map(admin => (
          <div key={admin.id} className="sleek-card p-8 relative group overflow-hidden transition-all hover:border-accent/40 bg-bg-main/50">
            <div className="absolute top-0 right-0 p-5">
              {admin.isActive ? (
                <span className="px-3 py-1 bg-emerald-50 text-emerald-700 text-[10px] font-black uppercase border border-emerald-200 rounded-full tracking-tighter">Authorized</span>
              ) : (
                <span className="px-3 py-1 bg-rose-50 text-rose-700 text-[10px] font-black uppercase border border-rose-200 rounded-full tracking-tighter">Revoked</span>
              )}
            </div>

            <div className="flex items-center gap-6 mb-10">
              <div className="w-20 h-20 bg-text-primary border border-white/10 flex items-center justify-center text-2xl font-black text-white rounded-[2rem] group-hover:bg-accent transition-all shadow-2xl relative overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-br from-white/10 to-transparent pointer-events-none" />
                {admin.name.split(' ').map(n => n[0]).join('')}
              </div>
              <div className="space-y-1">
                <h3 className="text-xl font-black text-text-primary uppercase tracking-tight leading-none">{admin.name}</h3>
                <div className="flex items-center gap-2">
                  <span className="px-2 py-0.5 bg-accent/10 text-accent text-[9px] font-black rounded uppercase tracking-widest border border-accent/20">System Admin</span>
                  <p className="text-[10px] font-bold text-text-muted uppercase tracking-widest">{admin.designation}</p>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8 border-y border-border py-8">
              <div className="space-y-4">
                <div className="flex items-center gap-3 text-xs font-bold text-text-muted">
                  <div className="p-2 bg-white border border-border rounded-xl">
                    <Mail className="w-4 h-4 text-accent" />
                  </div>
                  <div className="overflow-hidden">
                    <p className="text-[9px] uppercase opacity-50 mb-0.5">Corporate Email</p>
                    <p className="text-text-primary truncate">{admin.email}</p>
                  </div>
                </div>
                <div className="flex items-center gap-3 text-xs font-bold text-text-muted">
                  <div className="p-2 bg-white border border-border rounded-xl">
                    <Phone className="w-4 h-4 text-accent" />
                  </div>
                  <div>
                    <p className="text-[9px] uppercase opacity-50 mb-0.5">Mobile Access</p>
                    <p className="text-text-primary">{admin.mobile || '—'}</p>
                  </div>
                </div>
              </div>
              
              <div className="space-y-4">
                <div className="flex items-center gap-3 text-xs font-bold text-text-muted">
                  <div className="p-2 bg-white border border-border rounded-xl">
                    <Lock className="w-4 h-4 text-accent" />
                  </div>
                  <div>
                    <p className="text-[9px] uppercase opacity-50 mb-0.5">Access Credentials</p>
                    <p className="text-text-primary uppercase font-mono tracking-tighter">Stored Hash • {admin.password ? 'Active' : 'Missing'}</p>
                  </div>
                </div>
                <div className="flex items-center gap-3 text-xs font-bold text-text-muted">
                  <div className="p-2 bg-white border border-border rounded-xl">
                    <ShieldCheck className="w-4 h-4 text-emerald-600" />
                  </div>
                  <div>
                    <p className="text-[9px] uppercase opacity-50 mb-0.5">Authorization Tier</p>
                    <p className="text-emerald-600 uppercase font-black tracking-tight">{admin.role}</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="flex gap-4 opacity-0 group-hover:opacity-100 transition-all translate-y-4 group-hover:translate-y-0">
              <button 
                onClick={() => handleOpenModal(admin)}
                className="flex-1 sleek-btn-primary h-14 text-[10px] tracking-widest font-black"
              >
                <Edit3 className="w-4 h-4" /> RECONFIGURE ADMINISTRATIVE ACCESS
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Admin Management Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-6 bg-side-bg/60 backdrop-blur-sm animate-in fade-in duration-300">
          <div className="sleek-card w-full max-w-lg shadow-2xl animate-in zoom-in-95 duration-300">
            <div className="p-6 border-b border-border flex items-center justify-between bg-bg-main">
              <h3 className="text-sm font-black uppercase tracking-widest text-text-primary">
                {editingAdmin ? 'Modify Administrative Authority' : 'Provision New System Administrator'}
              </h3>
              <button 
                onClick={() => setIsModalOpen(false)}
                className="p-2 hover:bg-white rounded-lg transition-colors border border-transparent hover:border-border"
              >
                <X className="w-5 h-5 text-text-muted" />
              </button>
            </div>
            
            <form onSubmit={handleSubmit} className="p-8 space-y-6">
              <div className="space-y-2">
                <label className="text-[10px] font-black text-text-muted uppercase tracking-[0.2em] ml-1">Admin Full Name</label>
                <input 
                  required
                  type="text" 
                  className="sleek-input h-14 font-bold text-sm" 
                  placeholder="e.g. Mukesh Kumar"
                  value={formData.name}
                  onChange={(e) => setFormData({...formData, name: e.target.value})}
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-[10px] font-black text-text-muted uppercase tracking-[0.2em] ml-1">Email Authority</label>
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
                  <label className="text-[10px] font-black text-text-muted uppercase tracking-[0.2em] ml-1">Mobile Contact</label>
                  <input 
                    type="text" 
                    className="sleek-input h-14 font-bold text-sm" 
                    placeholder="+91..."
                    value={formData.mobile}
                    onChange={(e) => setFormData({...formData, mobile: e.target.value})}
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-[10px] font-black text-text-muted uppercase tracking-[0.2em] ml-1">Designation</label>
                  <input 
                    required
                    type="text" 
                    className="sleek-input h-14 font-bold text-sm" 
                    placeholder="e.g. Director"
                    value={formData.designation}
                    onChange={(e) => setFormData({...formData, designation: e.target.value})}
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-black text-text-muted uppercase tracking-[0.2em] ml-1">System Access</label>
                  <select 
                    className="sleek-input h-14 font-bold text-sm"
                    value={formData.isActive ? 'active' : 'inactive'}
                    onChange={(e) => setFormData({...formData, isActive: e.target.value === 'active'})}
                  >
                    <option value="active">Active/Authorized</option>
                    <option value="inactive">Suspended/Revoked</option>
                  </select>
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-[10px] font-black text-text-muted uppercase tracking-[0.2em] ml-1">Access Credential (Password)</label>
                <div className="relative group">
                  <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-text-muted group-focus-within:text-accent transition-colors" />
                  <input 
                    required
                    type="text" 
                    className="sleek-input h-14 pl-12 font-bold text-sm" 
                    placeholder="Secure access key..."
                    value={formData.password}
                    onChange={(e) => setFormData({...formData, password: e.target.value})}
                  />
                </div>
              </div>

              <div className="pt-6 flex gap-4">
                <button 
                  type="button" 
                  onClick={() => setIsModalOpen(false)}
                  className="flex-1 sleek-btn-secondary h-16 uppercase tracking-widest text-[10px] font-black"
                >
                  Terminate Request
                </button>
                <button 
                  type="submit" 
                  className="flex-1 sleek-btn-primary h-16 uppercase tracking-widest text-[10px] font-black shadow-lg shadow-accent/20"
                >
                  <Save className="w-4 h-4" /> Finalize Authorization
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
