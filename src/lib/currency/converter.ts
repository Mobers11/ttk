import { exchangeRateService } from './exchangeRates';

export interface ConversionResult {
  originalAmount: number;
  originalCurrency: string;
  convertedAmount: number;
  convertedCurrency: string;
  rate: number;
  formattedOriginal: string;
  formattedConverted: string;
  displayText: string;
}

class CurrencyConverter {
  private static instance: CurrencyConverter;

  static getInstance(): CurrencyConverter {
    if (!CurrencyConverter.instance) {
      CurrencyConverter.instance = new CurrencyConverter();
    }
    return CurrencyConverter.instance;
  }

  /**
   * Convert NGN amount to target currency
   */
  async convertFromNGN(amountInNGN: number, targetCurrency: string): Promise<ConversionResult> {
    if (targetCurrency === 'NGN') {
      return {
        originalAmount: amountInNGN,
        originalCurrency: 'NGN',
        convertedAmount: amountInNGN,
        convertedCurrency: 'NGN',
        rate: 1,
        formattedOriginal: this.formatCurrency(amountInNGN, 'NGN'),
        formattedConverted: this.formatCurrency(amountInNGN, 'NGN'),
        displayText: this.formatCurrency(amountInNGN, 'NGN')
      };
    }

    const rate = await exchangeRateService.getRate(targetCurrency);
    const convertedAmount = amountInNGN * rate;

    const formattedOriginal = this.formatCurrency(amountInNGN, 'NGN');
    const formattedConverted = this.formatCurrency(convertedAmount, targetCurrency);
    
    return {
      originalAmount: amountInNGN,
      originalCurrency: 'NGN',
      convertedAmount,
      convertedCurrency: targetCurrency,
      rate,
      formattedOriginal,
      formattedConverted,
      displayText: `${formattedConverted} (~${formattedOriginal})`
    };
  }

  /**
   * Format currency with proper symbols and locale
   */
  formatCurrency(amount: number, currency: string): string {
    const currencySymbols: { [key: string]: string } = {
      NGN: '₦',
      USD: '$',
      EUR: '€',
      GBP: '£',
      CAD: 'C$',
      AUD: 'A$',
      JPY: '¥',
      CNY: '¥',
      INR: '₹',
      ZAR: 'R',
      KES: 'KSh',
      GHS: 'GH₵'
    };

    const symbol = currencySymbols[currency] || currency;
    
    // Format with appropriate decimal places
    const decimals = ['JPY', 'KRW'].includes(currency) ? 0 : 2;
    
    try {
      const formatted = new Intl.NumberFormat('en-US', {
        minimumFractionDigits: decimals,
        maximumFractionDigits: decimals,
      }).format(amount);
      
      return `${symbol}${formatted}`;
    } catch (error) {
      // Fallback formatting
      return `${symbol}${amount.toFixed(decimals)}`;
    }
  }

  /**
   * Get currency symbol
   */
  getCurrencySymbol(currency: string): string {
    const symbols: { [key: string]: string } = {
      NGN: '₦',
      USD: '$',
      EUR: '€',
      GBP: '£',
      CAD: 'C$',
      AUD: 'A$',
      JPY: '¥',
      CNY: '¥',
      INR: '₹',
      ZAR: 'R',
      KES: 'KSh',
      GHS: 'GH₵'
    };
    
    return symbols[currency] || currency;
  }

  /**
   * Get currency name
   */
  getCurrencyName(currency: string): string {
    const names: { [key: string]: string } = {
      NGN: 'Nigerian Naira',
      USD: 'US Dollar',
      EUR: 'Euro',
      GBP: 'British Pound',
      CAD: 'Canadian Dollar',
      AUD: 'Australian Dollar',
      JPY: 'Japanese Yen',
      CNY: 'Chinese Yuan',
      INR: 'Indian Rupee',
      ZAR: 'South African Rand',
      KES: 'Kenyan Shilling',
      GHS: 'Ghanaian Cedi'
    };
    
    return names[currency] || currency;
  }
}

export const currencyConverter = CurrencyConverter.getInstance();