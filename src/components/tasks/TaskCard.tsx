import React from 'react';
import { Clock, Award, Users, ExternalLink } from 'lucide-react';
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from '../ui/Card';
import { Badge } from '../ui/Badge';
import { Button } from '../ui/Button';
import { CurrencyDisplay } from '../ui/CurrencyDisplay';
import { Task } from '../../types';
import { useTaskStore } from '../../stores/taskStore';
import { useAuthStore } from '../../stores/authStore';
import toast from 'react-hot-toast';

interface TaskCardProps {
  task: Task;
  onViewDetails: (taskId: string) => void;
}

const TaskCard: React.FC<TaskCardProps> = ({ task, onViewDetails }) => {
  const { user } = useAuthStore();
  const { startTask, isLoading } = useTaskStore();

  const handleStartTask = async (e: React.MouseEvent) => {
    e.stopPropagation();
    if (!user) {
      toast.error('Please log in to start a task');
      return;
    }

    try {
      const result = await startTask(user.id, task.id);
      if (result) {
        toast.success('Task started successfully');
        onViewDetails(task.id);
      } else {
        toast.error('Failed to start task');
      }
    } catch (error) {
      toast.error('An error occurred');
    }
  };

  const getTaskTypeIcon = (type: string) => {
    switch (type) {
      case 'social_media':
        return <Badge variant="primary">Social Media</Badge>;
      case 'app_testing':
        return <Badge variant="success">App Testing</Badge>;
      case 'affiliate':
        return <Badge variant="warning">Affiliate</Badge>;
      case 'survey':
        return <Badge variant="secondary">Survey</Badge>;
      case 'mini_game':
        return <Badge variant="primary">Mini Game</Badge>;
      case 'ugc':
        return <Badge>UGC</Badge>;
      case 'referral':
        return <Badge variant="success">Referral</Badge>;
      case 'onboarding':
        return <Badge variant="warning">Onboarding</Badge>;
      default:
        return <Badge>Task</Badge>;
    }
  };

  return (
    <Card 
      className="h-full cursor-pointer hover:border-primary-300 transition-all duration-200" 
      onClick={() => onViewDetails(task.id)}
    >
      <CardHeader>
        <div className="flex justify-between items-start">
          {getTaskTypeIcon(task.type)}
          <CurrencyDisplay 
            amountInNGN={task.reward} 
            size="md"
            className="text-lg font-bold text-primary-500"
          />
        </div>
        <CardTitle className="mt-2">{task.title}</CardTitle>
        <CardDescription className="line-clamp-2">{task.description}</CardDescription>
      </CardHeader>
      
      <CardContent>
        <div className="space-y-3">
          <div className="flex items-center text-sm text-gray-500">
            <Clock size={16} className="mr-2" />
            <span>{task.estimatedTime}</span>
          </div>
          
          <div className="flex items-center text-sm text-gray-500">
            <Users size={16} className="mr-2" />
            <span>{task.completedBy} completed</span>
          </div>
          
          {task.expiresAt && (
            <div className="flex items-center text-sm text-warning-600">
              <Clock size={16} className="mr-2" />
              <span>Expires: {new Date(task.expiresAt).toLocaleDateString()}</span>
            </div>
          )}
        </div>
      </CardContent>
      
      <CardFooter className="flex justify-between">
        <Button 
          variant="outline" 
          size="sm"
          leftIcon={<ExternalLink size={16} />}
          onClick={(e) => {
            e.stopPropagation();
            onViewDetails(task.id);
          }}
        >
          Details
        </Button>
        
        <Button 
          variant="primary" 
          size="sm"
          leftIcon={<Award size={16} />}
          isLoading={isLoading}
          onClick={handleStartTask}
        >
          Start Task
        </Button>
      </CardFooter>
    </Card>
  );
};

export default TaskCard;