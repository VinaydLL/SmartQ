import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './contexts/AuthContext';

// Customer Portal Pages
import { CustomerHome } from './pages/customer/CustomerHome';
import { SelectHospital } from './pages/customer/SelectHospital';
import { SelectService } from './pages/customer/SelectService';
import { JoinQueueModal } from './pages/customer/JoinQueueModal';
import { TokenTracking } from './pages/customer/TokenTracking';
import { CheckToken } from './pages/customer/CheckToken';
import { TokenHistory } from './pages/customer/TokenHistory';
import { CustomerLogin } from './pages/customer/CustomerLogin';

// Admin Portal Pages
import { AdminLayout } from './layouts/AdminLayout';
import { AdminLogin } from './pages/admin/AdminLogin';
import { AdminDashboard } from './pages/admin/AdminDashboard';
import { AdminQueues } from './pages/admin/AdminQueues';
import { AdminLiveQueueControl } from './pages/admin/AdminLiveQueueControl';
import { AdminCounters } from './pages/admin/AdminCounters';
import { AdminServices } from './pages/admin/AdminServices';
import { AdminStaff } from './pages/admin/AdminStaff';
import { AdminAnalytics } from './pages/admin/AdminAnalytics';
import { AdminAuditLogs } from './pages/admin/AdminAuditLogs';

// Protected Admin Route Guard
const ProtectedAdminRoute: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { isAuthenticated, loading } = useAuth();

  if (loading) {
    return (
      <div className="min-h-screen bg-slate-900 flex items-center justify-center">
        <div className="w-8 h-8 border-4 border-emerald-500 border-t-transparent rounded-full animate-spin"></div>
      </div>
    );
  }

  if (!isAuthenticated) {
    return <Navigate to="/admin/login" replace />;
  }

  return <>{children}</>;
};

export function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Routes>
          {/* CUSTOMER PORTAL */}
          {/* Main customer journey: Select Hospital -> Select Service -> Join Queue -> Token Tracking */}
          <Route path="/" element={<CustomerHome />} />
          <Route path="/customer" element={<CustomerHome />} />
          <Route path="/select-hospital" element={<SelectHospital />} />
          <Route path="/select-service" element={<SelectService />} />
          <Route path="/join-queue" element={<JoinQueueModal />} />
          <Route path="/queue/:token" element={<TokenTracking />} />
          <Route path="/check-token" element={<CheckToken />} />
          <Route path="/customer/history" element={<TokenHistory />} />
          <Route path="/customer/login" element={<CustomerLogin />} />

          {/* ADMIN PORTAL */}
          <Route path="/login" element={<CustomerLogin />} />
          <Route path="/staff/login" element={<AdminLogin />} />
          <Route path="/admin/login" element={<AdminLogin />} />
          <Route
            path="/admin"
            element={
              <ProtectedAdminRoute>
                <AdminLayout />
              </ProtectedAdminRoute>
            }
          >
            <Route index element={<AdminDashboard />} />
            <Route path="queues" element={<AdminQueues />} />
            <Route path="queues/:id" element={<AdminLiveQueueControl />} />
            <Route path="counters" element={<AdminCounters />} />
            <Route path="services" element={<AdminServices />} />
            <Route path="staff" element={<AdminStaff />} />
            <Route path="analytics" element={<AdminAnalytics />} />
            <Route path="audit-logs" element={<AdminAuditLogs />} />
          </Route>

          {/* Catch-all redirect to customer home */}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
}

export default App;
