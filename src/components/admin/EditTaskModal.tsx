import React, { useState, useEffect } from 'react';
import { X, ExternalLink } from 'lucide-react';
import { Input } from '../ui/Input';
import { Button } from '../ui/Button';
import { useCurrency } from '../../contexts/CurrencyContext';
import { Task } from '../../types';
import toast from 'react-hot-toast';

interface EditTaskModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (taskData: Partial<Task>) => void;
  task: Task | null;
}

const EditTaskModal: React.FC<EditTaskModalProps> = ({ isOpen, onClose, onSubmit, task }) => {
  const { formatAmountSync } = useCurrency();
  const [formData, setFormData] = useState<Partial<Task>>({
    title: '',
    description: '',
    reward: 0,
    type: 'social_media',
    estimatedTime: '',
    expiresAt: '',
    url: '',
    status: 'available'
  });

  const [urlError, setUrlError] = useState('');

  useEffect(() => {
    if (task) {
      setFormData({
        ...task,
        expiresAt: task.expiresAt ? new Date(task.expiresAt).toISOString().slice(0, 16) : '',
        url: task.url || ''
      });
    }
  }, [task]);

  const validateUrl = (url: string) => {
    if (!url) return true; // URL is optional
    
    try {
      new URL(url);
      return true;
    } catch {
      return false;
    }
  };

  const handleUrlChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const url = e.target.value;
    setFormData(prev => ({ ...prev, url }));
    
    if (url && !validateUrl(url)) {
      setUrlError('Please enter a valid URL (e.g., https://example.com)');
    } else {
      setUrlError('');
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!formData.title || !formData.description || !formData.reward) {
      toast.error('Please fill in all required fields');
      return;
    }

    if (formData.url && !validateUrl(formData.url)) {
      toast.error('Please enter a valid URL');
      return;
    }

    onSubmit(formData);
    onClose();
  };

  if (!isOpen || !task) return null;

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto">
      <div className="fixed inset-0 bg-black bg-opacity-50 transition-opacity" onClick={onClose} />
      
      <div className="flex min-h-full items-center justify-center p-4 text-center sm:p-0">
        <div className="relative transform overflow-hidden rounded-lg bg-white text-left shadow-xl transition-all sm:my-8 sm:w-full sm:max-w-2xl">
          <button
            onClick={onClose}
            className="absolute right-4 top-4 text-gray-400 hover:text-gray-500 focus:outline-none"
          >
            <X size={24} />
          </button>

          <div className="bg-white px-4 pb-4 pt-5 sm:p-6">
            <div className="sm:flex sm:items-start">
              <div className="w-full">
                <h3 className="text-xl font-semibold leading-6 text-gray-900 mb-4">
                  Edit Task
                </h3>

                <form onSubmit={handleSubmit} className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Task Title *
                    </label>
                    <Input
                      value={formData.title}
                      onChange={(e) => setFormData(prev => ({ ...prev, title: e.target.value }))}
                      placeholder="Enter task title"
                    />
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Description *
                    </label>
                    <textarea
                      value={formData.description}
                      onChange={(e) => setFormData(prev => ({ ...prev, description: e.target.value }))}
                      placeholder="Enter task description"
                      className="input min-h-[100px]"
                    />
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Task Link (URL)
                    </label>
                    <Input
                      type="url"
                      value={formData.url || ''}
                      onChange={handleUrlChange}
                      placeholder="https://example.com/task"
                      leftIcon={<ExternalLink size={16} />}
                      error={urlError}
                    />
                    <p className="text-xs text-gray-500 mt-1">
                      Optional: Add a link users need to visit for this task
                    </p>
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Reward (₦) *
                    </label>
                    <Input
                      type="number"
                      value={formData.reward}
                      onChange={(e) => setFormData(prev => ({ ...prev, reward: parseInt(e.target.value) }))}
                      placeholder="Enter reward amount in Naira"
                    />
                    {formData.reward && formData.reward > 0 && (
                      <p className="text-sm text-gray-500 mt-1">
                        Equivalent: {formatAmountSync(formData.reward)}
                      </p>
                    )}
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Task Type
                    </label>
                    <select
                      value={formData.type}
                      onChange={(e) => setFormData(prev => ({ ...prev, type: e.target.value as Task['type'] }))}
                      className="input"
                    >
                      <option value="social_media">Social Media</option>
                      <option value="app_testing">App Testing</option>
                      <option value="survey">Survey</option>
                      <option value="mini_game">Mini Game</option>
                      <option value="ugc">Content Creation</option>
                    </select>
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Estimated Time
                    </label>
                    <Input
                      value={formData.estimatedTime}
                      onChange={(e) => setFormData(prev => ({ ...prev, estimatedTime: e.target.value }))}
                      placeholder="e.g. 5 mins"
                    />
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Expiry Date (Optional)
                    </label>
                    <Input
                      type="datetime-local"
                      value={formData.expiresAt}
                      onChange={(e) => setFormData(prev => ({ ...prev, expiresAt: e.target.value }))}
                    />
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Status
                    </label>
                    <select
                      value={formData.status}
                      onChange={(e) => setFormData(prev => ({ ...prev, status: e.target.value as Task['status'] }))}
                      className="input"
                    >
                      <option value="available">Available</option>
                      <option value="in-progress">In Progress</option>
                      <option value="completed">Completed</option>
                      <option value="verified">Verified</option>
                    </select>
                  </div>
                </form>
              </div>
            </div>
          </div>

          <div className="bg-gray-50 px-4 py-3 sm:flex sm:flex-row-reverse sm:px-6">
            <Button
              type="submit"
              variant="primary"
              onClick={handleSubmit}
              className="w-full sm:w-auto sm:ml-3"
            >
              Save Changes
            </Button>
            <Button
              variant="outline"
              onClick={onClose}
              className="mt-3 w-full sm:mt-0 sm:w-auto"
            >
              Cancel
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default EditTaskModal;