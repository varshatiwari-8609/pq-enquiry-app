
import { ReactNode } from 'react';
import { NavLink } from 'react-router-dom';
import { 
  LayoutDashboard, 
  PlusCircle, 
  ListTodo, 
  Users, 
  FileBox, 
  Settings, 
  LogOut,
  ChevronRight,
  TrendingUp,
  Clock,
  Search,
  Database,
  ShieldCheck
} from 'lucide-react';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

import { useAuth } from '../context/AuthContext';

interface LayoutProps {
  children: ReactNode;
  userRole: string;
}

export default function Layout({ children, userRole }: LayoutProps) {
  const { user, logout } = useAuth();
  const isAdmin = userRole === 'SUPER_ADMIN' || userRole === 'ADMIN';

  const handleLogout = async () => {
    try {
      await logout();
    } catch (error) {
      console.error("Logout failed:", error);
    }
  };

  const navItems = isAdmin 
    ? [
        { name: 'Dashboard', path: '/dashboard', icon: LayoutDashboard },
        { name: 'Enquiry Master Sheet', path: '/enquiries', icon: ListTodo },
        { name: 'Admin Users', path: '/admins', icon: ShieldCheck },
        { name: 'Sales Engineers', path: '/engineers', icon: Users },
        { name: 'Activity Log', path: '/activity', icon: FileBox },
        { name: 'Settings', path: '/settings', icon: Settings },
      ]
    : [
        { name: 'Dashboard', path: '/dashboard', icon: LayoutDashboard },
        { name: 'My Enquiries', path: `/engineers/${user?.id}/leads`, icon: ListTodo },
        { name: 'Add New Enquiry', path: '/enquiries/new', icon: PlusCircle },
      ];

  return (
    <div className="flex h-screen bg-bg-main font-sans overflow-hidden">
      {/* Sidebar - Sleek Dark Palette */}
      <aside className="w-64 bg-side-bg text-white flex flex-col shrink-0 border-r border-white/5 shadow-2xl z-30">
        <div className="p-6 border-b border-white/5 flex items-center gap-3">
          <div className="w-10 h-10 bg-accent rounded-xl flex items-center justify-center text-white font-black text-xl shadow-lg shadow-accent/20">
            KC
          </div>
          <div>
            <h1 className="text-lg font-extrabold tracking-tight leading-none text-white uppercase">Kudamm Corporation</h1>
            <p className="text-[10px] uppercase tracking-widest text-slate-400 mt-1 font-bold">PQ Enquiry Management</p>
          </div>
        </div>

        <nav className="flex-1 overflow-y-auto py-6">
          <ul className="space-y-1 px-3">
            {navItems.map((item) => (
              <li key={item.path}>
                <NavLink
                  to={item.path}
                  className={({ isActive }) =>
                    twMerge(
                      "flex items-center justify-between px-4 py-3 rounded-xl text-sm font-medium transition-all group",
                      isActive 
                        ? "bg-accent text-white shadow-xl shadow-accent/20" 
                        : "text-slate-400 hover:text-white hover:bg-white/5"
                    )
                  }
                >
                  <div className="flex items-center gap-3">
                    <item.icon className="w-5 h-5 shrink-0" />
                    <span>{item.name}</span>
                  </div>
                  <ChevronRight className="w-3 h-3 opacity-0 group-hover:opacity-50 transition-opacity" />
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>

        <div className="p-6 border-t border-white/5 bg-black/20">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-10 rounded-full bg-accent/20 border border-accent/30 flex items-center justify-center text-xs font-bold text-accent uppercase">
              {user?.name?.split(' ').map(n => n[0]).join('') || '??'}
            </div>
            <div className="overflow-hidden">
              <p className="text-sm font-bold text-white leading-tight truncate">{user?.name || 'Unknown User'}</p>
              <p className="text-[10px] font-medium text-slate-400 uppercase tracking-widest mt-0.5 truncate">{userRole?.replace('_', ' ')}</p>
            </div>
          </div>
          <button 
            onClick={handleLogout}
            className="flex items-center gap-2 text-[10px] font-bold uppercase tracking-widest text-slate-400 hover:text-white transition-colors"
          >
            <LogOut className="w-3.5 h-3.5" />
            End Session
          </button>
        </div>
      </aside>

      {/* Main Container */}
      <main className="flex-1 flex flex-col min-w-0">
        {/* Modern Header */}
        <header className="h-16 bg-white border-b border-border flex items-center justify-between px-8 shrink-0 shadow-sm z-20">
          <div className="flex items-center gap-8">
            <div className="flex flex-col">
              <h2 className="text-sm font-black text-text-primary uppercase tracking-tight">Kudamm Corporation</h2>
              <p className="text-[9px] text-text-muted font-bold uppercase tracking-widest -mt-0.5">PQ Enquiry Management System</p>
            </div>
            <div className="relative group">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-text-muted transition-colors group-focus-within:text-accent" />
              <input 
                type="text" 
                placeholder="Search resources..."
                className="pl-10 pr-4 py-2 bg-bg-main border border-border rounded-lg text-xs w-80 focus:bg-white focus:ring-2 focus:ring-accent/20 focus:border-accent focus:outline-none transition-all"
              />
            </div>
          </div>
          
          <div className="flex items-center gap-4">
            <button className="sleek-btn-secondary h-10 px-6">Export Records</button>
          </div>
        </header>

        {/* Content Area */}
        <div className="flex-1 overflow-y-auto p-8 custom-scrollbar">
          <div className="max-w-[1600px] mx-auto">
            {children}
          </div>
        </div>
      </main>
    </div>
  );
}
