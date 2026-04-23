/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Layout from './components/Layout';
import Dashboard from './pages/Dashboard';
import EngineerDashboard from './pages/EngineerDashboard';
import EnquiryList from './pages/EnquiryList';
import EnquiryForm from './pages/EnquiryForm';
import EnquiryDetail from './pages/EnquiryDetail';
import EngineerManagement from './pages/EngineerManagement';
import AdminManagement from './pages/AdminManagement';
import EngineerLeadsView from './pages/EngineerLeadsView';
import Reports from './pages/Reports';
import Login from './pages/Login';
import { AuthProvider, useAuth } from './context/AuthContext';

import { useParams } from 'react-router-dom';

function EngineerLeadsWrapper() {
  const { user } = useAuth();
  const { id } = useParams();
  
  if (user?.role === 'ADMIN' || user?.role === 'SUPER_ADMIN' || user?.id === id) {
    return <EngineerLeadsView />;
  }
  
  return <Navigate to={`/engineers/${user?.id}/leads`} replace />;
}

function AppRoutes() {
  const { user, loading } = useAuth();

  if (loading) {
    return (
      <div className="min-h-screen bg-side-bg flex flex-col items-center justify-center font-mono space-y-6">
        <div className="w-16 h-16 border-4 border-accent/20 border-t-accent rounded-full animate-spin shadow-2xl" />
        <p className="text-[10px] uppercase tracking-[0.4em] font-black text-white animate-pulse">Initializing Protocol</p>
      </div>
    );
  }

  return (
    <Routes>
      <Route path="/login" element={!user ? <Login /> : (
        user.role === 'ADMIN' || user.role === 'SUPER_ADMIN' 
          ? <Navigate to="/dashboard" replace /> 
          : <Navigate to={`/engineers/${user.id}/leads`} replace />
      )} />
      <Route
        path="/*"
        element={
          user ? (
            <Layout userRole={user.role}>
              <Routes>
                <Route path="/" element={
                  user.role === 'ADMIN' || user.role === 'SUPER_ADMIN' 
                    ? <Navigate to="/dashboard" replace /> 
                    : <Navigate to={`/engineers/${user.id}/leads`} replace />
                } />
                <Route 
                  path="/dashboard" 
                  element={user.role === 'ADMIN' || user.role === 'SUPER_ADMIN' ? <Dashboard /> : <EngineerDashboard />} 
                />
                <Route path="/enquiries" element={
                  (user.role === 'ADMIN' || user.role === 'SUPER_ADMIN') 
                    ? <EnquiryList /> 
                    : <Navigate to={`/engineers/${user.id}/leads`} replace />
                } />
                <Route path="/enquiries/new" element={<EnquiryForm />} />
                <Route path="/enquiries/:id" element={<EnquiryDetail />} />
                <Route path="/enquiries/:id/edit" element={<EnquiryForm />} />
                <Route path="/activity" element={
                  (user.role === 'ADMIN' || user.role === 'SUPER_ADMIN')
                    ? <div className="sleek-card p-20 text-center uppercase font-black opacity-20 tracking-widest text-4xl">Activity Insight Portal Deployment Pending</div>
                    : <Navigate to={`/engineers/${user.id}/leads`} replace />
                } />
                <Route path="/followups" element={<div className="sleek-card p-20 text-center uppercase font-black opacity-20 tracking-widest text-4xl">Follow-up Interface Deployment Pending</div>} />
                <Route path="/reports" element={
                  (user.role === 'ADMIN' || user.role === 'SUPER_ADMIN')
                    ? <Reports />
                    : <Navigate to={`/engineers/${user.id}/leads`} replace />
                } />
                <Route path="/engineers" element={
                  (user.role === 'ADMIN' || user.role === 'SUPER_ADMIN')
                    ? <EngineerManagement />
                    : <Navigate to={`/engineers/${user.id}/leads`} replace />
                } />
                <Route path="/admins" element={
                  (user.role === 'ADMIN' || user.role === 'SUPER_ADMIN')
                    ? <AdminManagement />
                    : <Navigate to={`/engineers/${user.id}/leads`} replace />
                } />
                <Route path="/engineers/:id/leads" element={<EngineerLeadsWrapper />} />
                <Route path="/settings" element={
                  (user.role === 'ADMIN' || user.role === 'SUPER_ADMIN')
                    ? <div className="sleek-card p-20 text-center uppercase font-black opacity-20 tracking-widest text-4xl">System Control Portal Under Maintenance</div>
                    : <Navigate to={`/engineers/${user.id}/leads`} replace />
                } />
                <Route path="*" element={
                  user.role === 'ADMIN' || user.role === 'SUPER_ADMIN' 
                    ? <Navigate to="/dashboard" replace /> 
                    : <Navigate to={`/engineers/${user.id}/leads`} replace />
                } />
              </Routes>
            </Layout>
          ) : (
            <Navigate to="/login" replace />
          )
        }
      />
    </Routes>
  );
}

export default function App() {
  return (
    <Router>
      <AuthProvider>
        <AppRoutes />
      </AuthProvider>
    </Router>
  );
}
