import React, { useState } from 'react';
import { DollarSign, Check, X, Eye, Filter, Search } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '../../components/ui/Card';
import { Button } from '../../components/ui/Button';
import { Input } from '../../components/ui/Input';
import { Badge } from '../../components/ui/Badge';
import { useAuthStore } from '../../stores/authStore';
import { useCurrency } from '../../contexts/CurrencyContext';
import { mockWithdrawals } from '../../data/mockData';
import { formatDate } from '../../lib/utils';
import toast from 'react-hot-toast';

const WithdrawalManagement: React.FC = () => {
  const { user } = useAuthStore();
  const { formatAmountSync } = useCurrency();
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [withdrawals, setWithdrawals] = useState(mockWithdrawals);

  if (!user || user.role !== 'admin') {
    return (
      <div className="pt-16 md:pl-64">
        <div className="flex items-center justify-center h-64">
          <p className="text-error-500">You don't have permission to access this page</p>
        </div>
      </div>
    );
  }

  const handleApprove = (withdrawalId: string) => {
    setWithdrawals(prev => 
      prev.map(w => 
        w.id === withdrawalId 
          ? { ...w, status: 'approved' as const, processedAt: new Date().toISOString() }
          : w
      )
    );
    toast.success('Withdrawal approved successfully');
  };

  const handleReject = (withdrawalId: string) => {
    setWithdrawals(prev => 
      prev.map(w => 
        w.id === withdrawalId 
          ? { ...w, status: 'rejected' as const, processedAt: new Date().toISOString() }
          : w
      )
    );
    toast.success('Withdrawal rejected');
  };

  const filteredWithdrawals = withdrawals.filter(withdrawal => {
    const matchesSearch = withdrawal.accountDetails.accountName
      .toLowerCase()
      .includes(searchTerm.toLowerCase()) ||
      withdrawal.accountDetails.bankName
        .toLowerCase()
        .includes(searchTerm.toLowerCase());
    
    const matchesStatus = statusFilter === 'all' || withdrawal.status === statusFilter;
    
    return matchesSearch && matchesStatus;
  });

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'pending':
        return <Badge variant="warning">Pending</Badge>;
      case 'approved':
        return <Badge variant="success">Approved</Badge>;
      case 'rejected':
        return <Badge variant="error">Rejected</Badge>;
      case 'completed':
        return <Badge variant="primary">Completed</Badge>;
      default:
        return <Badge>{status}</Badge>;
    }
  };

  const stats = [
    {
      title: 'Total Withdrawals',
      value: withdrawals.length.toString(),
      color: 'bg-primary-500'
    },
    {
      title: 'Pending',
      value: withdrawals.filter(w => w.status === 'pending').length.toString(),
      color: 'bg-warning-500'
    },
    {
      title: 'Approved',
      value: withdrawals.filter(w => w.status === 'approved').length.toString(),
      color: 'bg-success-500'
    },
    {
      title: 'Total Amount',
      value: formatAmountSync(withdrawals.reduce((sum, w) => sum + w.amount, 0)),
      color: 'bg-error-500'
    }
  ];

  return (
    <div className="pt-16 md:pl-64">
      <div className="pb-4">
        <h1 className="text-2xl font-bold text-gray-900">Withdrawal Management</h1>
        <p className="text-gray-600 mt-1">Manage user withdrawal requests</p>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-6">
        {stats.map((stat, index) => (
          <Card key={index}>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div className={`${stat.color} p-3 rounded-lg text-white`}>
                  <DollarSign className="h-6 w-6" />
                </div>
              </div>
              <div className="mt-4">
                <h3 className="text-lg font-semibold text-gray-900">{stat.value}</h3>
                <p className="text-sm text-gray-500">{stat.title}</p>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <Card>
        <CardHeader>
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
            <CardTitle>Withdrawal Requests</CardTitle>
            
            <div className="flex flex-col md:flex-row gap-4">
              <div className="w-full md:w-64">
                <Input
                  placeholder="Search by name or bank..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  leftIcon={<Search size={16} />}
                />
              </div>
              
              <div className="w-full md:w-48">
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <Filter size={16} className="text-gray-500" />
                  </div>
                  <select
                    value={statusFilter}
                    onChange={(e) => setStatusFilter(e.target.value)}
                    className="input pl-10"
                  >
                    <option value="all">All Status</option>
                    <option value="pending">Pending</option>
                    <option value="approved">Approved</option>
                    <option value="rejected">Rejected</option>
                    <option value="completed">Completed</option>
                  </select>
                </div>
              </div>
            </div>
          </div>
        </CardHeader>
        
        <CardContent>
          {filteredWithdrawals.length === 0 ? (
            <div className="text-center py-8">
              <p className="text-gray-500">No withdrawal requests found</p>
              <p className="text-sm text-gray-400 mt-1">
                {searchTerm || statusFilter !== 'all' ? 
                  'Try adjusting your filters' : 
                  'Withdrawal requests will appear here'}
              </p>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="min-w-full divide-y divide-gray-200">
                <thead className="bg-gray-50">
                  <tr>
                    <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      User
                    </th>
                    <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Amount
                    </th>
                    <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Bank Details
                    </th>
                    <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Status
                    </th>
                    <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Date
                    </th>
                    <th scope="col" className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Actions
                    </th>
                  </tr>
                </thead>
                <tbody className="bg-white divide-y divide-gray-200">
                  {filteredWithdrawals.map((withdrawal) => (
                    <tr key={withdrawal.id}>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="flex items-center">
                          <div className="h-10 w-10 rounded-full bg-primary-100 flex items-center justify-center text-primary-700 font-medium">
                            {withdrawal.accountDetails.accountName.charAt(0)}
                          </div>
                          <div className="ml-4">
                            <div className="text-sm font-medium text-gray-900">
                              {withdrawal.accountDetails.accountName}
                            </div>
                            <div className="text-sm text-gray-500">ID: {withdrawal.userId}</div>
                          </div>
                        </div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <span className="text-sm font-medium text-gray-900">
                          {formatAmountSync(withdrawal.amount)}
                        </span>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="text-sm text-gray-900">
                          {withdrawal.accountDetails.bankName}
                        </div>
                        <div className="text-sm text-gray-500">
                          {withdrawal.accountDetails.accountNumber}
                        </div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        {getStatusBadge(withdrawal.status)}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                        {formatDate(withdrawal.createdAt)}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                        <div className="flex justify-end space-x-2">
                          <Button
                            variant="outline"
                            size="sm"
                            leftIcon={<Eye size={14} />}
                          >
                            View
                          </Button>
                          {withdrawal.status === 'pending' && (
                            <>
                              <Button
                                variant="success"
                                size="sm"
                                leftIcon={<Check size={14} />}
                                onClick={() => handleApprove(withdrawal.id)}
                              >
                                Approve
                              </Button>
                              <Button
                                variant="error"
                                size="sm"
                                leftIcon={<X size={14} />}
                                onClick={() => handleReject(withdrawal.id)}
                              >
                                Reject
                              </Button>
                            </>
                          )}
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
};

export default WithdrawalManagement;