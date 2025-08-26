import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { AtSign, Lock, User, Phone, Globe, Wallet, Eye, EyeOff, Clock, Mail, CheckCircle2 } from 'lucide-react';
import { Input } from '../ui/Input';
import { Button } from '../ui/Button';
import { useAuthStore } from '../../stores/authStore';
import { useCurrency, SUPPORTED_CURRENCIES } from '../../contexts/CurrencyContext';
import { countries } from 'countries-list';
import AppDownloadModal from '../modals/AppDownloadModal';
import toast from 'react-hot-toast';

const RegisterForm: React.FC = () => {
  const navigate = useNavigate();
  const { register, isLoading, error } = useAuthStore();
  const { setSelectedCurrency } = useCurrency();
  
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    password: '',
    confirmPassword: '',
    country: '',
    currency: 'NGN' // Default to NGN
  });

  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [rateLimitCooldown, setRateLimitCooldown] = useState(0);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showEmailConfirmation, setShowEmailConfirmation] = useState(false);
  const [showAppDownloadModal, setShowAppDownloadModal] = useState(false);

  const [errors, setErrors] = useState({
    name: '',
    email: '',
    phone: '',
    password: '',
    confirmPassword: '',
    country: '',
    currency: ''
  });

  // Cooldown timer effect
  React.useEffect(() => {
    let timer: NodeJS.Timeout;
    if (rateLimitCooldown > 0) {
      timer = setInterval(() => {
        setRateLimitCooldown(prev => {
          if (prev <= 1) {
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
    }
    return () => {
      if (timer) clearInterval(timer);
    };
  }, [rateLimitCooldown]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    // Clear error when user starts typing
    if (errors[name as keyof typeof errors]) {
      setErrors(prev => ({ ...prev, [name]: '' }));
    }
  };

  const validateForm = () => {
    let valid = true;
    const newErrors = {
      name: '',
      email: '',
      phone: '',
      password: '',
      confirmPassword: '',
      country: '',
      currency: ''
    };

    if (!formData.name.trim()) {
      newErrors.name = 'Name is required';
      valid = false;
    }

    if (!formData.email.trim()) {
      newErrors.email = 'Email is required';
      valid = false;
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = 'Email is invalid';
      valid = false;
    }

    if (!formData.phone.trim()) {
      newErrors.phone = 'Phone number is required';
      valid = false;
    }

    if (!formData.password) {
      newErrors.password = 'Password is required';
      valid = false;
    } else if (formData.password.length < 6) {
      newErrors.password = 'Password must be at least 6 characters';
      valid = false;
    }

    if (formData.password !== formData.confirmPassword) {
      newErrors.confirmPassword = 'Passwords do not match';
      valid = false;
    }

    if (!formData.country) {
      newErrors.country = 'Please select your country';
      valid = false;
    }

    if (!formData.currency) {
      newErrors.currency = 'Please select your preferred currency';
      valid = false;
    }

    setErrors(newErrors);
    return valid;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (isSubmitting) {
      console.log('🔄 REGISTER FORM: Already submitting, ignoring duplicate request');
      return;
    }
    
    // Check if we're in cooldown period
    if (rateLimitCooldown > 0) {
      toast.error(`Please wait ${rateLimitCooldown} seconds before trying again`);
      return;
    }
    
    if (!validateForm()) return;
    
    setIsSubmitting(true);
    
    console.log('🚀 REGISTER FORM: Submitting registration with currency:', formData.currency);
    
    try {
      const success = await register(
        {
          name: formData.name,
          email: formData.email,
          phone: formData.phone,
          country: formData.country,
          preferredCurrency: formData.currency // CRITICAL: Pass the selected currency
        },
        formData.password
      );
      
      if (success) {
        // CRITICAL: Set currency in context immediately after successful registration
        console.log('✅ REGISTER FORM: Setting currency in context:', formData.currency);
        setSelectedCurrency(formData.currency);
        localStorage.setItem('preferredCurrency', formData.currency);
        localStorage.setItem('userCountry', formData.country);
        
        // Show email confirmation message instead of immediate redirect
        setShowEmailConfirmation(true);
        toast.success('Registration successful! Please check your email to confirm your account.');
        
        // Show app download modal after a short delay
        setTimeout(() => {
          setShowAppDownloadModal(true);
        }, 2000);
        
      } else if (error) {
        // Handle rate limit errors specifically
        if (error.includes('wait') && error.includes('seconds')) {
          const waitTimeMatch = error.match(/(\d+) seconds/);
          const waitTime = waitTimeMatch ? parseInt(waitTimeMatch[1]) : 60;
          setRateLimitCooldown(waitTime);
          toast.error(`Rate limit exceeded. Please wait ${waitTime} seconds before trying again.`);
        } else {
          toast.error(error);
        }
      }
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : 'An error occurred during registration';
      
      // Handle rate limit errors in catch block as well
      if (errorMessage.includes('wait') && errorMessage.includes('seconds')) {
        const waitTimeMatch = errorMessage.match(/(\d+) seconds/);
        const waitTime = waitTimeMatch ? parseInt(waitTimeMatch[1]) : 60;
        setRateLimitCooldown(waitTime);
        toast.error(`Rate limit exceeded. Please wait ${waitTime} seconds before trying again.`);
      } else {
        toast.error(errorMessage);
      }
    } finally {
      setIsSubmitting(false);
    }
  };

  const togglePasswordVisibility = (field: 'password' | 'confirmPassword') => {
    if (field === 'password') {
      setShowPassword(!showPassword);
    } else {
      setShowConfirmPassword(!showConfirmPassword);
    }
  };

  const passwordsMatch = formData.password && formData.confirmPassword && 
                        formData.password === formData.confirmPassword;

  const isFormDisabled = isLoading || isSubmitting || rateLimitCooldown > 0;

  // Show email confirmation screen
  if (showEmailConfirmation) {
    return (
      <>
        <div className="space-y-6">
          <div className="text-center">
            <div className="mx-auto h-16 w-16 bg-success-100 rounded-full flex items-center justify-center mb-4">
              <Mail className="h-8 w-8 text-success-600" />
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-2">Check Your Email</h3>
            <p className="text-gray-600 mb-4">
              We've sent a confirmation link to <strong>{formData.email}</strong>
            </p>
          </div>

          <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
            <div className="flex items-start">
              <CheckCircle2 className="h-5 w-5 text-blue-500 mt-0.5 mr-3" />
              <div className="text-blue-700">
                <h4 className="font-medium mb-1">Next Steps:</h4>
                <ol className="text-sm space-y-1 list-decimal list-inside">
                  <li>Check your email inbox (and spam folder)</li>
                  <li>Click the confirmation link in the email</li>
                  <li>You'll be redirected back to TaskAfrik</li>
                  <li>Start earning with your activated account!</li>
                </ol>
              </div>
            </div>
          </div>

          <div className="bg-warning-50 border border-warning-200 rounded-lg p-4">
            <div className="flex items-start">
              <Mail className="h-5 w-5 text-warning-500 mt-0.5 mr-3" />
              <div className="text-warning-700">
                <h4 className="font-medium mb-1">Didn't receive the email?</h4>
                <p className="text-sm">
                  Check your spam folder or wait a few minutes. The email should arrive shortly.
                </p>
              </div>
            </div>
          </div>

          <div className="space-y-3">
            <Button
              variant="primary"
              fullWidth
              onClick={() => window.open('https://gmail.com', '_blank')}
              leftIcon={<Mail size={16} />}
            >
              Open Gmail
            </Button>
            
            <Button
              variant="outline"
              fullWidth
              onClick={() => setShowEmailConfirmation(false)}
            >
              Back to Registration
            </Button>
          </div>

          <div className="text-center">
            <p className="text-sm text-gray-600">
              Already confirmed your email?{' '}
              <Link to="/login" className="text-primary-600 hover:text-primary-500 font-medium">
                Sign in here
              </Link>
            </p>
          </div>
        </div>

        {/* App Download Modal */}
        <AppDownloadModal
          isOpen={showAppDownloadModal}
          onClose={() => setShowAppDownloadModal(false)}
        />
      </>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <Input
        name="name"
        type="text"
        placeholder="Full name"
        value={formData.name}
        onChange={handleChange}
        error={errors.name}
        leftIcon={<User size={16} />}
        disabled={isFormDisabled}
      />
      
      <Input
        name="email"
        type="email"
        placeholder="Email address"
        value={formData.email}
        onChange={handleChange}
        error={errors.email}
        leftIcon={<AtSign size={16} />}
        disabled={isFormDisabled}
      />
      
      <Input
        name="phone"
        type="tel"
        placeholder="Phone number"
        value={formData.phone}
        onChange={handleChange}
        error={errors.phone}
        leftIcon={<Phone size={16} />}
        disabled={isFormDisabled}
      />

      <div className="space-y-1">
        <label className="block text-sm font-medium text-gray-700">
          Country
        </label>
        <div className="relative">
          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-gray-500">
            <Globe size={16} />
          </div>
          <select
            name="country"
            value={formData.country}
            onChange={handleChange}
            disabled={isFormDisabled}
            className={`input pl-10 ${errors.country ? 'border-error-500' : ''}`}
          >
            <option value="">Select your country</option>
            {Object.entries(countries).map(([code, country]) => (
              <option key={code} value={code}>
                {country.name}
              </option>
            ))}
          </select>
        </div>
        {errors.country && <p className="text-sm text-error-500">{errors.country}</p>}
      </div>

      <div className="space-y-1">
        <label className="block text-sm font-medium text-gray-700">
          Preferred Currency
        </label>
        <div className="relative">
          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-gray-500">
            <Wallet size={16} />
          </div>
          <select
            name="currency"
            value={formData.currency}
            onChange={handleChange}
            disabled={isFormDisabled}
            className={`input pl-10 ${errors.currency ? 'border-error-500' : ''}`}
          >
            {Object.entries(SUPPORTED_CURRENCIES).map(([code, currency]) => (
              <option key={code} value={code}>
                {code} ({currency.symbol}) - {currency.name}
              </option>
            ))}
          </select>
        </div>
        {errors.currency && <p className="text-sm text-error-500">{errors.currency}</p>}
        <p className="text-xs text-gray-500 mt-1">
          Selected: {SUPPORTED_CURRENCIES[formData.currency as keyof typeof SUPPORTED_CURRENCIES]?.name || 'None'}
        </p>
      </div>
      
      <div className="relative">
        <Input
          name="password"
          type={showPassword ? "text" : "password"}
          placeholder="Password"
          value={formData.password}
          onChange={handleChange}
          error={errors.password}
          leftIcon={<Lock size={16} />}
          disabled={isFormDisabled}
        />
        <button
          type="button"
          onClick={() => togglePasswordVisibility('password')}
          disabled={isFormDisabled}
          className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 hover:text-gray-700 focus:outline-none disabled:opacity-50"
        >
          {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
        </button>
      </div>
      
      <div>
        <div className="relative">
          <Input
            name="confirmPassword"
            type={showConfirmPassword ? "text" : "password"}
            placeholder="Confirm password"
            value={formData.confirmPassword}
            onChange={handleChange}
            error={errors.confirmPassword}
            leftIcon={<Lock size={16} />}
            disabled={isFormDisabled}
          />
          <button
            type="button"
            onClick={() => togglePasswordVisibility('confirmPassword')}
            disabled={isFormDisabled}
            className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 hover:text-gray-700 focus:outline-none disabled:opacity-50"
          >
            {showConfirmPassword ? <EyeOff size={16} /> : <Eye size={16} />}
          </button>
        </div>
        {formData.password && formData.confirmPassword && (
          <p className={`text-sm mt-1 ${passwordsMatch ? 'text-success-600' : 'text-error-500'}`}>
            {passwordsMatch ? '✓ Passwords match' : '✗ Passwords do not match'}
          </p>
        )}
      </div>

      {/* Rate limit warning */}
      {rateLimitCooldown > 0 && (
        <div className="bg-yellow-50 border border-yellow-200 rounded-md p-3">
          <div className="flex items-center">
            <Clock className="h-4 w-4 text-yellow-600 mr-2" />
            <p className="text-sm text-yellow-800">
              Rate limit active. Please wait <strong>{rateLimitCooldown}</strong> seconds before trying again.
            </p>
          </div>
        </div>
      )}
      
      <Button 
        type="submit" 
        variant="primary" 
        isLoading={isFormDisabled} 
        disabled={isFormDisabled}
        fullWidth
      >
        {rateLimitCooldown > 0 ? `Wait ${rateLimitCooldown}s` : isSubmitting ? 'Creating Account...' : 'Create Account'}
      </Button>

      <div className="text-center mt-4">
        <p className="text-sm text-gray-600">
          Already have an account?{' '}
          <Link to="/login" className="text-primary-600 hover:text-primary-500">
            Sign in
          </Link>
        </p>
      </div>
    </form>
  );
};

export default RegisterForm;