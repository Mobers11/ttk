import React from 'react';
import { Outlet } from 'react-router-dom';
import Navbar from './Navbar';
import Sidebar from './Sidebar';
import MobileNavbar from './MobileNavbar';
import { useAuthStore } from '../../stores/authStore';
import { useTheme } from '../../contexts/ThemeContext';

const MainLayout: React.FC = () => {
  const { isAuthenticated, user, initialize } = useAuthStore();
  const { isDarkMode } = useTheme();
  const isAdmin = user?.role === 'admin';

  // Initialize auth in background
  React.useEffect(() => {
    initialize();
  }, [initialize]);

  // Don't render layout if not authenticated - redirect to login
  if (!isAuthenticated) {
    return <Outlet />;
  }

  return (
    <div className={`min-h-screen bg-gray-50 flex flex-col ${isDarkMode ? 'dark' : ''}`}>
      {/* Navigation Bar */}
      <Navbar />
      
      <div className="flex flex-1">
        {/* Sidebar for desktop */}
        <Sidebar isAdmin={isAdmin} />
        
        {/* Main Content Area */}
        <main className="flex-1 p-4 md:p-6 pb-20 md:pb-6 overflow-y-auto">
          <div className="max-w-7xl mx-auto">
            <Outlet />
          </div>
        </main>
      </div>
      
      {/* Mobile Navigation */}
      <MobileNavbar isAdmin={isAdmin} />
    </div>
  );
};

export default MainLayout;