import React, { useState } from 'react';
import { Gift, DollarSign, Bell, Shield } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '../../components/ui/Card';
import { Button } from '../../components/ui/Button';
import { Input } from '../../components/ui/Input';
import { useCurrency } from '../../contexts/CurrencyContext';
import toast from 'react-hot-toast';

const SystemSettings: React.FC = () => {
  const { formatAmountSync } = useCurrency();
  const [signupBonus, setSignupBonus] = useState(200000);
  const [onboardingReward, setOnboardingReward] = useState(10000);
  const [settings, setSettings] = useState({
    enableSignupBonus: true,
    enableOnboardingReward: true,
    enableEmailVerification: true,
    enablePhoneVerification: false,
    minimumWithdrawal: 5000,
    maximumWithdrawal: 100000,
  });

  const handleSaveSettings = () => {
    toast.success('Settings saved successfully');
  };

  return (
    <div className="pt-16 md:pl-64">
      <div className="pb-4">
        <h1 className="text-2xl font-bold text-gray-900">System Settings</h1>
        <p className="text-gray-600 mt-1">Configure platform-wide settings</p>
      </div>

      <div className="space-y-6">
        <Card>
          <CardHeader>
            <div className="flex items-center">
              <Gift className="h-5 w-5 text-primary-500 mr-2" />
              <CardTitle>Reward Settings</CardTitle>
            </div>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div>
                <label className="flex items-center mb-2">
                  <input
                    type="checkbox"
                    checked={settings.enableSignupBonus}
                    onChange={(e) => setSettings(prev => ({
                      ...prev,
                      enableSignupBonus: e.target.checked
                    }))}
                    className="rounded border-gray-300 text-primary-600 shadow-sm focus:border-primary-300 focus:ring focus:ring-primary-200 focus:ring-opacity-50"
                  />
                  <span className="ml-2 text-sm font-medium text-gray-700">Enable Signup Bonus</span>
                </label>
                <div className="flex items-center space-x-2">
                  <Input
                    type="number"
                    value={signupBonus}
                    onChange={(e) => setSignupBonus(parseInt(e.target.value))}
                    disabled={!settings.enableSignupBonus}
                    leftIcon={<DollarSign size={16} />}
                  />
                  <span className="text-sm text-gray-500">
                    ≈ {formatAmountSync(signupBonus)}
                  </span>
                </div>
              </div>

              <div>
                <label className="flex items-center mb-2">
                  <input
                    type="checkbox"
                    checked={settings.enableOnboardingReward}
                    onChange={(e) => setSettings(prev => ({
                      ...prev,
                      enableOnboardingReward: e.target.checked
                    }))}
                    className="rounded border-gray-300 text-primary-600 shadow-sm focus:border-primary-300 focus:ring focus:ring-primary-200 focus:ring-opacity-50"
                  />
                  <span className="ml-2 text-sm font-medium text-gray-700">Enable Onboarding Reward</span>
                </label>
                <div className="flex items-center space-x-2">
                  <Input
                    type="number"
                    value={onboardingReward}
                    onChange={(e) => setOnboardingReward(parseInt(e.target.value))}
                    disabled={!settings.enableOnboardingReward}
                    leftIcon={<DollarSign size={16} />}
                  />
                  <span className="text-sm text-gray-500">
                    ≈ {formatAmountSync(onboardingReward)}
                  </span>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <div className="flex items-center">
              <Shield className="h-5 w-5 text-primary-500 mr-2" />
              <CardTitle>Security Settings</CardTitle>
            </div>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div>
                <label className="flex items-center">
                  <input
                    type="checkbox"
                    checked={settings.enableEmailVerification}
                    onChange={(e) => setSettings(prev => ({
                      ...prev,
                      enableEmailVerification: e.target.checked
                    }))}
                    className="rounded border-gray-300 text-primary-600 shadow-sm focus:border-primary-300 focus:ring focus:ring-primary-200 focus:ring-opacity-50"
                  />
                  <span className="ml-2 text-sm font-medium text-gray-700">
                    Require Email Verification
                  </span>
                </label>
              </div>

              <div>
                <label className="flex items-center">
                  <input
                    type="checkbox"
                    checked={settings.enablePhoneVerification}
                    onChange={(e) => setSettings(prev => ({
                      ...prev,
                      enablePhoneVerification: e.target.checked
                    }))}
                    className="rounded border-gray-300 text-primary-600 shadow-sm focus:border-primary-300 focus:ring focus:ring-primary-200 focus:ring-opacity-50"
                  />
                  <span className="ml-2 text-sm font-medium text-gray-700">
                    Require Phone Verification
                  </span>
                </label>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <div className="flex items-center">
              <DollarSign className="h-5 w-5 text-primary-500 mr-2" />
              <CardTitle>Withdrawal Settings</CardTitle>
            </div>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Minimum Withdrawal Amount
                </label>
                <div className="flex items-center space-x-2">
                  <Input
                    type="number"
                    value={settings.minimumWithdrawal}
                    onChange={(e) => setSettings(prev => ({
                      ...prev,
                      minimumWithdrawal: parseInt(e.target.value)
                    }))}
                    leftIcon={<DollarSign size={16} />}
                  />
                  <span className="text-sm text-gray-500">
                    ≈ {formatAmountSync(settings.minimumWithdrawal)}
                  </span>
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Maximum Withdrawal Amount
                </label>
                <div className="flex items-center space-x-2">
                  <Input
                    type="number"
                    value={settings.maximumWithdrawal}
                    onChange={(e) => setSettings(prev => ({
                      ...prev,
                      maximumWithdrawal: parseInt(e.target.value)
                    }))}
                    leftIcon={<DollarSign size={16} />}
                  />
                  <span className="text-sm text-gray-500">
                    ≈ {formatAmountSync(settings.maximumWithdrawal)}
                  </span>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        <div className="flex justify-end">
          <Button
            variant="primary"
            onClick={handleSaveSettings}
          >
            Save Settings
          </Button>
        </div>
      </div>
    </div>
  );
};

export default SystemSettings;