import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Bell, ChevronDown, LogOut, Menu, User } from 'lucide-react';
import { useAuthStore } from '../../stores/authStore';
import { useNotificationStore } from '../../stores/notificationStore';
import { CurrencyDisplay } from '../ui/CurrencyDisplay';
import MobileMenu from './MobileMenu';

const Navbar: React.FC = () => {
  const { user, logout } = useAuthStore();
  const { unreadCount } = useNotificationStore();
  const [isProfileOpen, setIsProfileOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  if (!user) return null;

  return (
    <>
      <nav className="bg-white border-b border-gray-200 fixed w-full z-30">
        <div className="px-4 md:px-6 mx-auto">
          <div className="flex justify-between h-16">
            <div className="flex items-center">
              <div className="flex-shrink-0 flex items-center">
                <Link to="/" className="flex items-center">
                  <span className="text-primary-500 text-2xl font-bold">
                    Task<span className="text-success-500">Afrik</span>
                  </span>
                </Link>
              </div>
              
              <div className="hidden md:ml-6 md:flex md:space-x-4">
                {/* Desktop navigation links go here if needed */}
              </div>
            </div>
            
            <div className="flex items-center">
              <div className="hidden md:flex items-center border rounded-lg py-1.5 px-3 mr-4 bg-gray-50">
                <span className="text-xs text-gray-500 mr-1">Balance:</span>
                <CurrencyDisplay amountInNGN={user.balance} size="sm" />
              </div>
              
              <Link to="/notifications" className="relative p-2 text-gray-500 hover:text-primary-500 mr-4">
                <Bell size={20} />
                {unreadCount > 0 && (
                  <span className="absolute top-1 right-1 flex h-4 w-4 items-center justify-center rounded-full bg-error-500 text-xs text-white">
                    {unreadCount > 9 ? '9+' : unreadCount}
                  </span>
                )}
              </Link>
              
              <div className="relative ml-3">
                <div>
                  <button
                    type="button"
                    className="flex items-center text-sm rounded-full focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary-500"
                    onClick={() => setIsProfileOpen(!isProfileOpen)}
                  >
                    <span className="sr-only">Open user menu</span>
                    <div className="h-8 w-8 rounded-full bg-primary-100 flex items-center justify-center text-primary-700 font-medium">
                      {user.name ? user.name.charAt(0) : 'U'}
                    </div>
                    <span className="hidden md:block ml-2 text-sm font-medium text-gray-700 truncate max-w-[100px]">
                      {user.name || 'User'}
                    </span>
                    <ChevronDown size={16} className="ml-1 text-gray-500" />
                  </button>
                </div>
                
                {isProfileOpen && (
                  <div
                    className="origin-top-right absolute right-0 mt-2 w-48 rounded-md shadow-lg bg-white ring-1 ring-black ring-opacity-5 focus:outline-none"
                    onClick={() => setIsProfileOpen(false)}
                  >
                    <div className="py-1">
                      <Link
                        to="/settings"
                        className="flex items-center px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                      >
                        <User size={16} className="mr-2" />
                        Settings
                      </Link>
                      <button
                        onClick={logout}
                        className="flex items-center w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                      >
                        <LogOut size={16} className="mr-2" />
                        Sign out
                      </button>
                    </div>
                  </div>
                )}
              </div>
              
              <button
                type="button"
                className="md:hidden ml-2 p-2 text-gray-500 hover:text-primary-500 focus:outline-none"
                onClick={() => setIsMobileMenuOpen(true)}
              >
                <Menu size={20} />
              </button>
            </div>
          </div>
        </div>
      </nav>
      
      <MobileMenu
        isOpen={isMobileMenuOpen}
        onClose={() => setIsMobileMenuOpen(false)}
        isAdmin={user.role === 'admin'}
      />
    </>
  );
};

export default Navbar;