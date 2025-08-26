import React, { useEffect } from 'react';
import { ArrowDownRight, ArrowUpRight, Wallet, RefreshCw } from 'lucide-react';
import { Card, CardContent, CardHeader } from '../ui/Card';
import { CurrencyDisplay } from '../ui/CurrencyDisplay';
import { useAuthStore } from '../../stores/authStore';
import { useCurrency } from '../../contexts/CurrencyContext';

const BalanceCard: React.FC = () => {
  const { user } = useAuthStore();
  const { setSelectedCurrency, selectedCurrency, formatAmountSync } = useCurrency();
  
  // PRODUCTION: Sync currency context with user's preferred currency on component mount
  useEffect(() => {
    if (user?.preferredCurrency && user.preferredCurrency !== selectedCurrency) {
      console.log('🔄 PRODUCTION: Syncing user currency:', user.preferredCurrency);
      setSelectedCurrency(user.preferredCurrency);
    }
  }, [user?.preferredCurrency, selectedCurrency, setSelectedCurrency]);
  
  if (!user) return null;

  return (
    <Card>
      <CardHeader className="pb-2">
        <div className="flex justify-between items-center">
          <h3 className="text-sm font-medium text-gray-500">Your Balance</h3>
          <Wallet className="h-5 w-5 text-primary-500" />
        </div>
      </CardHeader>
      <CardContent>
        <div className="mt-1">
          <div className="flex items-baseline">
            <CurrencyDisplay 
              amountInNGN={user.balance} 
              size="lg"
              showRefresh={true}
              className="text-2xl md:text-3xl font-bold text-gray-900"
            />
          </div>
          
          <div className="mt-4 flex justify-between">
            <div className="flex items-center text-sm">
              <ArrowUpRight className="h-4 w-4 text-success-500 mr-1" />
              <span className="text-success-600 font-medium">
                <CurrencyDisplay 
                  amountInNGN={user.completedTasks * 1000} 
                  size="sm"
                />
                <span className="ml-1">earned</span>
              </span>
            </div>
            
            {user.pendingWithdrawal > 0 && (
              <div className="flex items-center text-sm">
                <ArrowDownRight className="h-4 w-4 text-warning-500 mr-1" />
                <span className="text-warning-600 font-medium">
                  <CurrencyDisplay 
                    amountInNGN={user.pendingWithdrawal} 
                    size="sm"
                  />
                  <span className="ml-1">pending</span>
                </span>
              </div>
            )}
          </div>
          
          <div className="mt-3 text-xs text-gray-500">
            Currency: {selectedCurrency} • Live rates updated hourly
          </div>
        </div>
      </CardContent>
    </Card>
  );
};

export default BalanceCard;