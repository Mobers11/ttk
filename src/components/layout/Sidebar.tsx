import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { 
  BarChart3, 
  CreditCard, 
  DollarSign, 
  Home, 
  ListChecks, 
  Settings, 
  Users,
  Zap,
  Layout,
  Sliders,
  ArrowDownLeft,
  Smartphone,
  MessageCircle
} from 'lucide-react';
import { cn } from '../../lib/utils';

interface SidebarProps {
  isAdmin: boolean;
}

interface NavItem {
  title: string;
  href: string;
  icon: React.ReactNode;
  adminOnly?: boolean;
}

export const navItems: NavItem[] = [
  {
    title: 'Dashboard',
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
    title: 'Boost',
    href: '/boost',
    icon: <Zap size={20} className="text-warning-500" />,
  },
  {
    title: 'Download App',
    href: '/download-app',
    icon: <Smartphone size={20} className="text-success-500" />,
  },
  {
    title: 'Customer Care',
    href: '/customer-care',
    icon: <MessageCircle size={20} className="text-blue-500" />,
  },
  {
    title: 'Admin Dashboard',
    href: '/admin',
    icon: <Layout size={20} />,
    adminOnly: true,
  },
  {
    title: 'Task Management',
    href: '/admin/tasks',
    icon: <ListChecks size={20} />,
    adminOnly: true,
  },
  {
    title: 'Withdrawal Management',
    href: '/admin/withdrawals',
    icon: <ArrowDownLeft size={20} />,
    adminOnly: true,
  },
  {
    title: 'Currency Settings',
    href: '/admin/currencies',
    icon: <DollarSign size={20} />,
    adminOnly: true,
  },
  {
    title: 'System Settings',
    href: '/admin/settings',
    icon: <Sliders size={20} />,
    adminOnly: true,
  },
  {
    title: 'Users',
    href: '/admin/users',
    icon: <Users size={20} />,
    adminOnly: true,
  },
  {
    title: 'Analytics',
    href: '/admin/analytics',
    icon: <BarChart3 size={20} />,
    adminOnly: true,
  },
  {
    title: 'Settings',
    href: '/settings',
    icon: <Settings size={20} />,
  },
];

const Sidebar: React.FC<SidebarProps> = ({ isAdmin }) => {
  const location = useLocation();
  const currentPath = location.pathname;

  return (
    <aside className="hidden md:flex md:w-64 md:flex-col md:fixed md:inset-y-0 pt-16">
      <div className="flex-1 flex flex-col min-h-0 border-r border-gray-200 bg-white">
        <div className="flex-1 flex flex-col pt-5 pb-4 overflow-y-auto">
          <nav className="mt-5 flex-1 px-2 space-y-1">
            {navItems.map((item) => {
              if (item.adminOnly && !isAdmin) return null;

              const isActive = currentPath === item.href || 
                (item.href !== '/' && currentPath.startsWith(item.href));

              return (
                <Link
                  key={item.href}
                  to={item.href}
                  className={cn(
                    'group flex items-center px-2 py-2 text-sm font-medium rounded-md',
                    isActive
                      ? 'bg-primary-50 text-primary-600'
                      : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900',
                    (item.href === '/boost' || item.href === '/download-app') && 'relative'
                  )}
                >
                  <div
                    className={cn(
                      'mr-3',
                      isActive
                        ? 'text-primary-500'
                        : 'text-gray-400 group-hover:text-gray-500',
                      (item.href === '/boost' || item.href === '/download-app') && 'animate-pulse'
                    )}
                  >
                    {item.icon}
                  </div>
                  {item.title}
                  {item.href === '/boost' && (
                    <span className="absolute top-1 right-2 text-xs font-semibold text-warning-500">
                      NEW
                    </span>
                  )}
                  {item.href === '/download-app' && (
                    <span className="absolute top-1 right-2 text-xs font-semibold text-success-500">
                      APP
                    </span>
                  )}
                </Link>
              );
            })}
          </nav>
        </div>
      </div>
    </aside>
  );
};

export default Sidebar;