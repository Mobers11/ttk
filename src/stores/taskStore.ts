import { create } from 'zustand';
import { supabase } from '../lib/supabase';
import { Task, TaskActivity } from '../types';
import toast from 'react-hot-toast';

interface TaskState {
  tasks: Task[];
  userTasks: TaskActivity[];
  isLoading: boolean;
  error: string | null;
  fetchTasks: () => Promise<void>;
  fetchUserTasks: (userId: string) => Promise<void>;
  createTask: (taskData: any) => Promise<boolean>;
  updateTask: (taskId: string, taskData: Partial<Task>) => Promise<boolean>;
  deleteTask: (taskId: string) => Promise<boolean>;
  startTask: (userId: string, taskId: string) => Promise<boolean>;
  submitTask: (
    taskId: string,
    userId: string,
    proofText?: string,
    proofImageUrl?: string
  ) => Promise<boolean>;
}

export const useTaskStore = create<TaskState>((set, get) => ({
  tasks: [],
  userTasks: [],
  isLoading: false,
  error: null,

  fetchTasks: async () => {
    set({ isLoading: true, error: null });
    try {
      console.log('📋 PRODUCTION: Fetching tasks from Supabase...');
      
      if (!supabase) {
        throw new Error('PRODUCTION ERROR: Supabase client not initialized');
      }

      const { data, error } = await supabase
        .from('tasks')
        .select('*')
        .eq('is_active', true)
        .order('created_at', { ascending: false });

      if (error) {
        console.error('❌ PRODUCTION: Supabase error fetching tasks:', error);
        throw new Error(`Database error: ${error.message}`);
      }

      const formattedTasks: Task[] = (data || []).map(task => ({
        id: task.id,
        title: task.title,
        description: task.description,
        type: task.type as Task['type'],
        reward: task.reward,
        estimatedTime: task.estimated_time,
        requirementText: task.requirement_text,
        steps: Array.isArray(task.steps) ? task.steps : [],
        status: task.status as Task['status'],
        completedBy: task.completed_by,
        maxCompletions: task.max_completions,
        tier: task.tier as Task['tier'],
        createdAt: task.created_at,
        expiresAt: task.expires_at,
        url: task.url
      }));

      console.log(`✅ PRODUCTION: Fetched ${formattedTasks.length} tasks`);
      set({ tasks: formattedTasks, isLoading: false, error: null });
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : 'Unknown error occurred';
      console.error('❌ PRODUCTION: Error fetching tasks:', error);
      
      let userMessage = 'Failed to load tasks. ';
      if (errorMessage.includes('Failed to fetch')) {
        userMessage += 'Please check your internet connection and try again.';
      } else if (errorMessage.includes('Database error')) {
        userMessage += 'Database connection issue. Please try again later.';
      } else {
        userMessage += 'Please try again later.';
      }
      
      set({ isLoading: false, error: userMessage });
      toast.error(userMessage);
    }
  },

  fetchUserTasks: async (userId: string) => {
    set({ isLoading: true, error: null });
    try {
      console.log('👤 PRODUCTION: Fetching user tasks for:', userId);
      // PRODUCTION: This would fetch from user_tasks table when implemented
      // For now, return empty array as no user_tasks table exists yet
      set({ userTasks: [], isLoading: false, error: null });
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : 'Unknown error occurred';
      console.error('❌ PRODUCTION: Error fetching user tasks:', error);
      set({ isLoading: false, error: errorMessage });
    }
  },

  createTask: async (taskData: any) => {
    set({ isLoading: true, error: null });
    try {
      console.log('➕ PRODUCTION: Creating task...');
      
      const { data, error } = await supabase
        .from('tasks')
        .insert([{
          title: taskData.title,
          description: taskData.description,
          type: taskData.type,
          reward: taskData.reward,
          estimated_time: taskData.estimatedTime || '5 mins',
          requirement_text: taskData.requirementText || 'Complete the task as described',
          steps: taskData.steps || [],
          status: 'available',
          tier: taskData.tier || 'free',
          url: taskData.url,
          expires_at: taskData.expiresAt || null,
          is_active: taskData.isActive !== false
        }])
        .select()
        .single();

      if (error) {
        console.error('❌ PRODUCTION: Supabase error creating task:', error);
        throw new Error(`Failed to create task: ${error.message}`);
      }

      // PRODUCTION: Add the new task to the current state
      const newTask: Task = {
        id: data.id,
        title: data.title,
        description: data.description,
        type: data.type as Task['type'],
        reward: data.reward,
        estimatedTime: data.estimated_time,
        requirementText: data.requirement_text,
        steps: Array.isArray(data.steps) ? data.steps : [],
        status: data.status as Task['status'],
        completedBy: data.completed_by,
        maxCompletions: data.max_completions,
        tier: data.tier as Task['tier'],
        createdAt: data.created_at,
        expiresAt: data.expires_at,
        url: data.url
      };

      set(state => ({
        tasks: [newTask, ...state.tasks],
        isLoading: false,
        error: null
      }));

      console.log('✅ PRODUCTION: Task created successfully');
      toast.success('Task created successfully');
      return true;
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : 'Failed to create task';
      console.error('❌ PRODUCTION: Error creating task:', error);
      set({ isLoading: false, error: errorMessage });
      toast.error(errorMessage);
      return false;
    }
  },

  updateTask: async (taskId: string, taskData: Partial<Task>) => {
    set({ isLoading: true, error: null });
    try {
      console.log('✏️ PRODUCTION: Updating task:', taskId);
      
      const updateData: any = {};
      
      if (taskData.title) updateData.title = taskData.title;
      if (taskData.description) updateData.description = taskData.description;
      if (taskData.type) updateData.type = taskData.type;
      if (taskData.reward !== undefined) updateData.reward = taskData.reward;
      if (taskData.estimatedTime) updateData.estimated_time = taskData.estimatedTime;
      if (taskData.requirementText) updateData.requirement_text = taskData.requirementText;
      if (taskData.steps) updateData.steps = taskData.steps;
      if (taskData.status) updateData.status = taskData.status;
      if (taskData.tier) updateData.tier = taskData.tier;
      if (taskData.url !== undefined) updateData.url = taskData.url;
      if (taskData.expiresAt !== undefined) updateData.expires_at = taskData.expiresAt;

      const { data, error } = await supabase
        .from('tasks')
        .update(updateData)
        .eq('id', taskId)
        .select()
        .single();

      if (error) {
        console.error('❌ PRODUCTION: Supabase error updating task:', error);
        throw new Error(`Failed to update task: ${error.message}`);
      }

      // PRODUCTION: Update the task in the current state
      set(state => ({
        tasks: state.tasks.map(task => 
          task.id === taskId 
            ? {
                ...task,
                title: data.title,
                description: data.description,
                type: data.type as Task['type'],
                reward: data.reward,
                estimatedTime: data.estimated_time,
                requirementText: data.requirement_text,
                steps: Array.isArray(data.steps) ? data.steps : [],
                status: data.status as Task['status'],
                tier: data.tier as Task['tier'],
                url: data.url,
                expiresAt: data.expires_at
              }
            : task
        ),
        isLoading: false,
        error: null
      }));

      console.log('✅ PRODUCTION: Task updated successfully');
      toast.success('Task updated successfully');
      return true;
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : 'Failed to update task';
      console.error('❌ PRODUCTION: Error updating task:', error);
      set({ isLoading: false, error: errorMessage });
      toast.error(errorMessage);
      return false;
    }
  },

  deleteTask: async (taskId: string) => {
    set({ isLoading: true, error: null });
    try {
      console.log('🗑️ PRODUCTION: Deleting task:', taskId);
      
      const { error } = await supabase
        .from('tasks')
        .delete()
        .eq('id', taskId);

      if (error) {
        console.error('❌ PRODUCTION: Supabase error deleting task:', error);
        throw new Error(`Failed to delete task: ${error.message}`);
      }

      // PRODUCTION: Remove the task from the current state
      set(state => ({
        tasks: state.tasks.filter(task => task.id !== taskId),
        isLoading: false,
        error: null
      }));

      console.log('✅ PRODUCTION: Task deleted successfully');
      toast.success('Task deleted successfully');
      return true;
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : 'Failed to delete task';
      console.error('❌ PRODUCTION: Error deleting task:', error);
      set({ isLoading: false, error: errorMessage });
      toast.error(errorMessage);
      return false;
    }
  },

  startTask: async (userId: string, taskId: string) => {
    set({ isLoading: true, error: null });
    try {
      console.log('🚀 PRODUCTION: Starting task for user:', userId, 'task:', taskId);
      
      // PRODUCTION NOTE: This would create a user_task record when that table is implemented
      // For now, we simulate the action
      await new Promise((resolve) => setTimeout(resolve, 500));
      
      set({ isLoading: false, error: null });
      return true;
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : 'Failed to start task';
      console.error('❌ PRODUCTION: Error starting task:', error);
      set({ isLoading: false, error: errorMessage });
      return false;
    }
  },

  submitTask: async (
    taskId: string,
    userId: string,
    proofText?: string,
    proofImageUrl?: string
  ) => {
    set({ isLoading: true, error: null });
    try {
      console.log('📤 PRODUCTION: Submitting task:', taskId, 'for user:', userId);
      
      // PRODUCTION NOTE: This would update the user_task record when that table is implemented
      // For now, we simulate the action
      await new Promise((resolve) => setTimeout(resolve, 800));
      
      set({ isLoading: false, error: null });
      return true;
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : 'Failed to submit task';
      console.error('❌ PRODUCTION: Error submitting task:', error);
      set({ isLoading: false, error: errorMessage });
      return false;
    }
  }
}));