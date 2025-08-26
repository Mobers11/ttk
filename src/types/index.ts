export type User = {
  id: string;
  name: string;
  email: string;
  phone: string;
  password?: string; // Optional as we don't want to expose it in the UI
  balance: number;
  isVerified: boolean;
  verificationCode?: string;
  joinedAt: string;
  profilePicture?: string;
  role: 'user' | 'admin';
  tier: 'free' | 'basic' | 'premium';
  completedTasks: number;
  pendingWithdrawal: number;
  country?: string;
  preferredCurrency?: string;
};

export type Task = {
  id: string;
  title: string;
  description: string;
  type: TaskType;
  reward: number;
  estimatedTime: string;
  requirementText: string;
  steps: string[];
  status: 'available' | 'in-progress' | 'completed' | 'verified';
  completedBy: number;
  maxCompletions: number;
  tier: 'free' | 'basic' | 'premium';
  createdAt: string;
  expiresAt?: string;
  clientId?: string;
  url?: string; // URL field for tasks
};

export type TaskType =
  | 'social_media'
  | 'app_testing'
  | 'affiliate'
  | 'survey'
  | 'mini_game'
  | 'ugc'
  | 'referral'
  | 'onboarding';

export type TaskActivity = {
  id: string;
  userId: string;
  taskId: string;
  task: Task;
  status: 'started' | 'submitted' | 'approved' | 'rejected';
  submittedAt?: string;
  reviewedAt?: string;
  reward: number;
  proofImageUrl?: string;
  proofText?: string;
};

export type Notification = {
  id: string;
  userId: string;
  title: string;
  message: string;
  type: 'success' | 'warning' | 'error' | 'info';
  isRead: boolean;
  createdAt: string;
  link?: string;
};

export type Payment = {
  id: string;
  userId: string;
  amount: number;
  currency: string;
  paymentMethod: 'card' | 'bank_transfer' | 'ussd';
  status: 'pending' | 'completed' | 'failed';
  reference: string;
  createdAt: string;
  completedAt?: string;
};

export type Withdrawal = {
  id: string;
  userId: string;
  amount: number;
  currency: string;
  accountDetails: {
    bankName: string;
    accountNumber: string;
    accountName: string;
  };
  status: 'pending' | 'approved' | 'rejected' | 'completed';
  createdAt: string;
  processedAt?: string;
};

export interface AuthState {
  user: User | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  error: string | null;
  initialize: () => Promise<void>; // CRITICAL: Add initialize method
  loadUserProfile: (authUser: any) => Promise<void>; // CRITICAL: Add profile loading method
  login: (email: string, password: string) => Promise<boolean>;
  register: (userData: Partial<User>, password: string) => Promise<boolean>;
  logout: () => void;
  updateUserCurrency: (userId: string, currency: string) => Promise<boolean>;
  updatePassword: (currentPassword: string, newPassword: string) => Promise<boolean>;
  resetPassword: (email: string) => Promise<boolean>;
}