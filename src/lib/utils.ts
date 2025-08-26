import { type ClassValue } from 'clsx';

// Simple class name utility without external dependencies
export function cn(...inputs: ClassValue[]) {
  return inputs
    .flat()
    .filter(Boolean)
    .join(' ')
    .trim();
}

/**
 * Formats currency values
 */
export function formatCurrency(amount: number, currency = '₦'): string {
  return `${currency}${amount.toLocaleString()}`;
}

/**
 * Format date to a more readable format
 */
export function formatDate(date: Date | string): string {
  const d = typeof date === 'string' ? new Date(date) : date;
  return d.toLocaleDateString('en-GB', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  });
}

/**
 * Format time to 12-hour format
 */
export function formatTime(date: Date | string): string {
  const d = typeof date === 'string' ? new Date(date) : date;
  return d.toLocaleTimeString('en-US', {
    hour: 'numeric',
    minute: 'numeric',
    hour12: true,
  });
}

/**
 * Truncate text with ellipsis
 */
export function truncateText(text: string, maxLength: number): string {
  if (text.length <= maxLength) return text;
  return `${text.slice(0, maxLength)}...`;
}

/**
 * Generate a random string for IDs
 */
export function generateId(): string {
  return Math.random().toString(36).substring(2, 15);
}