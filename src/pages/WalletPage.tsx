import React from 'react';
import { ArrowDownLeft, ArrowUpRight, CreditCard, DollarSign } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { CurrencyDisplay } from '../components/ui/CurrencyDisplay';
import { useAuthStore } from '../stores/authStore';
import WithdrawalForm from '../components/wallet/WithdrawalForm';
import WithdrawalHistory from '../components/wallet/WithdrawalHistory';
import toast from 'react-hot-toast';

const WalletPage: React.FC = () => {
  const { user } = useAuthStore();

  if (!user) return null;

  const handleTopUp = () => {
    toast.success('Top-up feature coming soon!');
  };

  return (
    <div className="pt-16 md:pl-64">
      <div className="pb-4">
        <h1 className="text-2xl font-bold text-gray-900">Wallet</h1>
        <p className="text-gray-600 mt-1">Manage your earnings and withdrawals</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
        <Card className="md:col-span-2">
          <CardHeader>
            <CardTitle>Your Balance</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex flex-col md:flex-row md:items-center md:justify-between">
              <div>
                <div className="text-3xl font-bold text-gray-900">
                  <CurrencyDisplay 
                    amountInNGN={user.balance} 
                    size="lg"
                    showRefresh={true}
                  />
                </div>
                <p className="text-sm text-gray-500 mt-1">
                  Available for withdrawal
                </p>
                {user.pendingWithdrawal > 0 && (
                  <p className="text-sm text-warning-600 mt-1">
                    <CurrencyDisplay amountInNGN={user.pendingWithdrawal} size="sm" />
                    <span className="ml-1">pending withdrawal</span>
                  </p>
                )}
              </div>
              
              <div className="flex mt-4 md:mt-0 space-x-3">
                <Button
                  variant="primary"
                  leftIcon={<ArrowUpRight size={16} />}
                  onClick={handleTopUp}
                >
                  Top Up
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader>
            <CardTitle>Quick Stats</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center">
                  <div className="h-8 w-8 rounded-full bg-success-100 flex items-center justify-center">
                    <ArrowUpRight size={16} className="text-success-600" />
                  </div>
                  <div className="ml-3">
                    <p className="text-sm font-medium text-gray-900">Total Earned</p>
                    <p className="text-xs text-gray-500">From completed tasks</p>
                  </div>
                </div>
                <span className="text-sm font-semibold text-success-600">
                  <CurrencyDisplay amountInNGN={user.completedTasks * 1000} size="sm" />
                </span>
              </div>
              
              <div className="flex items-center justify-between">
                <div className="flex items-center">
                  <div className="h-8 w-8 rounded-full bg-primary-100 flex items-center justify-center">
                    <CreditCard size={16} className="text-primary-600" />
                  </div>
                  <div className="ml-3">
                    <p className="text-sm font-medium text-gray-900">Tasks Completed</p>
                    <p className="text-xs text-gray-500">This month</p>
                  </div>
                </div>
                <span className="text-sm font-semibold text-primary-600">
                  {user.completedTasks}
                </span>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <WithdrawalForm />
        <WithdrawalHistory />
      </div>
    </div>
  );
};

export default WalletPage;