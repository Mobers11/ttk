import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { AtSign, Lock, Eye, EyeOff, AlertCircle } from 'lucide-react';
import { Input } from '../ui/Input';
import { Button } from '../ui/Button';
import { useAuthStore } from '../../stores/authStore';
import { supabaseConfigured } from '../../lib/supabase';
import toast from 'react-hot-toast';

const LoginForm: React.FC = () => {
  const navigate = useNavigate();
  const { login, isLoading, error } = useAuthStore();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [errors, setErrors] = useState({ email: '', password: '' });
  const [isSubmitting, setIsSubmitting] = useState(false);

  // PRODUCTION CHECK - Real Supabase configuration required
  if (!supabaseConfigured) {
    return (
      <div className="space-y-4">
        <div className="bg-red-50 border border-red-200 rounded-md p-4">
          <div className="flex items-start space-x-3">
            <AlertCircle className="h-5 w-5 text-red-500 mt-0.5 flex-shrink-0" />
            <div>
              <h3 className="text-sm font-medium text-red-800">PRODUCTION ERROR: Supabase Configuration Missing</h3>
              <div className="mt-2 text-sm text-red-700">
                <p className="mb-2">The application is not properly configured for production:</p>
                <ol className="list-decimal list-inside space-y-1">
                  <li>Verify your Supabase project is active</li>
                  <li>Check environment variables are set correctly</li>
                  <li>Ensure .env file contains valid credentials</li>
                  <li>Restart the application after configuration changes</li>
                </ol>
                <div className="mt-2 p-2 bg-red-100 rounded text-xs font-mono">
                  <p>Expected in .env:</p>
                  <p>VITE_SUPABASE_URL=https://your-project.supabase.co</p>
                  <p>VITE_SUPABASE_ANON_KEY=your-anon-key</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  const validateForm = () => {
    let valid = true;
    const newErrors = { email: '', password: '' };

    if (!email.trim()) {
      newErrors.email = 'Email is required';
      valid = false;
    } else if (!/\S+@\S+\.\S+/.test(email)) {
      newErrors.email = 'Email is invalid';
      valid = false;
    }

    if (!password) {
      newErrors.password = 'Password is required';
      valid = false;
    }

    setErrors(newErrors);
    return valid;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    // CRITICAL: Prevent duplicate submissions
    if (isSubmitting || isLoading) {
      console.log('🔄 LOGIN FORM: Already processing, ignoring duplicate request');
      return;
    }
    
    if (!validateForm()) return;
    
    setIsSubmitting(true);
    
    try {
      console.log('🔐 LOGIN FORM: Starting login process for:', email);
      
      // CRITICAL: Clear any existing errors first
      setErrors({ email: '', password: '' });
      
      // Attempt login
      const success = await login(email, password);
      
      if (success) {
        console.log('✅ LOGIN FORM: Login successful! Navigation will be handled by auth store');
        toast.success('Login successful! Welcome back.');
        
        // CRITICAL: The auth store will handle navigation automatically
        // No need to manually navigate here as it's handled in the store
      } else {
        console.error('❌ LOGIN FORM: Login failed');
        
        // Handle specific error messages
        if (error) {
          if (error.includes('Invalid login credentials') || error.includes('invalid_credentials')) {
            toast.error('Invalid email or password. Please check your credentials and try again.');
          } else if (error.includes('Email not confirmed')) {
            toast.error('Please check your email and confirm your account before logging in.');
          } else if (error.includes('Too many requests')) {
            toast.error('Too many login attempts. Please wait a moment before trying again.');
          } else if (error.includes('Unable to connect')) {
            toast.error('Connection failed. Please check your internet connection and try again.');
          } else {
            toast.error(error);
          }
        } else {
          toast.error('Login failed. Please try again.');
        }
      }
    } catch (error) {
      console.error('❌ LOGIN FORM: Login exception:', error);
      const errorMessage = error instanceof Error ? error.message : 'An error occurred during login';
      
      if (errorMessage.includes('Failed to fetch') || errorMessage.includes('NetworkError')) {
        toast.error('Network error. Please check your connection and try again.');
      } else if (errorMessage.includes('Invalid login credentials')) {
        toast.error('Invalid email or password. Please check your credentials.');
      } else {
        toast.error('Login failed. Please try again.');
      }
    } finally {
      setIsSubmitting(false);
    }
  };

  const togglePassword = () => {
    setShowPassword(!showPassword);
  };

  const isFormDisabled = isLoading || isSubmitting;

  return (
    <div className="space-y-4">
      {/* PRODUCTION ERROR DISPLAY */}
      {error && (
        <div className="bg-red-50 border border-red-200 rounded-md p-3 flex items-start space-x-2">
          <AlertCircle className="h-5 w-5 text-red-500 mt-0.5 flex-shrink-0" />
          <div>
            <p className="text-sm text-red-600">
              {error.includes('Unable to connect') ? (
                <>
                  <strong>Connection Error:</strong> Unable to connect to the server. 
                  Please check your internet connection and try again. If the problem persists, 
                  the service may be temporarily unavailable.
                </>
              ) : error.includes('Invalid login credentials') ? (
                <>
                  <strong>Login Failed:</strong> Invalid email or password. 
                  Please check your credentials and try again.
                </>
              ) : (
                error
              )}
            </p>
          </div>
        </div>
      )}
      
      {/* PRODUCTION LOGIN FORM */}
      <form onSubmit={handleSubmit} className="space-y-4">
        <Input
          type="email"
          placeholder="Email address"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          error={errors.email}
          leftIcon={<AtSign size={16} />}
          disabled={isFormDisabled}
        />
        
        <div className="relative">
          <Input
            type={showPassword ? "text" : "password"}
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            error={errors.password}
            leftIcon={<Lock size={16} />}
            disabled={isFormDisabled}
          />
          <button
            type="button"
            onClick={togglePassword}
            disabled={isFormDisabled}
            className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 hover:text-gray-700 focus:outline-none disabled:opacity-50"
          >
            {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
          </button>
        </div>
        
        <div className="flex justify-end">
          <Link to="/forgot-password" className="text-sm text-primary-600 hover:text-primary-500">
            Forgot password?
          </Link>
        </div>
        
        <Button 
          type="submit" 
          variant="primary" 
          isLoading={isFormDisabled} 
          disabled={isFormDisabled}
          fullWidth
        >
          {isSubmitting ? 'Signing in...' : 'Sign in'}
        </Button>
        
        <div className="text-center mt-4">
          <p className="text-sm text-gray-600">
            Don't have an account?{' '}
            <Link to="/register" className="text-primary-600 hover:text-primary-500">
              Sign up
            </Link>
          </p>
        </div>
      </form>
    </div>
  );
};

export default LoginForm;