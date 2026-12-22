/**
 * Utility functions for Indian currency, numbers, and stats formatting
 */

export function formatINR(val, compact = false) {
  if (val === null || val === undefined || isNaN(val)) return '₹ 0';

  const num = Number(val);

  if (compact) {
    if (Math.abs(num) >= 10000000) {
      return `₹ ${(num / 10000000).toFixed(2)} Cr`;
    }
    if (Math.abs(num) >= 100000) {
      return `₹ ${(num / 100000).toFixed(2)} L`;
    }
    if (Math.abs(num) >= 1000) {
      return `₹ ${(num / 1000).toFixed(1)} K`;
    }
    return `₹ ${num.toLocaleString('en-IN')}`;
  }

  // Full Indian numbering system format (e.g. ₹ 45,00,000)
  return '₹ ' + Math.round(num).toLocaleString('en-IN');
}

export function formatNumber(val, decimals = 0) {
  if (val === null || val === undefined || isNaN(val)) return '0';
  return Number(val).toLocaleString('en-IN', {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  });
}

export function formatPercent(val, decimals = 1) {
  if (val === null || val === undefined || isNaN(val)) return '0%';
  return `${(Number(val) * 100).toFixed(decimals)}%`;
}

export function formatCompactNumber(val) {
  if (val === null || val === undefined || isNaN(val)) return '0';
  const num = Number(val);
  if (num >= 10000000) return `${(num / 10000000).toFixed(2)} Cr`;
  if (num >= 100000) return `${(num / 100000).toFixed(1)} L`;
  if (num >= 1000) return `${(num / 1000).toFixed(1)} K`;
  return num.toString();
}
