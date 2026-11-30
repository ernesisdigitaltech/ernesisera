export type CurrencyCode = 'NGN' | 'USD';

export const NGN_PER_USD = 1500;

export function ngnToUsd(priceNgn: number): number {
  return priceNgn / NGN_PER_USD;
}

export function usdToNgn(priceUsd: number): number {
  return Math.round(priceUsd * NGN_PER_USD);
}

export function formatMoneyFromNgn(
  priceNgn: number,
  currency: CurrencyCode,
  options?: { compact?: boolean }
): string {
  if (currency === 'NGN') {
    return new Intl.NumberFormat('en-NG', {
      style: 'currency',
      currency: 'NGN',
      maximumFractionDigits: 0,
    }).format(priceNgn);
  }

  const usdValue = ngnToUsd(priceNgn);
  const showDecimals = !Number.isInteger(usdValue) && !options?.compact;

  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    minimumFractionDigits: showDecimals ? 2 : 0,
    maximumFractionDigits: showDecimals ? 2 : 0,
  }).format(usdValue);
}

export function formatDualCurrencyHint(
  priceNgn: number,
  activeCurrency: CurrencyCode
): string {
  if (activeCurrency === 'NGN') {
    const usd = ngnToUsd(priceNgn);
    return `≈ $${usd.toLocaleString('en-US', {
      minimumFractionDigits: Number.isInteger(usd) ? 0 : 2,
      maximumFractionDigits: 2,
    })} USD (₦1,500 = $1)`;
  }

  return `≈ ₦${Math.round(priceNgn).toLocaleString('en-NG')} NGN (₦1,500 = $1)`;
}