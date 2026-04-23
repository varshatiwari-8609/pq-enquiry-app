
import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { useNavigate, Navigate } from 'react-router-dom';
import { ShieldCheck, ArrowRight, Zap, Mail, Lock, AlertCircle } from 'lucide-react';

export default function Login() {
  const { user, signInWithEmail, loading } = useAuth();
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [localLoading, setLocalLoading] = useState(false);

  if (user) {
    if (user.role === 'ADMIN' || user.role === 'SUPER_ADMIN') {
      return <Navigate to="/dashboard" replace />;
    } else {
      return <Navigate to={`/engineers/${user.id}/leads`} replace />;
    }
  }

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setLocalLoading(true);
    try {
      await signInWithEmail(email, password);
    } catch (err: any) {
      console.error("Authentication fault:", err);
      setError(err.message || 'Invalid credentials or system fault');
    } finally {
      setLocalLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-side-bg flex items-center justify-center p-6 font-sans relative overflow-hidden">
      {/* Dynamic Background Accents */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
        <div className="absolute top-[-10%] left-[-5%] w-[40%] h-[60%] bg-accent/20 blur-[120px] rounded-full animate-pulse" />
        <div className="absolute bottom-[-10%] right-[-5%] w-[40%] h-[60%] bg-blue-400/10 blur-[120px] rounded-full animate-pulse delay-700" />
      </div>

      <div className="w-full max-w-[450px] relative z-10 animate-in fade-in zoom-in-95 duration-1000">
        <div className="flex flex-col items-center mb-10">
          <div className="w-16 h-16 bg-accent rounded-2xl flex items-center justify-center text-white font-black text-2xl shadow-2xl shadow-accent/40 mb-6 -rotate-3">
            KC
          </div>
          <h1 className="text-3xl font-black text-white tracking-tight uppercase text-center leading-tight">
            Kudamm <br /> 
            <span className="text-accent">Corporation</span>
          </h1>
        </div>

        <div className="sleek-card bg-white/95 backdrop-blur-xl border-white/20 p-8 shadow-[0_20px_50px_rgba(0,0,0,0.4)]">
          <form onSubmit={handleLogin} className="space-y-6">
            <div className="text-center mb-8">
              <ShieldCheck className="w-10 h-10 text-accent mx-auto mb-3" />
              <h2 className="text-lg font-extrabold text-text-primary tracking-tight uppercase">Kudamm Corporation Login</h2>
              <p className="text-[10px] text-text-muted font-bold mt-1 uppercase tracking-widest leading-relaxed px-4">PQ Enquiry Management System</p>
            </div>

            {error && (
              <div className="p-3 bg-rose-50 border border-rose-100 rounded-lg flex items-start gap-2 text-rose-600 text-[11px] font-bold animate-in shake duration-500">
                <AlertCircle className="w-3.5 h-3.5 shrink-0 mt-0.5" />
                <span>{error}</span>
              </div>
            )}

            <div className="space-y-4">
              <div className="space-y-1.5">
                <label className="text-[10px] font-black text-text-muted uppercase tracking-widest ml-1">Email Address</label>
                <div className="relative group">
                  <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-text-muted group-focus-within:text-accent transition-colors" />
                  <input 
                    type="email" 
                    required
                    placeholder="name@kudammcorp.in"
                    className="sleek-input h-12 pl-12 font-bold text-sm"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                <label className="text-[10px] font-black text-text-muted uppercase tracking-widest ml-1">Password</label>
                <div className="relative group">
                  <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-text-muted group-focus-within:text-accent transition-colors" />
                  <input 
                    type="password" 
                    required
                    placeholder="••••••••"
                    className="sleek-input h-12 pl-12 font-bold text-sm"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                  />
                </div>
              </div>
            </div>

            <button 
              type="submit"
              disabled={loading || localLoading}
              className="w-full h-14 sleek-btn-primary shadow-xl shadow-accent/20 font-black text-xs uppercase tracking-[0.2em]"
            >
              {(loading || localLoading) ? (
                <div className="w-5 h-5 border-3 border-white/30 border-t-white rounded-full animate-spin mx-auto" />
              ) : (
                <>
                  Sign In
                  <ArrowRight className="w-4 h-4 ml-2" />
                </>
              )}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
