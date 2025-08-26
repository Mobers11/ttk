import React, { useEffect, useState } from 'react';
import { useSearchParams, useNavigate } from 'react-router-dom';
import { CheckCircle2, ArrowRight, Copy, MessageCircle } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { CurrencyDisplay } from '../components/ui/CurrencyDisplay';
import { confirmTACPayment } from '../lib/payments/tacPayment';
import { useAuthStore } from '../stores/authStore';
import toast from 'react-hot-toast';

const TACPaymentSuccessPage: React.FC = () => {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const { user } = useAuthStore();
  const [tacCode, setTacCode] = useState<string>('');
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string>('');
  const [showTelegramModal, setShowTelegramModal] = useState(false);

  const reference = searchParams.get('reference');
  const TAC_FEE_NGN = 1400000; // ₦14,000 in kobo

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

  const handleTelegramConfirmation = () => {
    setShowTelegramModal(true);
  };

  const openTelegramGroup = () => {
    // Replace with your actual Telegram group link
    window.open('https://t.me/taskafrik_official', '_blank');
    setShowTelegramModal(false);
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
              <Button
                variant="primary"
                onClick={() => navigate('/dashboard')}
                leftIcon={<ArrowRight size={16} />}
              >
                Go to Dashboard
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    );
  }

  return (
    <>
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
              <CardTitle className="text-success-700 text-center">Account Activated</CardTitle>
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
                        amountInNGN={TAC_FEE_NGN / 100} 
                        size="sm"
                        className="text-sm font-medium text-gray-900"
                      />
                    </div>
                  </div>
                  <p className="text-sm text-gray-600 mt-2">
                    <strong>Payment Reference:</strong> {reference}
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
                </ul>
              </div>

              <div className="space-y-3">
                <Button
                  variant="warning"
                  fullWidth
                  onClick={handleTelegramConfirmation}
                  leftIcon={<MessageCircle size={16} />}
                >
                  Join Telegram Group to Confirm Payment
                </Button>
                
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
              </div>

              <div className="text-xs text-success-600 text-center space-y-1">
                <p>Keep your TAC code safe. You may need it for verification purposes.</p>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>

      {/* Telegram Confirmation Modal */}
      {showTelegramModal && (
        <div className="fixed inset-0 z-50 overflow-y-auto">
          <div className="fixed inset-0 bg-black bg-opacity-50 transition-opacity" onClick={() => setShowTelegramModal(false)} />
          
          <div className="flex min-h-full items-center justify-center p-4 text-center sm:p-0">
            <div className="relative transform overflow-hidden rounded-lg bg-white text-left shadow-xl transition-all sm:my-8 sm:w-full sm:max-w-lg">
              <div className="bg-white px-4 pb-4 pt-5 sm:p-6 sm:pb-4">
                <div className="sm:flex sm:items-start">
                  <div className="mx-auto flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-full bg-blue-100 sm:mx-0 sm:h-10 sm:w-10">
                    <MessageCircle className="h-6 w-6 text-blue-600" />
                  </div>
                  <div className="mt-3 text-center sm:ml-4 sm:mt-0 sm:text-left">
                    <h3 className="text-base font-semibold leading-6 text-gray-900">
                      Confirm Your TAC Payment
                    </h3>
                    <div className="mt-2">
                      <p className="text-sm text-gray-500">
                        Join the Telegram group to confirm your TAC payment and get activated! 
                        Share your TAC code <strong>{tacCode}</strong> with the admin for verification.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
              <div className="bg-gray-50 px-4 py-3 sm:flex sm:flex-row-reverse sm:px-6">
                <Button
                  variant="primary"
                  onClick={openTelegramGroup}
                  className="w-full sm:w-auto sm:ml-3"
                  leftIcon={<MessageCircle size={16} />}
                >
                  Join Telegram Group
                </Button>
                <Button
                  variant="outline"
                  onClick={() => setShowTelegramModal(false)}
                  className="mt-3 w-full sm:mt-0 sm:w-auto"
                >
                  Close
                </Button>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default TACPaymentSuccessPage;