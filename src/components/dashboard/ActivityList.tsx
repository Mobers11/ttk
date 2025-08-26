import React from 'react';
import { Activity, Clock } from 'lucide-react';
import { Card, CardContent, CardHeader } from '../ui/Card';
import { Badge } from '../ui/Badge';
import { useTaskStore } from '../../stores/taskStore';
import { useAuthStore } from '../../stores/authStore';
import { formatDate, formatTime } from '../../lib/utils';
import { useCurrency } from '../../contexts/CurrencyContext';

const ActivityList: React.FC = () => {
  const { user } = useAuthStore();
  const { userTasks } = useTaskStore();
  const { formatAmountSync } = useCurrency();

  if (!user) return null;

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'approved':
        return <Badge variant="success">Approved</Badge>;
      case 'submitted':
        return <Badge variant="warning">Submitted</Badge>;
      case 'started':
        return <Badge variant="primary">In Progress</Badge>;
      case 'rejected':
        return <Badge variant="error">Rejected</Badge>;
      default:
        return <Badge>{status}</Badge>;
    }
  };

  return (
    <Card>
      <CardHeader>
        <div className="flex justify-between items-center">
          <h2 className="text-lg font-semibold">Recent Activity</h2>
          <Activity className="h-5 w-5 text-gray-400" />
        </div>
      </CardHeader>
      <CardContent>
        {userTasks.length === 0 ? (
          <div className="text-center py-6">
            <p className="text-gray-500">No activity yet</p>
            <p className="text-sm text-gray-400 mt-1">
              Start completing tasks to see your activity here
            </p>
          </div>
        ) : (
          <div className="space-y-4">
            {userTasks.map((activity) => (
              <div key={activity.id} className="border-b border-gray-100 pb-4 last:border-b-0 last:pb-0">
                <div className="flex justify-between items-start">
                  <div>
                    <h3 className="font-medium">{activity.task.title}</h3>
                    <div className="flex items-center text-sm text-gray-500 mt-1">
                      <Clock size={14} className="mr-1" />
                      <span>
                        {formatDate(activity.submittedAt || new Date().toISOString())}{' '}
                        at {formatTime(activity.submittedAt || new Date().toISOString())}
                      </span>
                    </div>
                  </div>
                  <div className="flex flex-col items-end">
                    {getStatusBadge(activity.status)}
                    <span className="text-sm font-medium text-gray-900 mt-1">
                      {formatAmountSync(activity.reward)}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </CardContent>
    </Card>
  );
};

export default ActivityList;