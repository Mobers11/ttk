import React, { useEffect, useState } from 'react';
import { Search, Filter } from 'lucide-react';
import { Input } from '../components/ui/Input';
import TaskCard from '../components/tasks/TaskCard';
import TaskDetailModal from '../components/tasks/TaskDetailModal';
import TACGuard from '../components/tasks/TACGuard';
import { useTaskStore } from '../stores/taskStore';
import { Task } from '../types';

const TasksPage: React.FC = () => {
  const { tasks, fetchTasks, isLoading } = useTaskStore();
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedTaskType, setSelectedTaskType] = useState<string>('all');
  const [selectedTask, setSelectedTask] = useState<Task | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  useEffect(() => {
    fetchTasks();
  }, [fetchTasks]);

  const handleViewDetails = (taskId: string) => {
    const task = tasks.find(t => t.id === taskId);
    if (task) {
      setSelectedTask(task);
      setIsModalOpen(true);
    }
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
  };

  const filteredTasks = tasks.filter(task => {
    const matchesSearch = task.title.toLowerCase().includes(searchTerm.toLowerCase()) || 
                         task.description.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesType = selectedTaskType === 'all' || task.type === selectedTaskType;
    
    return matchesSearch && matchesType;
  });

  const taskTypes = [
    { value: 'all', label: 'All Tasks' },
    { value: 'social_media', label: 'Social Media' },
    { value: 'app_testing', label: 'App Testing' },
    { value: 'affiliate', label: 'Affiliate' },
    { value: 'survey', label: 'Surveys' },
    { value: 'mini_game', label: 'Mini Games' },
    { value: 'ugc', label: 'Content Creation' },
    { value: 'referral', label: 'Referrals' },
    { value: 'onboarding', label: 'Onboarding' }
  ];

  return (
    <div className="pt-16 md:pl-64">
      <div className="pb-4">
        <h1 className="text-2xl font-bold text-gray-900">Available Tasks</h1>
        <p className="text-gray-600 mt-1">Complete tasks to earn rewards</p>
      </div>

      <TACGuard feature="tasks">
        <div className="mb-6 flex flex-col md:flex-row gap-4">
          <div className="w-full md:w-1/2">
            <Input
              placeholder="Search tasks..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              leftIcon={<Search size={18} />}
            />
          </div>
          
          <div className="w-full md:w-1/2">
            <div className="relative">
              <div className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none">
                <Filter size={18} className="text-gray-500" />
              </div>
              <select
                value={selectedTaskType}
                onChange={(e) => setSelectedTaskType(e.target.value)}
                className="input pl-10"
              >
                {taskTypes.map(type => (
                  <option key={type.value} value={type.value}>
                    {type.label}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </div>

        {isLoading ? (
          <div className="flex justify-center items-center h-64">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary-500"></div>
          </div>
        ) : filteredTasks.length === 0 ? (
          <div className="bg-white rounded-lg shadow p-6 text-center">
            <h3 className="text-lg font-medium text-gray-900">No tasks found</h3>
            <p className="mt-2 text-gray-500">
              {searchTerm || selectedTaskType !== 'all' ? 
                'Try adjusting your filters to see more tasks.' : 
                'Check back later for new tasks!'}
            </p>
          </div>
        ) : (
          <>
            <div className="mb-4">
              <p className="text-gray-600">
                {filteredTasks.length} task{filteredTasks.length !== 1 ? 's' : ''} available
              </p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredTasks.map(task => (
                <TaskCard 
                  key={task.id} 
                  task={task} 
                  onViewDetails={handleViewDetails}
                />
              ))}
            </div>
          </>
        )}
        
        {selectedTask && (
          <TaskDetailModal
            task={selectedTask}
            isOpen={isModalOpen}
            onClose={handleCloseModal}
          />
        )}
      </TACGuard>
    </div>
  );
};

export default TasksPage;