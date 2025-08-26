import { supabase } from '../supabase';

interface TACPaymentResponse {
  success: boolean;
  paymentReference?: string;
  error?: string;
}

interface TACConfirmationResponse {
  success: boolean;
  code?: string;
  error?: string;
}

// Helper function to generate TAC payment reference
const generateTACPaymentReference = (userId: string): string => {
  return `TAC-${Date.now()}-${userId}`;
};

// Generate unique TAC code
const generateTACCode = (): string => {
  const timestamp = Date.now().toString(36).toUpperCase();
  const random = Math.random().toString(36).substr(2, 4).toUpperCase();
  return `TAC-${timestamp}-${random}`;
};

// Initialize TAC payment (placeholder for future payment system)
export const initializeTACPayment = async (
  userId: string, 
  email: string, 
  customerName: string
): Promise<TACPaymentResponse> => {
  return {
    success: false,
    error: 'Payment system temporarily unavailable'
  };
};

// Confirm TAC payment and generate code
export const confirmTACPayment = async (reference: string, userId: string): Promise<TACConfirmationResponse> => {
  try {
    console.log('🔍 Confirming TAC payment with reference:', reference);
    
    return {
      success: false,
      error: 'Payment confirmation temporarily unavailable'
    };
  } catch (error) {
    console.error('❌ Error confirming TAC payment:', error);
    return {
      success: false,
      error: error instanceof Error ? error.message : 'Failed to confirm payment'
    };
  }
};

// Check if user has valid TAC
export const checkUserTAC = async (userId: string): Promise<{ hasValidTAC: boolean; tacCode?: string }> => {
  try {
    const { data, error } = await supabase
      .from('tac_codes')
      .select('code, is_valid')
      .eq('user_id', userId)
      .eq('is_valid', true)
      .maybeSingle();

    if (error) {
      console.error('Error checking TAC:', error);
      return { hasValidTAC: false };
    }

    return {
      hasValidTAC: !!data,
      tacCode: data?.code
    };
  } catch (error) {
    console.error('Error checking TAC:', error);
    return { hasValidTAC: false };
  }
};

// Verify TAC code (for admin use)
export const verifyTACCode = async (code: string) => {
  try {
    const { data, error } = await supabase
      .from('tac_codes')
      .select(`
        *,
        profiles!inner(name, email)
      `)
      .eq('code', code)
      .maybeSingle();

    if (error) {
      console.error('Error verifying TAC code:', error);
      return { isValid: false, error: error.message };
    }

    return {
      isValid: !!data,
      tacData: data
    };
  } catch (error) {
    console.error('Error verifying TAC code:', error);
    return { isValid: false, error: 'Failed to verify TAC code' };
  }
};