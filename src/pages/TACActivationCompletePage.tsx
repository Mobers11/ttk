import React, { useEffect, useState } from 'react';
import { useSearchParams, useNavigate } from 'react-router-dom';
import { CheckCircle2, ArrowRight, Copy, MessageCircle, Shield } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { CurrencyDisplay } from '../components/ui/CurrencyDisplay';
import { confirmTACPayment } from '../lib/payments/tacPayment';
import { useAuthStore } from '../stores/authStore';
import toast from 'react-hot-toast';

const TACActivationCompletePage: React.FC = () => {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const { user } = useAuthStore();
  const [tacCode, setTacCode] = useState<string>('');
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string>('');

  const reference = searchParams.get('reference');
  const TAC_FEE_NGN = 14000; // ₦14,000

  useEffect(() => {
    if (reference && user) {
      confirmPayment();
    } else if (!reference) {
      setError('Invalid payment reference');
      setIsLoading(false);
    }
  }, [reference, user]);

  const confirmPayment = async () => {
    if (!reference || !user) return;

    try {
      const result = await confirmTACPayment(reference, user.id);
      
      if (result.success && result.code) {
        setTacCode(result.code);
        toast.success('🎉 Account activated successfully!');
      } else {
        setError(result.error || 'Failed to confirm payment');
      }
    } catch (error) {
      console.error('Error confirming payment:', error);
      setError('Failed to confirm payment');
    } finally {
      setIsLoading(false);
    }
  };

  const copyTACCode = () => {
    navigator.clipboard.writeText(tacCode);
    toast.success('TAC code copied to clipboard!');
  };

  const handleTelegramSupport = () => {
    window.open('https://t.me/Taskafrikcustomerservice', '_blank');
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gray-50 flex flex-col justify-center py-12 px-4 sm:px-6 lg:px-8">
        <div className="sm:mx-auto sm:w-full sm:max-w-md">
          <Card>
            <CardContent className="p-6 text-center">
              <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary-500 mx-auto"></div>
              <p className="text-gray-500 mt-2">Confirming your payment...</p>
            </CardContent>
          </Card>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-gray-50 flex flex-col justify-center py-12 px-4 sm:px-6 lg:px-8">
        <div className="sm:mx-auto sm:w-full sm:max-w-md">
          <Card className="border-error-200 bg-error-50">
            <CardHeader>
              <CardTitle className="text-error-700 text-center">Payment Error</CardTitle>
            </CardHeader>
            <CardContent className="text-center">
              <p className="text-error-600 mb-4">{error}</p>
              <div className="space-y-3">
                <Button
                  variant="primary"
                  onClick={handleTelegramSupport}
                  leftIcon={<MessageCircle size={16} />}
                >
                  Contact Support
                </Button>
                <Button
                  variant="outline"
                  onClick={() => navigate('/dashboard')}
                  leftIcon={<ArrowRight size={16} />}
                >
                  Go to Dashboard
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col justify-center py-12 px-4 sm:px-6 lg:px-8">
      <div className="sm:mx-auto sm:w-full sm:max-w-md">
        <div className="text-center mb-8">
          <div className="mx-auto h-16 w-16 bg-success-100 rounded-full flex items-center justify-center">
            <CheckCircle2 className="h-8 w-8 text-success-600" />
          </div>
          <h1 className="mt-4 text-2xl font-bold text-gray-900">Payment Successful!</h1>
          <p className="mt-2 text-gray-600">Your TaskAfrik account has been activated</p>
        </div>

        <Card className="border-success-200 bg-success-50">
          <CardHeader>
            <CardTitle className="text-success-700 text-center flex items-center justify-center">
              <Shield className="h-5 w-5 mr-2" />
              Account Activated
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="text-center">
              <p className="text-success-700 mb-4">
                🎉 Congratulations! You have successfully activated your TaskAfrik account.
              </p>
              
              <div className="bg-white p-4 rounded-lg border border-success-200">
                <p className="text-sm text-gray-600 mb-2">Your TAC (TaskAfrik Activation Code):</p>
                <div className="flex items-center justify-between">
                  <p className="font-mono text-lg font-bold text-success-700">{tacCode}</p>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={copyTACCode}
                    leftIcon={<Copy size={14} />}
                  >
                    Copy
                  </Button>
                </div>
              </div>

              <div className="mt-4 p-3 bg-white rounded-lg border border-success-200">
                <div className="flex justify-between items-center">
                  <span className="text-sm text-gray-600">
                    <strong>Amount Paid:</strong>
                  </span>
                  <div className="text-right">
                    <CurrencyDisplay 
                      amountInNGN={TAC_FEE_NGN} 
                      size="sm"
                      className="text-sm font-medium text-gray-900"
                    />
                  </div>
                </div>
                <p className="text-sm text-gray-600 mt-2">
                  <strong>Payment Reference:</strong> {reference}
                </p>
                <p className="text-sm text-gray-600 mt-1">
                  <strong>Payment Method:</strong> SquadPay
                </p>
              </div>
            </div>

            <div className="space-y-2 text-sm text-success-600">
              <h4 className="font-medium text-success-700">What's Next:</h4>
              <ul className="space-y-1">
                <li className="flex items-center">
                  <CheckCircle2 size={14} className="text-success-500 mr-2" />
                  Access all available tasks
                </li>
                <li className="flex items-center">
                  <CheckCircle2 size={14} className="text-success-500 mr-2" />
                  Start earning immediately
                </li>
                <li className="flex items-center">
                  <CheckCircle2 size={14} className="text-success-500 mr-2" />
                  Withdraw your earnings anytime
                </li>
                <li className="flex items-center">
                  <CheckCircle2 size={14} className="text-success-500 mr-2" />
                  Access priority customer support
                </li>
              </ul>
            </div>

            <div className="space-y-3">
              <Button
                variant="primary"
                fullWidth
                onClick={() => navigate('/tasks')}
                rightIcon={<ArrowRight size={16} />}
              >
                Start Earning - View Tasks
              </Button>
              
              <Button
                variant="outline"
                fullWidth
                onClick={() => navigate('/dashboard')}
              >
                Go to Dashboard
              </Button>

              <Button
                variant="secondary"
                fullWidth
                onClick={handleTelegramSupport}
                leftIcon={<MessageCircle size={16} />}
              >
                Join Telegram Support
              </Button>
            </div>

            <div className="text-xs text-success-600 text-center space-y-1">
              <p>Keep your TAC code safe. You may need it for verification purposes.</p>
              <p>Payment processed securely via SquadPay</p>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default TACActivationCompletePage;