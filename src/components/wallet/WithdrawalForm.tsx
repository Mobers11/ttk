import React, { useState, useEffect } from 'react';
import { ArrowDownLeft, Building, CreditCard, User, AlertCircle } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/Card';
import { Button } from '../ui/Button';
import { Input } from '../ui/Input';
import { CurrencyDisplay } from '../ui/CurrencyDisplay';
import { useAuthStore } from '../../stores/authStore';
import { useCurrency } from '../../contexts/CurrencyContext';
import toast from 'react-hot-toast';

const WithdrawalForm: React.FC = () => {
  const { user } = useAuthStore();
  const { formatAmountSync } = useCurrency();
  
  const [selectedBank, setSelectedBank] = useState('');
  const [accountNumber, setAccountNumber] = useState('');
  const [accountName, setAccountName] = useState('');
  const [amount, setAmount] = useState('');
  const [formErrors, setFormErrors] = useState<{[key: string]: string}>({});
  const [banks] = useState<any[]>([]);

  // Minimum withdrawal amount in NGN
  const MIN_WITHDRAWAL_NGN = 1000;

  const validateAccountNumber = (accountNumber: string): boolean => {
    return /^\d{10}$/.test(accountNumber);
  };

  const validateForm = (): boolean => {
    const errors: {[key: string]: string} = {};

    if (!selectedBank) {
      errors.bank = 'Please select a bank';
    }

    if (!accountNumber) {
      errors.accountNumber = 'Account number is required';
    } else if (accountNumber.length !== 10 || !validateAccountNumber(accountNumber)) {
      errors.accountNumber = 'Account number must be 10 digits';
    }

    if (!accountName) {
      errors.accountName = 'Account name must be resolved';
    }

    if (!amount) {
      errors.amount = 'Amount is required';
    } else {
      const withdrawalAmount = parseFloat(amount);
      if (isNaN(withdrawalAmount) || withdrawalAmount <= 0) {
        errors.amount = 'Please enter a valid amount';
      } else if (withdrawalAmount < MIN_WITHDRAWAL_NGN) {
        errors.amount = `Minimum withdrawal amount is ${formatAmountSync(MIN_WITHDRAWAL_NGN)}`;
      } else if (user && withdrawalAmount > user.balance) {
        errors.amount = 'Insufficient balance';
      }
    }

    setFormErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleWithdrawal = async () => {
    toast.error('Withdrawal service temporarily unavailable. Please contact support.');
  };

  if (!user) {
    return (
      <Card>
        <CardContent className="p-6 text-center">
          <p className="text-gray-500">Please log in to make a withdrawal</p>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center">
          <ArrowDownLeft className="h-5 w-5 mr-2" />
          Withdraw Funds
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        {/* Balance Info */}
        <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
          <div className="flex items-start">
            <AlertCircle className="h-5 w-5 text-yellow-500 mt-0.5 mr-2" />
            <div className="text-sm text-yellow-700">
              <p className="font-medium">
                Available Balance: <CurrencyDisplay amountInNGN={user.balance} size="sm" />
              </p>
              <p className="mt-1">
                Withdrawal service temporarily unavailable
              </p>
            </div>
          </div>
        </div>

        {/* Bank Selection */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Select Bank *
          </label>
          <div className="relative">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <Building size={16} className="text-gray-500" />
            </div>
            <select
              value={selectedBank}
              onChange={(e) => setSelectedBank(e.target.value)}
              className="input pl-10 opacity-50"
              disabled={true}
            >
              <option value="">
                Service unavailable
              </option>
            </select>
          </div>
        </div>

        {/* Account Number */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Account Number *
          </label>
          <Input
            type="text"
            placeholder="Enter 10-digit account number"
            value={accountNumber}
            onChange={(e) => setAccountNumber(e.target.value.replace(/\D/g, '').slice(0, 10))}
            leftIcon={<CreditCard size={16} />}
            maxLength={10}
            disabled={true}
          />
        </div>

        {/* Account Name */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Account Name *
          </label>
          <Input
            type="text"
            value={accountName}
            placeholder="Account name verification unavailable"
            leftIcon={<User size={16} />}
            disabled={true}
          />
        </div>

        {/* Withdrawal Amount */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Withdrawal Amount (₦) *
          </label>
          <Input
            type="number"
            placeholder="Enter amount to withdraw"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            min={MIN_WITHDRAWAL_NGN}
            max={user.balance}
            disabled={true}
          />
        </div>

        {/* Submit Button */}
        <Button
          variant="outline"
          fullWidth
          onClick={handleWithdrawal}
          disabled={true}
          leftIcon={<ArrowDownLeft size={16} />}
        >
          Withdrawal Service Unavailable
        </Button>

        {/* Info */}
        <div className="text-xs text-gray-500 space-y-1 bg-yellow-50 p-3 rounded-lg border border-yellow-200">
          <p className="font-medium text-yellow-700">Service Notice:</p>
          <p>• Withdrawal service is temporarily unavailable</p>
          <p>• Payment system is being updated</p>
          <p>• Contact support for assistance with withdrawals</p>
        </div>
      </CardContent>
    </Card>
  );
};

export default WithdrawalForm;