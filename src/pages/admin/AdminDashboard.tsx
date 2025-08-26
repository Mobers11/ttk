import React from 'react';
import { BarChart3, DollarSign, Users, CheckCircle2, Settings, Shield } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '../../components/ui/Card';
import { Button } from '../../components/ui/Button';
import { Badge } from '../../components/ui/Badge';
import TACManagement from '../../components/admin/TACManagement';
import { useAuthStore } from '../../stores/authStore';
import { useCurrency } from '../../contexts/CurrencyContext';
import { useNavigate } from 'react-router-dom';

const AdminDashboard: React.FC = () => {
  const navigate = useNavigate();
  const { user } = useAuthStore();
  const { formatAmountSync } = useCurrency();

  if (!user || user.role !== 'admin') {
    return (
      <div className="pt-16 md:pl-64">
        <div className="flex items-center justify-center h-64">
          <p className="text-error-500">You don't have permission to access this page</p>
        </div>
      </div>
    );
  }

  const stats = [
    {
      title: 'Total Users',
      value: '2,580',
      change: '+12%',
      icon: <Users className="h-6 w-6" />,
      color: 'bg-primary-500'
    },
    {
      title: 'Total Revenue',
      value: formatAmountSync(15000000), // ₦15,000,000
      change: '+22%',
      icon: <DollarSign className="h-6 w-6" />,
      color: 'bg-success-500'
    },
    {
      title: 'Task Completions',
      value: '12,345',
      change: '+5%',
      icon: <CheckCircle2 className="h-6 w-6" />,
      color: 'bg-warning-500'
    },
    {
      title: 'Active TACs',
      value: '1,234',
      change: '+18%',
      icon: <Shield className="h-6 w-6" />,
      color: 'bg-error-500'
    }
  ];

  const quickActions = [
    {
      title: 'Task Management',
      description: 'Create and manage tasks',
      icon: <CheckCircle2 className="h-6 w-6" />,
      path: '/admin/tasks',
      color: 'bg-primary-100 text-primary-700'
    },
    {
      title: 'User Management',
      description: 'Manage user accounts',
      icon: <Users className="h-6 w-6" />,
      path: '/admin/users',
      color: 'bg-success-100 text-success-700'
    },
    {
      title: 'Currency Settings',
      description: 'Manage exchange rates',
      icon: <DollarSign className="h-6 w-6" />,
      path: '/admin/currencies',
      color: 'bg-warning-100 text-warning-700'
    },
    {
      title: 'System Settings',
      description: 'Configure platform settings',
      icon: <Settings className="h-6 w-6" />,
      path: '/admin/settings',
      color: 'bg-error-100 text-error-700'
    }
  ];

  return (
    <div className="pt-16 md:pl-64">
      <div className="pb-4">
        <h1 className="text-2xl font-bold text-gray-900">Admin Dashboard</h1>
        <p className="text-gray-600 mt-1">Manage and monitor platform activity</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-6">
        {stats.map((stat, index) => (
          <Card key={index}>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div className={`${stat.color} p-3 rounded-lg text-white`}>
                  {stat.icon}
                </div>
                <span className={`text-sm font-medium ${
                  stat.change.startsWith('+') ? 'text-success-600' : 'text-error-600'
                }`}>
                  {stat.change}
                </span>
              </div>
              <div className="mt-4">
                <h3 className="text-lg font-semibold text-gray-900">{stat.value}</h3>
                <p className="text-sm text-gray-500">{stat.title}</p>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-6">
        {quickActions.map((action, index) => (
          <Card 
            key={index}
            className="cursor-pointer hover:border-primary-300 transition-all duration-200"
            onClick={() => navigate(action.path)}
          >
            <CardContent className="p-6">
              <div className={`${action.color} p-3 rounded-lg w-12 h-12 flex items-center justify-center mb-4`}>
                {action.icon}
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-1">{action.title}</h3>
              <p className="text-sm text-gray-500">{action.description}</p>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* TAC Management Section */}
      <div className="mb-6">
        <h2 className="text-xl font-bold text-gray-900 mb-4">TAC Management</h2>
        <TACManagement />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle>Recent User Registrations</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {[1, 2, 3].map((_, index) => (
                <div key={index} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                  <div className="flex items-center">
                    <div className="h-10 w-10 rounded-full bg-primary-100 flex items-center justify-center text-primary-700 font-medium">
                      JD
                    </div>
                    <div className="ml-4">
                      <p className="text-sm font-medium text-gray-900">John Doe</p>
                      <p className="text-sm text-gray-500">john@example.com</p>
                    </div>
                  </div>
                  <Badge variant="success">Verified</Badge>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Task Completion Stats</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {['Social Media', 'Surveys', 'App Testing'].map((type, index) => (
                <div key={index} className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-gray-900">{type}</p>
                    <div className="mt-1">
                      <div className="w-full bg-gray-200 rounded-full h-2">
                        <div 
                          className="bg-primary-500 rounded-full h-2" 
                          style={{ width: `${85 - (index * 15)}%` }}
                        ></div>
                      </div>
                    </div>
                  </div>
                  <span className="text-sm text-gray-500">{85 - (index * 15)}%</span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default AdminDashboard;