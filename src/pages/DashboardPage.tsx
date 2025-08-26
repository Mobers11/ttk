import React, { useEffect } from 'react';
import { ArrowRight } from 'lucide-react';
import BalanceCard from '../components/dashboard/BalanceCard';
import TasksOverviewCard from '../components/dashboard/TasksOverviewCard';
import ActivityList from '../components/dashboard/ActivityList';
import TACActivationCard from '../components/tac/TACActivationCard';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { CurrencyDisplay } from '../components/ui/CurrencyDisplay';
import { useTaskStore } from '../stores/taskStore';
import { useAuthStore } from '../stores/authStore';
import { useNavigate } from 'react-router-dom';
import { useNotificationStore } from '../stores/notificationStore';
import { useCurrency } from '../contexts/CurrencyContext';
import { useTAC } from '../hooks/useTAC';

const DashboardPage: React.FC = () => {
  const navigate = useNavigate();
  const { user } = useAuthStore();
  const { tasks, fetchTasks, fetchUserTasks } = useTaskStore();
  const { fetchNotifications } = useNotificationStore();
  const { setSelectedCurrency, selectedCurrency } = useCurrency();
  const { hasValidTAC, isLoading: tacLoading } = useTAC();

  useEffect(() => {
    if (user) {
      // Sync currency context with user's preference
      if (user.preferredCurrency && user.preferredCurrency !== selectedCurrency) {
        console.log('🔄 Dashboard: Setting currency from user profile:', user.preferredCurrency);
        setSelectedCurrency(user.preferredCurrency);
      }
      
      fetchTasks();
      fetchUserTasks(user.id);
      fetchNotifications(user.id);
    }
  }, [user, fetchTasks, fetchUserTasks, fetchNotifications, setSelectedCurrency, selectedCurrency]);

  if (!user) {
    navigate('/login');
    return null;
  }

  const previewTasks = tasks.slice(0, 2);

  return (
    <div className="pt-16 md:pl-64">
      <div className="pb-4">
        <h1 className="text-2xl font-bold text-gray-900">Dashboard</h1>
        <p className="text-gray-600 mt-1">Welcome back, {user.name}!</p>
        <p className="text-xs text-gray-400 mt-1">
          Currency: {selectedCurrency} • Balance: <CurrencyDisplay amountInNGN={user.balance} size="sm" />
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
        <BalanceCard />
        <TasksOverviewCard />
      </div>

      {/* TAC Activation Status */}
      {!tacLoading && !hasValidTAC && (
        <div className="mb-6">
          <TACActivationCard />
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
        <Card className="md:col-span-2">
          <CardHeader>
            <div className="flex justify-between items-center">
              <CardTitle>Available Tasks ({tasks.length})</CardTitle>
              <Button
                variant="outline"
                size="sm"
                rightIcon={<ArrowRight size={16} />}
                onClick={() => navigate('/tasks')}
              >
                View All
              </Button>
            </div>
          </CardHeader>
          <CardContent>
            {!hasValidTAC && !tacLoading ? (
              <div className="text-center py-8">
                <p className="text-gray-500">Activate your account to access tasks</p>
                <p className="text-sm text-gray-400 mt-1">Complete TAC activation to start earning</p>
              </div>
            ) : previewTasks.length === 0 ? (
              <div className="text-center py-8">
                <p className="text-gray-500">No tasks available</p>
                <p className="text-sm text-gray-400 mt-1">Check back later for new tasks</p>
              </div>
            ) : (
              <div className="space-y-4">
                {previewTasks.map((task) => (
                  <div 
                    key={task.id}
                    className="bg-white rounded-lg border border-gray-200 p-4 hover:border-primary-300 transition-all cursor-pointer" 
                    onClick={() => navigate('/tasks')}
                  >
                    <div className="flex justify-between">
                      <div className="bg-primary-100 text-primary-800 text-xs font-medium rounded-full px-2.5 py-0.5">
                        {task.type.replace('_', ' ')}
                      </div>
                      <CurrencyDisplay 
                        amountInNGN={task.reward} 
                        size="sm"
                        className="text-primary-500 font-bold"
                      />
                    </div>
                    <h3 className="font-medium mt-2">{task.title}</h3>
                    <p className="text-sm text-gray-500 mt-1 line-clamp-2">{task.description}</p>
                    <div className="flex justify-between items-center mt-3">
                      <span className="text-xs text-gray-500">{task.estimatedTime}</span>
                      <span className="text-xs text-gray-500">{task.completedBy} completed</span>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </CardContent>
        </Card>
        
        <div className="md:col-span-1">
          <ActivityList />
        </div>
      </div>
    </div>
  );
};

export default DashboardPage;