// Real-time exchange rate service
interface ExchangeRates {
  [key: string]: number;
}

interface ExchangeRateResponse {
  success: boolean;
  timestamp: number;
  base: string;
  date: string;
  rates: ExchangeRates;
}

class ExchangeRateService {
  private static instance: ExchangeRateService;
  private rates: ExchangeRates = {};
  private lastFetch: number = 0;
  private readonly CACHE_DURATION = 60 * 60 * 1000; // 1 hour
  private readonly API_URL = 'https://api.exchangerate.host/latest?base=NGN';
  
  // Fallback rates (updated periodically)
  private fallbackRates: ExchangeRates = {
    USD: 0.00061,
    EUR: 0.00057,
    GBP: 0.00049,
    CAD: 0.00083,
    AUD: 0.00092,
    JPY: 0.089,
    CNY: 0.0044,
    INR: 0.051,
    ZAR: 0.011,
    KES: 0.079,
    GHS: 0.0074,
    NGN: 1
  };

  static getInstance(): ExchangeRateService {
    if (!ExchangeRateService.instance) {
      ExchangeRateService.instance = new ExchangeRateService();
    }
    return ExchangeRateService.instance;
  }

  async fetchRates(): Promise<ExchangeRates> {
    const now = Date.now();
    
    // Return cached rates if still valid
    if (this.rates && Object.keys(this.rates).length > 0 && (now - this.lastFetch) < this.CACHE_DURATION) {
      return this.rates;
    }

    try {
      console.log('🔄 Fetching live exchange rates...');
      
      const response = await fetch(this.API_URL);
      
      if (!response.ok) {
        throw new Error(`HTTP ${response.status}: ${response.statusText}`);
      }
      
      const data: ExchangeRateResponse = await response.json();
      
      if (data.success && data.rates) {
        this.rates = { ...data.rates, NGN: 1 }; // Ensure NGN is always 1
        this.lastFetch = now;
        
        // Store in localStorage for persistence
        localStorage.setItem('exchangeRates', JSON.stringify({
          rates: this.rates,
          timestamp: now
        }));
        
        console.log('✅ Live exchange rates fetched successfully');
        return this.rates;
      } else {
        throw new Error('Invalid API response format');
      }
    } catch (error) {
      console.warn('⚠️ Failed to fetch live rates, using fallback:', error);
      
      // Try to load from localStorage
      const cached = localStorage.getItem('exchangeRates');
      if (cached) {
        try {
          const { rates, timestamp } = JSON.parse(cached);
          if (rates && (now - timestamp) < 24 * 60 * 60 * 1000) { // 24 hours
            this.rates = rates;
            console.log('📦 Using cached exchange rates');
            return this.rates;
          }
        } catch (e) {
          console.warn('Failed to parse cached rates');
        }
      }
      
      // Use fallback rates
      this.rates = this.fallbackRates;
      console.log('🔄 Using fallback exchange rates');
      return this.rates;
    }
  }

  async getRate(currency: string): Promise<number> {
    const rates = await this.fetchRates();
    return rates[currency] || this.fallbackRates[currency] || 1;
  }

  async getAllRates(): Promise<ExchangeRates> {
    return await this.fetchRates();
  }

  // Force refresh rates
  async refreshRates(): Promise<ExchangeRates> {
    this.lastFetch = 0;
    return await this.fetchRates();
  }
}

export const exchangeRateService = ExchangeRateService.getInstance();