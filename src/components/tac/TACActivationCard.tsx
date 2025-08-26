import React, { useState, useEffect } from 'react';
import { Shield, CheckCircle2, AlertCircle } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/Card';
import { Button } from '../ui/Button';
import { CurrencyDisplay } from '../ui/CurrencyDisplay';
import { useAuthStore } from '../../stores/authStore';
import { useCurrency } from '../../contexts/CurrencyContext';
import { checkUserTAC } from '../../lib/payments/tacPayment';
import toast from 'react-hot-toast';

const TACActivationCard: React.FC = () => {
  const { user } = useAuthStore();
  const { formatAmountSync } = useCurrency();
  const [hasValidTAC, setHasValidTAC] = useState(false);
  const [tacCode, setTacCode] = useState<string>('');
  const [isLoading, setIsLoading] = useState(true);

  // TAC activation fee in NGN (₦14,000)
  const TAC_FEE_NGN = 1400000; // 14,000 in kobo for Paystack

  useEffect(() => {
    if (user) {
      checkTACStatus();
    }
  }, [user]);

  const checkTACStatus = async () => {
    if (!user) return;
    
    setIsLoading(true);
    try {
      const { hasValidTAC, tacCode } = await checkUserTAC(user.id);
      setHasValidTAC(hasValidTAC);
      setTacCode(tacCode || '');
    } catch (error) {
      console.error('Error checking TAC status:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleTACPayment = () => {
    toast.info('Payment system temporarily unavailable. Please contact support for TAC activation.');
  };

  if (isLoading) {
    return (
      <Card>
        <CardContent className="p-6 text-center">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary-500 mx-auto"></div>
          <p className="text-gray-500 mt-2">Checking activation status...</p>
        </CardContent>
      </Card>
    );
  }

  if (hasValidTAC) {
    return (
      <Card className="border-success-200 bg-success-50">
        <CardHeader>
          <CardTitle className="flex items-center text-success-700">
            <CheckCircle2 className="h-5 w-5 mr-2" />
            Account Activated
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            <p className="text-success-700">
              🎉 Your TaskAfrik account is fully activated! You can now access all task features.
            </p>
            <div className="bg-white p-3 rounded-lg border border-success-200">
              <p className="text-sm text-gray-600 mb-1">Your TAC Code:</p>
              <p className="font-mono text-lg font-bold text-success-700">{tacCode}</p>
            </div>
            <p className="text-xs text-success-600">
              Keep your TAC code safe. You may need it for verification purposes.
            </p>
          </div>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card className="border-warning-200 bg-warning-50">
      <CardHeader>
        <CardTitle className="flex items-center text-warning-700">
          <Shield className="h-5 w-5 mr-2" />
          Account Activation Required
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          <div className="flex items-start">
            <AlertCircle className="h-5 w-5 text-warning-500 mt-0.5 mr-2" />
            <div className="text-warning-700">
              <p className="font-medium">Activation Required</p>
              <p className="text-sm mt-1">
                To access task features and start earning, you need to activate your account with a TAC (TaskAfrik Activation Code).
              </p>
            </div>
          </div>

          <div className="bg-white p-4 rounded-lg border border-warning-200">
            <h4 className="font-medium text-gray-900 mb-2">Activation Fee</h4>
            <div className="flex items-center justify-between">
              <div>
                <CurrencyDisplay 
                  amountInNGN={TAC_FEE_NGN / 100} // Convert from kobo to naira
                  size="lg"
                  className="text-2xl font-bold text-primary-600"
                />
              </div>
              <span className="text-sm text-gray-500">One-time payment</span>
            </div>
          </div>

          <div className="space-y-2 text-sm text-gray-600">
            <h4 className="font-medium text-gray-900">What you get:</h4>
            <ul className="space-y-1">
              <li className="flex items-center">
                <CheckCircle2 size={14} className="text-success-500 mr-2" />
                Access to all available tasks
              </li>
              <li className="flex items-center">
                <CheckCircle2 size={14} className="text-success-500 mr-2" />
                Unlimited earning potential
              </li>
              <li className="flex items-center">
                <CheckCircle2 size={14} className="text-success-500 mr-2" />
                Instant withdrawal capabilities
              </li>
              <li className="flex items-center">
                <CheckCircle2 size={14} className="text-success-500 mr-2" />
                Priority customer support
              </li>
            </ul>
          </div>

          <Button
            variant="primary"
            fullWidth
            onClick={handleTACPayment}
            disabled={true}
            leftIcon={<Shield size={16} />}
          >
            Payment System Unavailable
          </Button>

          <div className="text-xs text-gray-500 space-y-1">
            <p className="flex items-center">
              <Shield size={12} className="mr-1" />
              Payment system temporarily unavailable
            </p>
            <p>
              Contact support for manual TAC activation.
            </p>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};

export default TACActivationCard;