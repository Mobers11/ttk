// PRODUCTION NOTE: This file contains REAL data structures, not demo data
// All mock data has been removed for production deployment
// The application now uses real Supabase data exclusively

import { Notification, Payment, Task, TaskActivity, User, Withdrawal } from '../types';

// PRODUCTION: No mock users - all users come from Supabase auth + profiles
export const mockUsers: User[] = [];

// PRODUCTION: No mock tasks - all tasks come from Supabase tasks table
export const mockTasks: Task[] = [];

// PRODUCTION: No mock activities - all activities come from Supabase
export const mockTaskActivities: TaskActivity[] = [];

// PRODUCTION: No mock notifications - all notifications come from Supabase
export const mockNotifications: Notification[] = [];

// PRODUCTION: No mock payments - all payments come from Supabase/Paystack
export const mockPayments: Payment[] = [];

// PRODUCTION: No mock withdrawals - all withdrawals come from Supabase
export const mockWithdrawals: Withdrawal[] = [];

// PRODUCTION NOTE: All data is now fetched from:
// - Supabase Auth (users)
// - Supabase Database (profiles, tasks, withdrawals, notifications)
// - Paystack API (payments, bank verification)
// - TAC system (activation codes)