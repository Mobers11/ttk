import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { currencyConverter, ConversionResult } from '../lib/currency/converter';
import { exchangeRateService } from '../lib/currency/exchangeRates';

export const SUPPORTED_CURRENCIES = {
  NGN: { symbol: '₦', name: 'Nigerian Naira' },
  USD: { symbol: '$', name: 'US Dollar' },
  EUR: { symbol: '€', name: 'Euro' },
  GBP: { symbol: '£', name: 'British Pound' },
  CAD: { symbol: 'C$', name: 'Canadian Dollar' },
  AUD: { symbol: 'A$', name: 'Australian Dollar' },
  JPY: { symbol: '¥', name: 'Japanese Yen' },
  CNY: { symbol: '¥', name: 'Chinese Yuan' },
  INR: { symbol: '₹', name: 'Indian Rupee' },
  ZAR: { symbol: 'R', name: 'South African Rand' },
  KES: { symbol: 'KSh', name: 'Kenyan Shilling' },
  GHS: { symbol: 'GH₵', name: 'Ghanaian Cedi' }
};

interface CurrencyContextType {
  selectedCurrency: string;
  setSelectedCurrency: (currency: string) => void;
  formatAmount: (amountInNGN: number) => Promise<string>;
  formatAmountSync: (amountInNGN: number) => string;
  convertAmount: (amountInNGN: number) => Promise<ConversionResult>;
  getCurrencySymbol: (currency: string) => string;
  getCurrencyName: (currency: string) => string;
  refreshRates: () => Promise<void>;
  isLoading: boolean;
}

const CurrencyContext = createContext<CurrencyContextType | undefined>(undefined);

export const CurrencyProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [selectedCurrency, setSelectedCurrencyState] = useState(() => {
    const saved = localStorage.getItem('preferredCurrency');
    return saved || 'NGN';
  });
  
  const [isLoading, setIsLoading] = useState(false);
  const [cachedRates, setCachedRates] = useState<{ [key: string]: number }>({});

  // Initialize exchange rates on mount
  useEffect(() => {
    const initializeRates = async () => {
      setIsLoading(true);
      try {
        const rates = await exchangeRateService.getAllRates();
        setCachedRates(rates);
        console.log('💱 Currency system initialized with live rates');
      } catch (error) {
        console.error('Failed to initialize currency rates:', error);
      } finally {
        setIsLoading(false);
      }
    };

    initializeRates();
  }, []);

  const setSelectedCurrency = useCallback((currency: string) => {
    console.log(`💱 Currency changed to: ${currency}`);
    setSelectedCurrencyState(currency);
    localStorage.setItem('preferredCurrency', currency);
    
    // Trigger storage event for cross-tab sync
    window.dispatchEvent(new StorageEvent('storage', {
      key: 'preferredCurrency',
      newValue: currency,
      oldValue: selectedCurrency
    }));
  }, [selectedCurrency]);

  const formatAmount = useCallback(async (amountInNGN: number): Promise<string> => {
    try {
      const result = await currencyConverter.convertFromNGN(amountInNGN, selectedCurrency);
      return result.displayText;
    } catch (error) {
      console.error('Currency conversion error:', error);
      return currencyConverter.formatCurrency(amountInNGN, 'NGN');
    }
  }, [selectedCurrency]);

  const formatAmountSync = useCallback((amountInNGN: number): string => {
    if (selectedCurrency === 'NGN') {
      return currencyConverter.formatCurrency(amountInNGN, 'NGN');
    }

    const rate = cachedRates[selectedCurrency];
    if (rate) {
      const convertedAmount = amountInNGN * rate;
      const formattedConverted = currencyConverter.formatCurrency(convertedAmount, selectedCurrency);
      const formattedOriginal = currencyConverter.formatCurrency(amountInNGN, 'NGN');
      return `${formattedConverted} (~${formattedOriginal})`;
    }

    return currencyConverter.formatCurrency(amountInNGN, 'NGN');
  }, [selectedCurrency, cachedRates]);

  const convertAmount = useCallback(async (amountInNGN: number): Promise<ConversionResult> => {
    return await currencyConverter.convertFromNGN(amountInNGN, selectedCurrency);
  }, [selectedCurrency]);

  const getCurrencySymbol = useCallback((currency: string): string => {
    return currencyConverter.getCurrencySymbol(currency);
  }, []);

  const getCurrencyName = useCallback((currency: string): string => {
    return currencyConverter.getCurrencyName(currency);
  }, []);

  const refreshRates = useCallback(async (): Promise<void> => {
    setIsLoading(true);
    try {
      const rates = await exchangeRateService.refreshRates();
      setCachedRates(rates);
      console.log('💱 Exchange rates refreshed');
    } catch (error) {
      console.error('Failed to refresh rates:', error);
    } finally {
      setIsLoading(false);
    }
  }, []);

  // Listen for storage changes (cross-tab sync)
  useEffect(() => {
    const handleStorageChange = (e: StorageEvent) => {
      if (e.key === 'preferredCurrency' && e.newValue && e.newValue !== selectedCurrency) {
        setSelectedCurrencyState(e.newValue);
      }
    };

    window.addEventListener('storage', handleStorageChange);
    return () => window.removeEventListener('storage', handleStorageChange);
  }, [selectedCurrency]);

  return (
    <CurrencyContext.Provider value={{
      selectedCurrency,
      setSelectedCurrency,
      formatAmount,
      formatAmountSync,
      convertAmount,
      getCurrencySymbol,
      getCurrencyName,
      refreshRates,
      isLoading
    }}>
      {children}
    </CurrencyContext.Provider>
  );
};

export const useCurrency = () => {
  const context = useContext(CurrencyContext);
  if (context === undefined) {
    throw new Error('useCurrency must be used within a CurrencyProvider');
  }
  return context;
};