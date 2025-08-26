import React, { useState } from 'react';
import { X, ExternalLink } from 'lucide-react';
import { Input } from '../ui/Input';
import { Button } from '../ui/Button';
import { useCurrency } from '../../contexts/CurrencyContext';
import { useTaskStore } from '../../stores/taskStore';
import toast from 'react-hot-toast';

interface CreateTaskModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const CreateTaskModal: React.FC<CreateTaskModalProps> = ({ isOpen, onClose }) => {
  const { formatAmountSync } = useCurrency();
  const { createTask, isLoading } = useTaskStore();
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    reward: 0,
    type: 'social_media',
    estimatedTime: '',
    expiresAt: '',
    url: '',
    isActive: true,
    requirementText: '',
    steps: ['']
  });

  const [urlError, setUrlError] = useState('');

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

  const handleStepChange = (index: number, value: string) => {
    const newSteps = [...formData.steps];
    newSteps[index] = value;
    setFormData(prev => ({ ...prev, steps: newSteps }));
  };

  const addStep = () => {
    setFormData(prev => ({ ...prev, steps: [...prev.steps, ''] }));
  };

  const removeStep = (index: number) => {
    if (formData.steps.length > 1) {
      const newSteps = formData.steps.filter((_, i) => i !== index);
      setFormData(prev => ({ ...prev, steps: newSteps }));
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!formData.title || !formData.description || !formData.reward) {
      toast.error('Please fill in all required fields');
      return;
    }

    if (formData.url && !validateUrl(formData.url)) {
      toast.error('Please enter a valid URL');
      return;
    }

    const filteredSteps = formData.steps.filter(step => step.trim() !== '');
    if (filteredSteps.length === 0) {
      toast.error('Please add at least one step');
      return;
    }

    try {
      const success = await createTask({
        ...formData,
        steps: filteredSteps,
        requirementText: formData.requirementText || 'Complete the task as described'
      });

      if (success) {
        toast.success('Task created successfully');
        onClose();
        setFormData({
          title: '',
          description: '',
          reward: 0,
          type: 'social_media',
          estimatedTime: '',
          expiresAt: '',
          url: '',
          isActive: true,
          requirementText: '',
          steps: ['']
        });
        setUrlError('');
      } else {
        toast.error('Failed to create task');
      }
    } catch (error) {
      toast.error('An error occurred while creating the task');
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto">
      {/* Backdrop */}
      <div className="fixed inset-0 bg-black bg-opacity-50 transition-opacity" onClick={onClose} />
      
      {/* Modal Container */}
      <div className="flex min-h-full items-center justify-center p-4 text-center sm:p-0">
        <div className="relative transform overflow-hidden rounded-lg bg-white text-left shadow-xl transition-all sm:my-8 sm:w-full sm:max-w-2xl">
          {/* Close Button */}
          <button
            onClick={onClose}
            className="absolute right-4 top-4 text-gray-400 hover:text-gray-500 focus:outline-none"
          >
            <X size={24} />
          </button>

          {/* Modal Content */}
          <div className="bg-white px-4 pb-4 pt-5 sm:p-6">
            <div className="sm:flex sm:items-start">
              <div className="w-full">
                <h3 className="text-xl font-semibold leading-6 text-gray-900 mb-4">
                  Create New Task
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
                      value={formData.url}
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
                    {formData.reward > 0 && (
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
                      onChange={(e) => setFormData(prev => ({ ...prev, type: e.target.value }))}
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
                      Requirements
                    </label>
                    <textarea
                      value={formData.requirementText}
                      onChange={(e) => setFormData(prev => ({ ...prev, requirementText: e.target.value }))}
                      placeholder="What are the requirements to complete this task?"
                      className="input min-h-[80px]"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Steps to Complete *
                    </label>
                    {formData.steps.map((step, index) => (
                      <div key={index} className="flex items-center space-x-2 mb-2">
                        <span className="text-sm text-gray-500 w-6">{index + 1}.</span>
                        <Input
                          value={step}
                          onChange={(e) => handleStepChange(index, e.target.value)}
                          placeholder={`Step ${index + 1}`}
                          className="flex-1"
                        />
                        {formData.steps.length > 1 && (
                          <Button
                            type="button"
                            variant="error"
                            size="sm"
                            onClick={() => removeStep(index)}
                          >
                            Remove
                          </Button>
                        )}
                      </div>
                    ))}
                    <Button
                      type="button"
                      variant="outline"
                      size="sm"
                      onClick={addStep}
                    >
                      Add Step
                    </Button>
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
                  
                  <div className="flex items-center">
                    <input
                      type="checkbox"
                      checked={formData.isActive}
                      onChange={(e) => setFormData(prev => ({ ...prev, isActive: e.target.checked }))}
                      className="rounded border-gray-300 text-primary-600 shadow-sm focus:border-primary-300 focus:ring focus:ring-primary-200 focus:ring-opacity-50"
                    />
                    <span className="ml-2 text-sm text-gray-700">
                      Make task active immediately
                    </span>
                  </div>
                </form>
              </div>
            </div>
          </div>

          {/* Modal Footer */}
          <div className="bg-gray-50 px-4 py-3 sm:flex sm:flex-row-reverse sm:px-6">
            <Button
              type="submit"
              variant="primary"
              onClick={handleSubmit}
              className="w-full sm:w-auto sm:ml-3"
              isLoading={isLoading}
            >
              Create Task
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

export default CreateTaskModal;