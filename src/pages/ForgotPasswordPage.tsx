import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { AtSign, ArrowLeft } from 'lucide-react';
import { Input } from '../components/ui/Input';
import { Button } from '../components/ui/Button';
import { supabase } from '../lib/supabase';
import toast from 'react-hot-toast';

const ForgotPasswordPage: React.FC = () => {
  const [email, setEmail] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [emailSent, setEmailSent] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!email.trim()) {
      toast.error('Please enter your email address');
      return;
    }

    if (!/\S+@\S+\.\S+/.test(email)) {
      toast.error('Please enter a valid email address');
      return;
    }

    setIsLoading(true);
    
    try {
      const { error } = await supabase.auth.resetPasswordForEmail(email, {
        redirectTo: `https://taskafrik.com/reset-password`,
      });

      if (error) {
        console.error('Password reset error:', error);
        
        // Handle specific error cases
        if (error.message.includes('Email not confirmed')) {
          toast.error('Please confirm your email address first before resetting password');
        } else if (error.message.includes('Invalid email')) {
          toast.error('Please enter a valid email address');
        } else if (error.message.includes('Too many requests')) {
          toast.error('Too many reset attempts. Please wait before trying again');
        } else if (error.message.includes('SMTP')) {
          toast.error('Email service is temporarily unavailable. Please try again later');
        } else {
          toast.error(`Failed to send reset email: ${error.message}`);
        }
        return;
      }

      // Only show success if no error occurred
      setEmailSent(true);
      toast.success('Password reset instructions sent to your email');
      
    } catch (error) {
      console.error('Unexpected error:', error);
      toast.error('An unexpected error occurred. Please try again');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col justify-center py-12 sm:px-6 lg:px-8">
      <div className="sm:mx-auto sm:w-full sm:max-w-md">
        <Link to="/" className="flex justify-center">
          <span className="text-primary-500 text-3xl font-bold">
            Task<span className="text-success-500">Afrik</span>
          </span>
        </Link>
        <h2 className="mt-6 text-center text-3xl font-bold text-gray-900">
          Reset your password
        </h2>
        <p className="mt-2 text-center text-sm text-gray-600">
          Enter your email address and we'll send you instructions to reset your password
        </p>
      </div>

      <div className="mt-8 sm:mx-auto sm:w-full sm:max-w-md">
        <div className="bg-white py-8 px-4 shadow sm:rounded-lg sm:px-10">
          {emailSent ? (
            <div className="text-center">
              <div className="rounded-full bg-success-100 p-3 mx-auto w-12 h-12 flex items-center justify-center">
                <AtSign className="h-6 w-6 text-success-600" />
              </div>
              <h3 className="mt-4 text-lg font-medium text-gray-900">Check your email</h3>
              <p className="mt-2 text-sm text-gray-500">
                We've sent password reset instructions to <strong>{email}</strong>
              </p>
              <p className="mt-2 text-xs text-gray-400">
                If you don't see the email, check your spam folder or try again with a different email address.
              </p>
              <div className="mt-6 space-y-3">
                <Link to="/login">
                  <Button variant="primary" fullWidth>
                    Back to login
                  </Button>
                </Link>
                <Button 
                  variant="outline" 
                  fullWidth
                  onClick={() => {
                    setEmailSent(false);
                    setEmail('');
                  }}
                >
                  Try different email
                </Button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-6">
              <Input
                type="email"
                placeholder="Email address"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                leftIcon={<AtSign size={16} />}
                disabled={isLoading}
              />
              
              <Button
                type="submit"
                variant="primary"
                isLoading={isLoading}
                fullWidth
                disabled={!email.trim()}
              >
                {isLoading ? 'Sending...' : 'Send reset instructions'}
              </Button>
              
              <div className="text-center">
                <Link
                  to="/login"
                  className="text-sm font-medium text-primary-600 hover:text-primary-500 inline-flex items-center"
                >
                  <ArrowLeft size={16} className="mr-1" />
                  Back to login
                </Link>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};

export default ForgotPasswordPage;