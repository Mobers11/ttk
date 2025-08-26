import React, { useState, useEffect } from 'react';
import { Bell, Globe, Lock, Moon, Wallet, Mail, Building, User, Phone, Eye, EyeOff } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { Input } from '../components/ui/Input';
import { useAuthStore } from '../stores/authStore';
import { useTheme } from '../contexts/ThemeContext';
import { useCurrency, SUPPORTED_CURRENCIES } from '../contexts/CurrencyContext';
import toast from 'react-hot-toast';

// Mock countries data since countries-list might not be available
const mockCountries = {
  NG: { name: 'Nigeria' },
  US: { name: 'United States' },
  GB: { name: 'United Kingdom' },
  CA: { name: 'Canada' },
  AU: { name: 'Australia' },
  DE: { name: 'Germany' },
  FR: { name: 'France' },
  IN: { name: 'India' },
  CN: { name: 'China' },
  JP: { name: 'Japan' },
  BR: { name: 'Brazil' },
  ZA: { name: 'South Africa' },
  KE: { name: 'Kenya' },
  GH: { name: 'Ghana' },
  UG: { name: 'Uganda' },
  TZ: { name: 'Tanzania' }
};

const SettingsPage: React.FC = () => {
  const { user, updatePassword, isLoading } = useAuthStore();
  const { isDarkMode, toggleDarkMode } = useTheme();
  const { selectedCurrency, setSelectedCurrency, formatAmountSync } = useCurrency();
  const [selectedCountry, setSelectedCountry] = useState('');
  const [notifications, setNotifications] = useState({
    inApp: true,
    email: true,
    sms: false,
  });

  // Password change state
  const [passwordForm, setPasswordForm] = useState({
    currentPassword: '',
    newPassword: '',
    confirmPassword: ''
  });
  const [showPasswords, setShowPasswords] = useState({
    current: false,
    new: false,
    confirm: false
  });
  const [passwordLoading, setPasswordLoading] = useState(false);

  useEffect(() => {
    // Load saved preferences from localStorage
    const savedPreferences = localStorage.getItem('userPreferences');
    if (savedPreferences) {
      const prefs = JSON.parse(savedPreferences);
      setSelectedCountry(prefs.country || '');
      setNotifications(prefs.notifications || {
        inApp: true,
        email: true,
        sms: false,
      });
    }
  }, []);

  const savePreferences = (updates: any) => {
    const preferences = {
      country: selectedCountry,
      notifications,
      ...updates,
    };
    localStorage.setItem('userPreferences', JSON.stringify(preferences));
    toast.success('Preferences saved successfully');
  };

  const handleCurrencyChange = (currency: string) => {
    setSelectedCurrency(currency);
    toast.success(`Currency changed to ${SUPPORTED_CURRENCIES[currency as keyof typeof SUPPORTED_CURRENCIES].name}`);
  };

  const handleCountryChange = (country: string) => {
    setSelectedCountry(country);
    savePreferences({ country });
  };

  const handleNotificationToggle = (type: keyof typeof notifications) => {
    const updatedNotifications = {
      ...notifications,
      [type]: !notifications[type],
    };
    setNotifications(updatedNotifications);
    savePreferences({ notifications: updatedNotifications });
  };

  const validatePassword = (password: string) => {
    if (password.length < 6) {
      return 'Password must be at least 6 characters long';
    }
    if (!/(?=.*[a-z])/.test(password)) {
      return 'Password must contain at least one lowercase letter';
    }
    if (!/(?=.*[A-Z])/.test(password)) {
      return 'Password must contain at least one uppercase letter';
    }
    if (!/(?=.*\d)/.test(password)) {
      return 'Password must contain at least one number';
    }
    return null;
  };

  const handlePasswordChange = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!passwordForm.currentPassword || !passwordForm.newPassword || !passwordForm.confirmPassword) {
      toast.error('Please fill in all password fields');
      return;
    }

    const passwordError = validatePassword(passwordForm.newPassword);
    if (passwordError) {
      toast.error(passwordError);
      return;
    }

    if (passwordForm.newPassword !== passwordForm.confirmPassword) {
      toast.error('New passwords do not match');
      return;
    }

    if (passwordForm.currentPassword === passwordForm.newPassword) {
      toast.error('New password must be different from current password');
      return;
    }

    setPasswordLoading(true);
    
    try {
      await updatePassword(passwordForm.currentPassword, passwordForm.newPassword);
      toast.success('Password updated successfully!');
      setPasswordForm({
        currentPassword: '',
        newPassword: '',
        confirmPassword: ''
      });
    } catch (error) {
      // Error is already handled in the store and thrown
      console.error('Password update failed:', error);
    } finally {
      setPasswordLoading(false);
    }
  };

  const togglePasswordVisibility = (field: keyof typeof showPasswords) => {
    setShowPasswords(prev => ({
      ...prev,
      [field]: !prev[field]
    }));
  };

  if (!user) return null;

  const passwordsMatch = passwordForm.newPassword && passwordForm.confirmPassword && 
                        passwordForm.newPassword === passwordForm.confirmPassword;
  const newPasswordValid = passwordForm.newPassword && !validatePassword(passwordForm.newPassword);

  return (
    <div className="pt-16 md:pl-64">
      <div className="pb-4">
        <h1 className="text-2xl font-bold text-gray-900 dark:text-gray-100">Settings</h1>
        <p className="text-gray-600 dark:text-gray-400 mt-1">Manage your account preferences</p>
      </div>

      <div className="space-y-6">
        <Card>
          <CardHeader>
            <CardTitle>Currency & Region</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                Preferred Currency
              </label>
              <select
                value={selectedCurrency}
                onChange={(e) => handleCurrencyChange(e.target.value)}
                className="input"
              >
                {Object.entries(SUPPORTED_CURRENCIES).map(([code, currency]) => (
                  <option key={code} value={code}>
                    {code} ({currency.symbol}) - {currency.name}
                  </option>
                ))}
              </select>
              <p className="mt-2 text-sm text-gray-500 dark:text-gray-400">
                Your balance: {formatAmountSync(user.balance)}
              </p>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                Country
              </label>
              <select
                value={selectedCountry}
                onChange={(e) => handleCountryChange(e.target.value)}
                className="input"
              >
                <option value="">Select a country</option>
                {Object.entries(mockCountries).map(([code, country]) => (
                  <option key={code} value={code}>
                    {country.name}
                  </option>
                ))}
              </select>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Security</CardTitle>
          </CardHeader>
          <CardContent>
            <form onSubmit={handlePasswordChange} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Current Password
                </label>
                <div className="relative">
                  <Input
                    type={showPasswords.current ? "text" : "password"}
                    placeholder="Enter current password"
                    value={passwordForm.currentPassword}
                    onChange={(e) => setPasswordForm(prev => ({ ...prev, currentPassword: e.target.value }))}
                    leftIcon={<Lock size={16} />}
                    disabled={passwordLoading}
                  />
                  <button
                    type="button"
                    onClick={() => togglePasswordVisibility('current')}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 hover:text-gray-700 focus:outline-none"
                  >
                    {showPasswords.current ? <EyeOff size={16} /> : <Eye size={16} />}
                  </button>
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  New Password
                </label>
                <div className="relative">
                  <Input
                    type={showPasswords.new ? "text" : "password"}
                    placeholder="Enter new password"
                    value={passwordForm.newPassword}
                    onChange={(e) => setPasswordForm(prev => ({ ...prev, newPassword: e.target.value }))}
                    leftIcon={<Lock size={16} />}
                    disabled={passwordLoading}
                  />
                  <button
                    type="button"
                    onClick={() => togglePasswordVisibility('new')}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 hover:text-gray-700 focus:outline-none"
                  >
                    {showPasswords.new ? <EyeOff size={16} /> : <Eye size={16} />}
                  </button>
                </div>
                {passwordForm.newPassword && (
                  <div className="mt-2 space-y-1">
                    <div className={`text-xs ${passwordForm.newPassword.length >= 6 ? 'text-success-600' : 'text-gray-500'}`}>
                      {passwordForm.newPassword.length >= 6 ? '✓' : '○'} At least 6 characters
                    </div>
                    <div className={`text-xs ${/(?=.*[a-z])/.test(passwordForm.newPassword) ? 'text-success-600' : 'text-gray-500'}`}>
                      {/(?=.*[a-z])/.test(passwordForm.newPassword) ? '✓' : '○'} One lowercase letter
                    </div>
                    <div className={`text-xs ${/(?=.*[A-Z])/.test(passwordForm.newPassword) ? 'text-success-600' : 'text-gray-500'}`}>
                      {/(?=.*[A-Z])/.test(passwordForm.newPassword) ? '✓' : '○'} One uppercase letter
                    </div>
                    <div className={`text-xs ${/(?=.*\d)/.test(passwordForm.newPassword) ? 'text-success-600' : 'text-gray-500'}`}>
                      {/(?=.*\d)/.test(passwordForm.newPassword) ? '✓' : '○'} One number
                    </div>
                  </div>
                )}
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Confirm New Password
                </label>
                <div className="relative">
                  <Input
                    type={showPasswords.confirm ? "text" : "password"}
                    placeholder="Confirm new password"
                    value={passwordForm.confirmPassword}
                    onChange={(e) => setPasswordForm(prev => ({ ...prev, confirmPassword: e.target.value }))}
                    leftIcon={<Lock size={16} />}
                    disabled={passwordLoading}
                  />
                  <button
                    type="button"
                    onClick={() => togglePasswordVisibility('confirm')}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 hover:text-gray-700 focus:outline-none"
                  >
                    {showPasswords.confirm ? <EyeOff size={16} /> : <Eye size={16} />}
                  </button>
                </div>
                {passwordForm.confirmPassword && (
                  <p className={`text-sm mt-1 ${passwordsMatch ? 'text-success-600' : 'text-error-500'}`}>
                    {passwordsMatch ? '✓ Passwords match' : '✗ Passwords do not match'}
                  </p>
                )}
              </div>

              <Button 
                type="submit"
                variant="primary" 
                isLoading={passwordLoading}
                disabled={!passwordForm.currentPassword || !newPasswordValid || !passwordsMatch}
              >
                {passwordLoading ? 'Updating...' : 'Update Password'}
              </Button>
            </form>

            <div className="pt-4 border-t mt-6">
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Two-Factor Authentication
              </label>
              <Button variant="outline">Enable 2FA</Button>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Notifications</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center">
                  <Bell size={20} className="text-gray-400 mr-2" />
                  <span>In-app Notifications</span>
                </div>
                <label className="relative inline-flex items-center cursor-pointer">
                  <input
                    type="checkbox"
                    checked={notifications.inApp}
                    onChange={() => handleNotificationToggle('inApp')}
                    className="sr-only peer"
                  />
                  <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-primary-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary-600"></div>
                </label>
              </div>

              <div className="flex items-center justify-between">
                <div className="flex items-center">
                  <Mail size={20} className="text-gray-400 mr-2" />
                  <span>Email Notifications</span>
                </div>
                <label className="relative inline-flex items-center cursor-pointer">
                  <input
                    type="checkbox"
                    checked={notifications.email}
                    onChange={() => handleNotificationToggle('email')}
                    className="sr-only peer"
                  />
                  <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-primary-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary-600"></div>
                </label>
              </div>

              <div className="flex items-center justify-between">
                <div className="flex items-center">
                  <Phone size={20} className="text-gray-400 mr-2" />
                  <span>SMS Notifications</span>
                </div>
                <label className="relative inline-flex items-center cursor-pointer">
                  <input
                    type="checkbox"
                    checked={notifications.sms}
                    onChange={() => handleNotificationToggle('sms')}
                    className="sr-only peer"
                  />
                  <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-primary-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary-600"></div>
                </label>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Appearance</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-center justify-between">
              <div className="flex items-center">
                <Moon size={20} className="text-gray-400 dark:text-gray-500 mr-2" />
                <span>Dark Mode</span>
              </div>
              <label className="relative inline-flex items-center cursor-pointer">
                <input
                  type="checkbox"
                  checked={isDarkMode}
                  onChange={toggleDarkMode}
                  className="sr-only peer"
                />
                <div className="w-11 h-6 bg-gray-200 dark:bg-gray-700 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-primary-300 dark:peer-focus:ring-primary-800 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary-600"></div>
              </label>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Withdrawal Settings</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Default Withdrawal Method
              </label>
              <select className="input">
                <option value="bank">Bank Transfer</option>
                <option value="paypal">PayPal</option>
                <option value="crypto">Cryptocurrency</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Bank Account Details
              </label>
              <Input
                placeholder="Account Number"
                leftIcon={<Wallet size={16} />}
              />
              <Input
                placeholder="Bank Name"
                className="mt-2"
                leftIcon={<Building size={16} />}
              />
              <Input
                placeholder="Account Name"
                className="mt-2"
                leftIcon={<User size={16} />}
              />
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default SettingsPage;