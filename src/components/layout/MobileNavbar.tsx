import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { 
  BarChart3, 
  CreditCard, 
  Home, 
  ListChecks, 
  Settings,
  Zap,
  Smartphone,
  MessageCircle
} from 'lucide-react';
import { cn } from '../../lib/utils';

interface MobileNavbarProps {
  isAdmin: boolean;
}

interface NavItem {
  title: string;
  href: string;
  icon: React.ReactNode;
  adminOnly?: boolean;
}

const MobileNavbar: React.FC<MobileNavbarProps> = ({ isAdmin }) => {
  const location = useLocation();
  const currentPath = location.pathname;

  const navItems: NavItem[] = [
    {
      title: 'Home',
      href: '/',
      icon: <Home size={20} />,
    },
    {
      title: 'Tasks',
      href: '/tasks',
      icon: <ListChecks size={20} />,
    },
    {
      title: 'Wallet',
      href: '/wallet',
      icon: <CreditCard size={20} />,
    },
    {
      title: 'App',
      href: '/download-app',
      icon: <Smartphone size={20} className="text-success-500" />,
    },
    {
      title: 'Support',
      href: '/customer-care',
      icon: <MessageCircle size={20} className="text-blue-500" />,
    },
    {
      title: 'Settings',
      href: '/settings',
      icon: <Settings size={20} />,
    },
  ];

  // Filter out admin items if not admin
  const visibleNavItems = navItems.filter(item => !item.adminOnly || isAdmin);

  return (
    <div className="md:hidden fixed bottom-0 left-0 right-0 z-30 bg-white border-t border-gray-200">
      <div className="flex items-center w-full">
        {visibleNavItems.map((item) => {
          const isActive = currentPath === item.href || 
            (item.href !== '/' && currentPath.startsWith(item.href));

          return (
            <Link
              key={item.href}
              to={item.href}
              className="flex-1 flex flex-col items-center justify-center py-2"
            >
              <div
                className={cn(
                  'mb-1',
                  item.href === '/download-app' ? 'animate-pulse' : '',
                  isActive ? 'text-primary-500' : 'text-gray-400'
                )}
              >
                {item.icon}
              </div>
              <span
                className={cn(
                  'text-[10px] font-medium truncate w-full text-center',
                  isActive ? 'text-primary-500' : 'text-gray-500'
                )}
              >
                {item.title}
              </span>
            </Link>
          );
        })}
      </div>
    </div>
  );
};

export default MobileNavbar;