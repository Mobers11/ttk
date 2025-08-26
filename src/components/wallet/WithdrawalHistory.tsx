import React, { useState, useEffect } from 'react';
import { Clock, CheckCircle2, XCircle, AlertCircle, RefreshCw, Copy, ArrowDownLeft } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/Card';
import { Badge } from '../ui/Badge';
import { Button } from '../ui/Button';
import { CurrencyDisplay } from '../ui/CurrencyDisplay';
import { useAuthStore } from '../../stores/authStore';
import { supabase } from '../../lib/supabase';
import { formatDate, formatTime } from '../../lib/utils';
import toast from 'react-hot-toast';

interface Withdrawal {
  id: string;
  amount: number;
  currency: string;
  account_details: {
    bankName: string;
    accountNumber: string;
    accountName: string;
    bankCode?: string;
  };
  status: string;
  paystack_reference?: string;
  paystack_transfer_code?: string;
  created_at: string;
  processed_at?: string;
}

const WithdrawalHistory: React.FC = () => {
  const { user } = useAuthStore();
  const [withdrawals, setWithdrawals] = useState<Withdrawal[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isRefreshing, setIsRefreshing] = useState(false);

  useEffect(() => {
    if (user) {
      fetchWithdrawals();
    }

    const handleWithdrawalCompleted = () => {
      fetchWithdrawals();
    };

    window.addEventListener('withdrawalCompleted', handleWithdrawalCompleted);
    return () => window.removeEventListener('withdrawalCompleted', handleWithdrawalCompleted);
  }, [user]);

  const fetchWithdrawals = async (showRefreshLoader = false) => {
    if (!user) return;

    if (showRefreshLoader) {
      setIsRefreshing(true);
    } else {
      setIsLoading(true);
    }

    try {
      const { data, error } = await supabase
        .from('withdrawals')
        .select('*')
        .eq('user_id', user.id)
        .order('created_at', { ascending: false })
        .limit(20);

      if (error) {
        console.error('Error fetching withdrawals:', error);
        toast.error('Failed to load withdrawal history');
        return;
      }

      setWithdrawals(data || []);
    } catch (error) {
      console.error('Error fetching withdrawals:', error);
      toast.error('Failed to load withdrawal history');
    } finally {
      setIsLoading(false);
      setIsRefreshing(false);
    }
  };

  const handleRefresh = () => {
    fetchWithdrawals(true);
  };

  const copyToClipboard = (text: string, label: string) => {
    navigator.clipboard.writeText(text).then(() => {
      toast.success(`${label} copied to clipboard`);
    }).catch(() => {
      toast.error('Failed to copy to clipboard');
    });
  };

  const getStatusBadge = (status: string) => {
    switch (status.toLowerCase()) {
      case 'completed':
      case 'success':
        return <Badge variant="success">Completed</Badge>;
      case 'pending':
        return <Badge variant="warning">Pending</Badge>;
      case 'failed':
      case 'rejected':
        return <Badge variant="error">Failed</Badge>;
      case 'processing':
        return <Badge variant="primary">Processing</Badge>;
      default:
        return <Badge variant="secondary">{status}</Badge>;
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status.toLowerCase()) {
      case 'completed':
      case 'success':
        return <CheckCircle2 size={16} className="text-success-500" />;
      case 'pending':
      case 'processing':
        return <Clock size={16} className="text-warning-500" />;
      case 'failed':
      case 'rejected':
        return <XCircle size={16} className="text-error-500" />;
      default:
        return <AlertCircle size={16} className="text-gray-500" />;
    }
  };

  const getStatusDescription = (status: string) => {
    switch (status.toLowerCase()) {
      case 'completed':
      case 'success':
        return 'Funds have been successfully transferred to your account';
      case 'pending':
        return 'Withdrawal is being processed by Paystack';
      case 'processing':
        return 'Transfer is in progress';
      case 'failed':
        return 'Transfer failed. Please contact support if funds were deducted';
      case 'rejected':
        return 'Transfer was rejected. Please check your account details';
      default:
        return 'Status unknown';
    }
  };

  if (!user) {
    return (
      <Card>
        <CardContent className="p-6 text-center">
          <p className="text-gray-500">Please log in to view withdrawal history</p>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card>
      <CardHeader>
        <div className="flex justify-between items-center">
          <CardTitle>Withdrawal History</CardTitle>
          <Button
            variant="outline"
            size="sm"
            onClick={handleRefresh}
            disabled={isRefreshing}
            leftIcon={<RefreshCw size={14} className={isRefreshing ? 'animate-spin' : ''} />}
          >
            Refresh
          </Button>
        </div>
      </CardHeader>
      <CardContent>
        {isLoading ? (
          <div className="flex justify-center items-center h-32">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary-500"></div>
          </div>
        ) : withdrawals.length === 0 ? (
          <div className="text-center py-8">
            <div className="w-16 h-16 mx-auto mb-4 bg-gray-100 rounded-full flex items-center justify-center">
              <ArrowDownLeft className="h-8 w-8 text-gray-400" />
            </div>
            <p className="text-gray-500 font-medium">No withdrawals yet</p>
            <p className="text-sm text-gray-400 mt-1">
              Your withdrawal history will appear here
            </p>
          </div>
        ) : (
          <div className="space-y-4">
            {withdrawals.map((withdrawal) => (
              <div 
                key={withdrawal.id} 
                className="border border-gray-200 rounded-lg p-4 hover:border-gray-300 transition-colors"
              >
                {/* Header */}
                <div className="flex justify-between items-start mb-3">
                  <div className="flex items-center">
                    {getStatusIcon(withdrawal.status)}
                    <div className="ml-3">
                      <p className="font-medium text-gray-900">
                        <CurrencyDisplay amountInNGN={withdrawal.amount} size="sm" />
                      </p>
                      <p className="text-sm text-gray-500">
                        {withdrawal.account_details.bankName} • 
                        ****{withdrawal.account_details.accountNumber.slice(-4)}
                      </p>
                    </div>
                  </div>
                  {getStatusBadge(withdrawal.status)}
                </div>
                
                {/* Status Description */}
                <div className="mb-3 p-2 bg-gray-50 rounded text-sm text-gray-600">
                  {getStatusDescription(withdrawal.status)}
                </div>
                
                {/* Details */}
                <div className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-500">Account Name:</span>
                    <span className="text-gray-900 font-medium">{withdrawal.account_details.accountName}</span>
                  </div>
                  
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-500">Account Number:</span>
                    <div className="flex items-center">
                      <span className="text-gray-900 font-mono">
                        {withdrawal.account_details.accountNumber}
                      </span>
                      <Button
                        variant="outline"
                        size="sm"
                        className="ml-2 h-6 w-6 p-0"
                        onClick={() => copyToClipboard(withdrawal.account_details.accountNumber, 'Account number')}
                      >
                        <Copy size={12} />
                      </Button>
                    </div>
                  </div>
                  
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-500">Date Initiated:</span>
                    <span className="text-gray-900">
                      {formatDate(withdrawal.created_at)} at {formatTime(withdrawal.created_at)}
                    </span>
                  </div>
                  
                  {withdrawal.paystack_reference && (
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-500">Reference:</span>
                      <div className="flex items-center">
                        <span className="text-gray-900 font-mono text-xs">
                          {withdrawal.paystack_reference}
                        </span>
                        <Button
                          variant="outline"
                          size="sm"
                          className="ml-2 h-6 w-6 p-0"
                          onClick={() => copyToClipboard(withdrawal.paystack_reference!, 'Reference')}
                        >
                          <Copy size={12} />
                        </Button>
                      </div>
                    </div>
                  )}
                  
                  {withdrawal.paystack_transfer_code && (
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-500">Transfer Code:</span>
                      <div className="flex items-center">
                        <span className="text-gray-900 font-mono text-xs">
                          {withdrawal.paystack_transfer_code}
                        </span>
                        <Button
                          variant="outline"
                          size="sm"
                          className="ml-2 h-6 w-6 p-0"
                          onClick={() => copyToClipboard(withdrawal.paystack_transfer_code!, 'Transfer code')}
                        >
                          <Copy size={12} />
                        </Button>
                      </div>
                    </div>
                  )}
                  
                  {withdrawal.processed_at && (
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-500">Processed:</span>
                      <span className="text-gray-900">
                        {formatDate(withdrawal.processed_at)} at {formatTime(withdrawal.processed_at)}
                      </span>
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </CardContent>
    </Card>
  );
};

export default WithdrawalHistory;