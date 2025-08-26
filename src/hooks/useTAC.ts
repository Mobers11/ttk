import { useState, useEffect } from 'react';
import { useAuthStore } from '../stores/authStore';
import { checkUserTAC } from '../lib/payments/tacPayment';

export const useTAC = () => {
  const { user } = useAuthStore();
  const [hasValidTAC, setHasValidTAC] = useState(false);
  const [tacCode, setTacCode] = useState<string>('');
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    if (user) {
      checkTACStatus();
    } else {
      setIsLoading(false);
      setHasValidTAC(false);
      setTacCode('');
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
      setHasValidTAC(false);
      setTacCode('');
    } finally {
      setIsLoading(false);
    }
  };

  const refreshTACStatus = () => {
    checkTACStatus();
  };

  return {
    hasValidTAC,
    tacCode,
    isLoading,
    refreshTACStatus
  };
};