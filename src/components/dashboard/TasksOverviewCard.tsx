import React from 'react';
import { CheckCircle2, Clock } from 'lucide-react';
import { Card, CardContent, CardHeader } from '../ui/Card';
import { Button } from '../ui/Button';
import { useTaskStore } from '../../stores/taskStore';
import { useAuthStore } from '../../stores/authStore';
import { Link } from 'react-router-dom';

const TasksOverviewCard: React.FC = () => {
  const { user } = useAuthStore();
  const { tasks, userTasks } = useTaskStore();

  if (!user) return null;
  
  const completedTasks = userTasks.filter(task => 
    task.status === 'approved' || task.status === 'submitted'
  ).length;
  
  const availableTasks = tasks.length;

  return (
    <Card>
      <CardHeader className="pb-2">
        <div className="flex justify-between items-center">
          <h3 className="text-sm font-medium text-gray-500">Tasks Overview</h3>
        </div>
      </CardHeader>
      <CardContent>
        <div className="mt-1 space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div className="bg-primary-50 rounded-lg p-3">
              <div className="flex items-center mb-1">
                <Clock className="h-4 w-4 text-primary-500 mr-1" />
                <span className="text-sm font-medium text-primary-700">Available</span>
              </div>
              <p className="text-xl font-bold text-primary-900">{availableTasks}</p>
            </div>
            
            <div className="bg-success-50 rounded-lg p-3">
              <div className="flex items-center mb-1">
                <CheckCircle2 className="h-4 w-4 text-success-500 mr-1" />
                <span className="text-sm font-medium text-success-700">Completed</span>
              </div>
              <p className="text-xl font-bold text-success-900">{completedTasks}</p>
            </div>
          </div>
          
          <Link to="/tasks">
            <Button variant="primary" fullWidth>
              View All Tasks
            </Button>
          </Link>
        </div>
      </CardContent>
    </Card>
  );
};

export default TasksOverviewCard;