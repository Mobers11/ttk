import React, { useState } from 'react';
import { X, Award, Clock, CheckCircle2, FileText, ExternalLink } from 'lucide-react';
import { Button } from '../ui/Button';
import { Badge } from '../ui/Badge';
import { Task } from '../../types';
import { formatCurrency } from '../../lib/utils';
import { useTaskStore } from '../../stores/taskStore';
import { useAuthStore } from '../../stores/authStore';
import toast from 'react-hot-toast';

interface TaskDetailModalProps {
  task: Task;
  isOpen: boolean;
  onClose: () => void;
}

const TaskDetailModal: React.FC<TaskDetailModalProps> = ({ task, isOpen, onClose }) => {
  const { user } = useAuthStore();
  const { startTask, submitTask, isLoading } = useTaskStore();
  const [proofText, setProofText] = useState('');
  const [isStarted, setIsStarted] = useState(false);
  
  if (!isOpen || !task) return null;

  const handleStartTask = async () => {
    if (!user) {
      toast.error('Please log in to start a task');
      return;
    }

    try {
      const result = await startTask(user.id, task.id);
      if (result) {
        setIsStarted(true);
        toast.success('Task started successfully');
      } else {
        toast.error('Failed to start task');
      }
    } catch (error) {
      toast.error('An error occurred');
    }
  };

  const handleSubmitTask = async () => {
    if (!user) {
      toast.error('Please log in to submit a task');
      return;
    }

    if (!proofText.trim()) {
      toast.error('Please provide proof of completion');
      return;
    }

    try {
      const result = await submitTask(task.id, user.id, proofText);
      if (result) {
        toast.success('Task submitted successfully');
        onClose();
      } else {
        toast.error('Failed to submit task');
      }
    } catch (error) {
      toast.error('An error occurred');
    }
  };

  const handleVisitLink = () => {
    if (task.url) {
      window.open(task.url, '_blank', 'noopener,noreferrer');
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black bg-opacity-50">
      <div className="relative w-full max-w-2xl max-h-[90vh] overflow-y-auto bg-white rounded-xl shadow-lg animate-fade-in animate-slide-up">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-gray-500 hover:text-gray-900"
        >
          <X size={24} />
        </button>
        
        <div className="p-6">
          <div className="flex justify-between items-start mb-4">
            <Badge variant={task.type === 'onboarding' ? 'warning' : 'primary'}>
              {task.type.replace('_', ' ').toUpperCase()}
            </Badge>
            <span className="text-xl font-bold text-primary-500">{formatCurrency(task.reward)}</span>
          </div>
          
          <h2 className="text-xl font-bold mb-2">{task.title}</h2>
          <p className="text-gray-600 mb-6">{task.description}</p>
          
          {task.url && (
            <div className="mb-6">
              <Button
                variant="outline"
                leftIcon={<ExternalLink size={16} />}
                onClick={handleVisitLink}
                className="mb-4"
              >
                Visit Task Link
              </Button>
            </div>
          )}
          
          <div className="flex flex-wrap gap-4 mb-6">
            <div className="flex items-center text-sm text-gray-500">
              <Clock size={16} className="mr-2" />
              <span>Est. time: {task.estimatedTime}</span>
            </div>
            
            <div className="flex items-center text-sm text-gray-500">
              <CheckCircle2 size={16} className="mr-2" />
              <span>{task.completedBy} users completed</span>
            </div>
            
            {task.expiresAt && (
              <div className="flex items-center text-sm text-warning-600">
                <Clock size={16} className="mr-2" />
                <span>Expires: {new Date(task.expiresAt).toLocaleDateString()}</span>
              </div>
            )}
          </div>
          
          <div className="mb-6">
            <h3 className="font-medium text-lg mb-2">Requirements</h3>
            <p className="text-gray-600 mb-4">{task.requirementText}</p>
            
            <h3 className="font-medium text-lg mb-2">Steps to Complete</h3>
            <ol className="list-decimal pl-6 space-y-2">
              {task.steps.map((step, index) => (
                <li key={index} className="text-gray-600">{step}</li>
              ))}
            </ol>
          </div>
          
          {isStarted && (
            <div className="mb-6">
              <h3 className="font-medium text-lg mb-2">Submit Proof of Completion</h3>
              <textarea
                className="w-full h-32 p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
                placeholder="Describe how you completed the task or paste any required codes/links..."
                value={proofText}
                onChange={(e) => setProofText(e.target.value)}
              ></textarea>
            </div>
          )}
          
          <div className="flex justify-between pt-4 border-t border-gray-200">
            <Button variant="outline" onClick={onClose}>
              Close
            </Button>
            
            {!isStarted ? (
              <Button
                variant="primary"
                leftIcon={<Award size={16} />}
                isLoading={isLoading}
                onClick={handleStartTask}
              >
                Start Task
              </Button>
            ) : (
              <Button
                variant="success"
                leftIcon={<FileText size={16} />}
                isLoading={isLoading}
                onClick={handleSubmitTask}
              >
                Submit Task
              </Button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default TaskDetailModal;