export function formatEur(value: number, locale = 'en'): string {
  try {
    return new Intl.NumberFormat(locale, {
      style: 'currency',
      currency: 'EUR',
    }).format(value);
  } catch {
    return `€${value.toFixed(2)}`;
  }
}

export function formatKm(value: number, locale = 'en'): string {
  try {
    return `${new Intl.NumberFormat(locale, { maximumFractionDigits: 1 }).format(value)} km`;
  } catch {
    return `${value.toFixed(1)} km`;
  }
}

export function formatMin(value: number): string {
  return `${Math.round(value)} min`;
}

export function uid(prefix: string): string {
  return `${prefix}_${Math.random().toString(36).slice(2, 8)}${Date.now().toString(36).slice(-4)}`;
}
