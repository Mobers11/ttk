import React, { Suspense } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { useAuthStore } from './stores/authStore';
import { ThemeProvider } from './contexts/ThemeContext';
import { CurrencyProvider } from './contexts/CurrencyContext';

// Layout
import MainLayout from './components/layout/MainLayout';

// Lazy load pages
const LoginPage = React.lazy(() => import('./pages/LoginPage'));
const RegisterPage = React.lazy(() => import('./pages/RegisterPage'));
const ForgotPasswordPage = React.lazy(() => import('./pages/ForgotPasswordPage'));
const ResetPasswordPage = React.lazy(() => import('./pages/ResetPasswordPage'));
const DashboardPage = React.lazy(() => import('./pages/DashboardPage'));
const TasksPage = React.lazy(() => import('./pages/TasksPage'));
const WalletPage = React.lazy(() => import('./pages/WalletPage'));
const NotificationsPage = React.lazy(() => import('./pages/NotificationsPage'));
const OnboardingPage = React.lazy(() => import('./pages/OnboardingPage'));
const AdminDashboard = React.lazy(() => import('./pages/admin/AdminDashboard'));
const TaskManagement = React.lazy(() => import('./pages/admin/TaskManagement'));
const CurrencyManagement = React.lazy(() => import('./pages/admin/CurrencyManagement'));
const SystemSettings = React.lazy(() => import('./pages/admin/SystemSettings'));
const WithdrawalManagement = React.lazy(() => import('./pages/admin/WithdrawalManagement'));
const AdminUsersPage = React.lazy(() => import('./pages/AdminUsersPage'));
const AdminAnalyticsPage = React.lazy(() => import('./pages/AdminAnalyticsPage'));
const SettingsPage = React.lazy(() => import('./pages/SettingsPage'));
const BoostPage = React.lazy(() => import('./pages/BoostPage'));
const AdminSetupPage = React.lazy(() => import('./pages/AdminSetupPage'));
const TACPaymentSuccessPage = React.lazy(() => import('./pages/TACPaymentSuccessPage'));
const TACActivationCompletePage = React.lazy(() => import('./pages/TACActivationCompletePage'));
const DownloadAppPage = React.lazy(() => import('./pages/DownloadAppPage'));
const CustomerCarePage = React.lazy(() => import('./pages/CustomerCarePage'));

// Minimal loading component
const LoadingSpinner = () => (
  <div className="min-h-screen bg-gray-50 flex items-center justify-center">
    <div className="text-center">
      <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-500 mx-auto mb-2"></div>
      <p className="text-gray-600 text-sm">Loading...</p>
    </div>
  </div>
);

// Simple Protected Route component
const ProtectedRoute: React.FC<{ children: React.ReactNode; adminOnly?: boolean }> = ({ 
  children, 
  adminOnly = false 
}) => {
  const { isAuthenticated, user } = useAuthStore();
  
  if (!isAuthenticated || !user) {
    return <Navigate to="/login" replace />;
  }
  
  if (adminOnly && user?.role !== 'admin') {
    return <Navigate to="/" replace />;
  }
  
  return <>{children}</>;
};

function App() {
  return (
    <ThemeProvider>
      <CurrencyProvider>
        <Router>
          <Suspense fallback={<LoadingSpinner />}>
            <Routes>
              {/* Public Routes */}
              <Route path="/login" element={<LoginPage />} />
              <Route path="/register" element={<RegisterPage />} />
              <Route path="/forgot-password" element={<ForgotPasswordPage />} />
              <Route path="/reset-password" element={<ResetPasswordPage />} />
              <Route path="/onboarding" element={<OnboardingPage />} />
              <Route path="/admin-setup" element={<AdminSetupPage />} />
              <Route path="/tac-payment-success" element={<TACPaymentSuccessPage />} />
              <Route path="/tac-activation-complete" element={<TACActivationCompletePage />} />
              <Route path="/download-app" element={<DownloadAppPage />} />
              <Route path="/customer-care" element={<CustomerCarePage />} />
              
              {/* Protected Routes with Layout */}
              <Route element={<MainLayout />}>
                <Route 
                  path="/" 
                  element={
                    <ProtectedRoute>
                      <DashboardPage />
                    </ProtectedRoute>
                  } 
                />
                
                <Route 
                  path="/tasks" 
                  element={
                    <ProtectedRoute>
                      <TasksPage />
                    </ProtectedRoute>
                  } 
                />
                
                <Route 
                  path="/wallet" 
                  element={
                    <ProtectedRoute>
                      <WalletPage />
                    </ProtectedRoute>
                  } 
                />
                
                <Route 
                  path="/notifications" 
                  element={
                    <ProtectedRoute>
                      <NotificationsPage />
                    </ProtectedRoute>
                  } 
                />

                <Route 
                  path="/boost" 
                  element={
                    <ProtectedRoute>
                      <BoostPage />
                    </ProtectedRoute>
                  } 
                />

                <Route 
                  path="/settings" 
                  element={
                    <ProtectedRoute>
                      <SettingsPage />
                    </ProtectedRoute>
                  } 
                />
                
                {/* Admin Routes */}
                <Route 
                  path="/admin" 
                  element={
                    <ProtectedRoute adminOnly>
                      <AdminDashboard />
                    </ProtectedRoute>
                  } 
                />
                
                <Route 
                  path="/admin/tasks" 
                  element={
                    <ProtectedRoute adminOnly>
                      <TaskManagement />
                    </ProtectedRoute>
                  } 
                />
                
                <Route 
                  path="/admin/currencies" 
                  element={
                    <ProtectedRoute adminOnly>
                      <CurrencyManagement />
                    </ProtectedRoute>
                  } 
                />
                
                <Route 
                  path="/admin/settings" 
                  element={
                    <ProtectedRoute adminOnly>
                      <SystemSettings />
                    </ProtectedRoute>
                  } 
                />
                
                <Route 
                  path="/admin/withdrawals" 
                  element={
                    <ProtectedRoute adminOnly>
                      <WithdrawalManagement />
                    </ProtectedRoute>
                  } 
                />
                
                <Route 
                  path="/admin/users" 
                  element={
                    <ProtectedRoute adminOnly>
                      <AdminUsersPage />
                    </ProtectedRoute>
                  } 
                />
                
                <Route 
                  path="/admin/analytics" 
                  element={
                    <ProtectedRoute adminOnly>
                      <AdminAnalyticsPage />
                    </ProtectedRoute>
                  } 
                />
              </Route>
              
              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
          </Suspense>
        </Router>
      </CurrencyProvider>
    </ThemeProvider>
  );
}

export default App;