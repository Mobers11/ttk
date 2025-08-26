import React, { useState, useEffect } from 'react';
import { Shield, Search, CheckCircle2, XCircle, Users, DollarSign } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/Card';
import { Button } from '../ui/Button';
import { Input } from '../ui/Input';
import { Badge } from '../ui/Badge';
import { useAuthStore } from '../../stores/authStore';
import { useCurrency } from '../../contexts/CurrencyContext';
import { verifyTACCode } from '../../lib/payments/tacPayment';
import { supabase } from '../../lib/supabase';
import { formatDate, formatTime } from '../../lib/utils';
import toast from 'react-hot-toast';

interface TACData {
  id: string;
  code: string;
  is_valid: boolean;
  payment_reference: string;
  amount_paid: number;
  created_at: string;
  profiles: {
    name: string;
    email: string;
  };
}

const TACManagement: React.FC = () => {
  const { user } = useAuthStore();
  const { formatAmountSync } = useCurrency();
  const [searchCode, setSearchCode] = useState('');
  const [verificationResult, setVerificationResult] = useState<any>(null);
  const [isVerifying, setIsVerifying] = useState(false);
  const [allTACs, setAllTACs] = useState<TACData[]>([]);
  const [isLoadingTACs, setIsLoadingTACs] = useState(true);
  const [stats, setStats] = useState({
    totalTACs: 0,
    validTACs: 0,
    totalRevenue: 0,
    todayTACs: 0
  });

  useEffect(() => {
    if (user?.role === 'admin') {
      fetchAllTACs();
    }
  }, [user]);

  const fetchAllTACs = async () => {
    setIsLoadingTACs(true);
    try {
      const { data, error } = await supabase
        .from('tac_codes')
        .select(`
          *,
          profiles!inner(name, email)
        `)
        .order('created_at', { ascending: false });

      if (error) {
        console.error('Error fetching TACs:', error);
        toast.error('Failed to load TAC data');
        return;
      }

      setAllTACs(data || []);
      
      // Calculate stats
      const totalTACs = data?.length || 0;
      const validTACs = data?.filter(tac => tac.is_valid).length || 0;
      const totalRevenue = data?.reduce((sum, tac) => sum + (tac.amount_paid || 0), 0) || 0;
      const today = new Date().toDateString();
      const todayTACs = data?.filter(tac => 
        new Date(tac.created_at).toDateString() === today
      ).length || 0;

      setStats({
        totalTACs,
        validTACs,
        totalRevenue,
        todayTACs
      });
    } catch (error) {
      console.error('Error fetching TACs:', error);
      toast.error('Failed to load TAC data');
    } finally {
      setIsLoadingTACs(false);
    }
  };

  const handleVerifyTAC = async () => {
    if (!searchCode.trim()) {
      toast.error('Please enter a TAC code to verify');
      return;
    }

    setIsVerifying(true);
    setVerificationResult(null);

    try {
      const result = await verifyTACCode(searchCode.trim());
      setVerificationResult(result);

      if (result.isValid) {
        toast.success('✅ TAC code is valid!');
      } else {
        toast.error('❌ TAC code is invalid or not found');
      }
    } catch (error) {
      console.error('Error verifying TAC:', error);
      toast.error('Failed to verify TAC code');
    } finally {
      setIsVerifying(false);
    }
  };

  const handleInvalidateTAC = async (tacId: string, tacCode: string) => {
    if (!confirm(`Are you sure you want to invalidate TAC: ${tacCode}?`)) {
      return;
    }

    try {
      const { error } = await supabase
        .from('tac_codes')
        .update({ is_valid: false })
        .eq('id', tacId);

      if (error) {
        console.error('Error invalidating TAC:', error);
        toast.error('Failed to invalidate TAC');
        return;
      }

      toast.success('TAC invalidated successfully');
      fetchAllTACs(); // Refresh the list
    } catch (error) {
      console.error('Error invalidating TAC:', error);
      toast.error('Failed to invalidate TAC');
    }
  };

  if (!user || user.role !== 'admin') {
    return (
      <Card>
        <CardContent className="p-6 text-center">
          <p className="text-error-500">You don't have permission to access this page</p>
        </CardContent>
      </Card>
    );
  }

  return (
    <div className="space-y-6">
      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center">
              <div className="bg-primary-100 p-3 rounded-lg">
                <Shield className="h-6 w-6 text-primary-600" />
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-500">Total TACs</p>
                <p className="text-2xl font-semibold text-gray-900">{stats.totalTACs}</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center">
              <div className="bg-success-100 p-3 rounded-lg">
                <CheckCircle2 className="h-6 w-6 text-success-600" />
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-500">Valid TACs</p>
                <p className="text-2xl font-semibold text-gray-900">{stats.validTACs}</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center">
              <div className="bg-warning-100 p-3 rounded-lg">
                <DollarSign className="h-6 w-6 text-warning-600" />
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-500">Total Revenue</p>
                <p className="text-2xl font-semibold text-gray-900">
                  {formatAmountSync(stats.totalRevenue)}
                </p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center">
              <div className="bg-error-100 p-3 rounded-lg">
                <Users className="h-6 w-6 text-error-600" />
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-500">Today's TACs</p>
                <p className="text-2xl font-semibold text-gray-900">{stats.todayTACs}</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* TAC Verification */}
      <Card>
        <CardHeader>
          <CardTitle>Verify TAC Code</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <div className="flex gap-4">
              <Input
                placeholder="Enter TAC code (e.g., TAC-ABC123-XYZ)"
                value={searchCode}
                onChange={(e) => setSearchCode(e.target.value)}
                leftIcon={<Search size={16} />}
                className="flex-1"
              />
              <Button
                onClick={handleVerifyTAC}
                isLoading={isVerifying}
                leftIcon={<Shield size={16} />}
              >
                Verify
              </Button>
            </div>

            {verificationResult && (
              <div className={`p-4 rounded-lg border ${
                verificationResult.isValid 
                  ? 'bg-success-50 border-success-200' 
                  : 'bg-error-50 border-error-200'
              }`}>
                {verificationResult.isValid ? (
                  <div className="space-y-2">
                    <div className="flex items-center text-success-700">
                      <CheckCircle2 size={16} className="mr-2" />
                      <span className="font-medium">Valid TAC Code</span>
                    </div>
                    <div className="text-sm text-success-600">
                      <p><strong>Code:</strong> {verificationResult.tacData.code}</p>
                      <p><strong>User:</strong> {verificationResult.tacData.profiles.name}</p>
                      <p><strong>Email:</strong> {verificationResult.tacData.profiles.email}</p>
                      <p><strong>Amount Paid:</strong> {formatAmountSync(verificationResult.tacData.amount_paid)}</p>
                      <p><strong>Created:</strong> {formatDate(verificationResult.tacData.created_at)} at {formatTime(verificationResult.tacData.created_at)}</p>
                    </div>
                  </div>
                ) : (
                  <div className="flex items-center text-error-700">
                    <XCircle size={16} className="mr-2" />
                    <span className="font-medium">Invalid or Not Found</span>
                  </div>
                )}
              </div>
            )}
          </div>
        </CardContent>
      </Card>

      {/* All TACs List */}
      <Card>
        <CardHeader>
          <div className="flex justify-between items-center">
            <CardTitle>All TAC Codes</CardTitle>
            <Button
              variant="outline"
              size="sm"
              onClick={fetchAllTACs}
              leftIcon={<Search size={14} />}
            >
              Refresh
            </Button>
          </div>
        </CardHeader>
        <CardContent>
          {isLoadingTACs ? (
            <div className="flex justify-center items-center h-32">
              <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary-500"></div>
            </div>
          ) : allTACs.length === 0 ? (
            <div className="text-center py-8">
              <p className="text-gray-500">No TAC codes found</p>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="min-w-full divide-y divide-gray-200">
                <thead className="bg-gray-50">
                  <tr>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      TAC Code
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      User
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Amount
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Status
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Created
                    </th>
                    <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Actions
                    </th>
                  </tr>
                </thead>
                <tbody className="bg-white divide-y divide-gray-200">
                  {allTACs.map((tac) => (
                    <tr key={tac.id}>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <span className="font-mono text-sm font-medium text-gray-900">
                          {tac.code}
                        </span>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div>
                          <div className="text-sm font-medium text-gray-900">
                            {tac.profiles.name}
                          </div>
                          <div className="text-sm text-gray-500">
                            {tac.profiles.email}
                          </div>
                        </div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                        {formatAmountSync(tac.amount_paid)}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <Badge variant={tac.is_valid ? 'success' : 'error'}>
                          {tac.is_valid ? 'Valid' : 'Invalid'}
                        </Badge>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                        {formatDate(tac.created_at)}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                        {tac.is_valid && (
                          <Button
                            variant="error"
                            size="sm"
                            onClick={() => handleInvalidateTAC(tac.id, tac.code)}
                          >
                            Invalidate
                          </Button>
                        )}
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

export default TACManagement;