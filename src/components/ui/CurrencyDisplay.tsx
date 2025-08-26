import React, { useState, useEffect } from 'react';
import { useCurrency } from '../../contexts/CurrencyContext';
import { RefreshCw } from 'lucide-react';

interface CurrencyDisplayProps {
  amountInNGN: number;
  showRefresh?: boolean;
  className?: string;
  size?: 'sm' | 'md' | 'lg';
}

export const CurrencyDisplay: React.FC<CurrencyDisplayProps> = ({
  amountInNGN,
  showRefresh = false,
  className = '',
  size = 'md'
}) => {
  const { formatAmountSync, refreshRates, isLoading } = useCurrency();
  const [displayAmount, setDisplayAmount] = useState<string>('');

  useEffect(() => {
    const formatted = formatAmountSync(amountInNGN);
    setDisplayAmount(formatted);
  }, [amountInNGN, formatAmountSync]);

  const sizeClasses = {
    sm: 'text-sm',
    md: 'text-base',
    lg: 'text-lg font-semibold'
  };

  return (
    <div className={`flex items-center ${className}`}>
      <span className={`${sizeClasses[size]} text-gray-900`}>
        {displayAmount || formatAmountSync(amountInNGN)}
      </span>
      {showRefresh && (
        <button
          onClick={refreshRates}
          disabled={isLoading}
          className="ml-2 p-1 text-gray-400 hover:text-gray-600 transition-colors"
          title="Refresh exchange rates"
        >
          <RefreshCw 
            size={14} 
            className={isLoading ? 'animate-spin' : ''} 
          />
        </button>
      )}
    </div>
  );
};