import { Currency, CurrencyConfig } from '../types';

export const CURRENCY_CONFIGS: Record<Currency, CurrencyConfig> = {
  USD: { symbol: '$', rate: 1.0, prefix: true },
  EUR: { symbol: '€', rate: 0.92, prefix: false },
  GBP: { symbol: '£', rate: 0.79, prefix: true },
  JPY: { symbol: '¥', rate: 154, prefix: true }
};

export function formatPrice(amountInUSD: number, currency: Currency = 'USD'): string {
  const config = CURRENCY_CONFIGS[currency] || CURRENCY_CONFIGS.USD;
  const converted = amountInUSD * config.rate;
  
  if (currency === 'JPY') {
    return `${config.symbol}${Math.round(converted).toLocaleString()}`;
  }
  
  const formatted = converted.toFixed(0);
  return config.prefix ? `${config.symbol}${formatted}` : `${formatted}${config.symbol}`;
}
