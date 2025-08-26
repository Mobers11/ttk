// Global type definitions for SquadPay SDK
declare global {
  interface Window {
    Squad: {
      new (config: {
        onClose: () => void;
        onLoad: () => void;
        onSuccess: (response: any) => void;
        key: string;
        email: string;
        amount: number;
        currency_code: string;
        transaction_ref: string;
        customer_name?: string;
        callback_url: string;
        webhook_url?: string;
      }): {
        setup: () => void;
        open: () => void;
      };
    };
  }
}

export {};