import { formatDistanceToNow, format, isAfter, parseISO } from 'date-fns';
import { fr } from 'date-fns/locale';

export function formatRelativeDate(dateString: string, locale: 'fr' | 'en' = 'fr'): string {
  const date = parseISO(dateString);
  return formatDistanceToNow(date, {
    addSuffix: true,
    locale: locale === 'fr' ? fr : undefined,
  });
}

export function formatDate(dateString: string, formatStr = 'dd/MM/yyyy'): string {
  return format(parseISO(dateString), formatStr);
}

export function formatDateTime(dateString: string): string {
  return format(parseISO(dateString), 'dd/MM/yyyy HH:mm');
}

export function isExpired(expiresAt: string): boolean {
  return isAfter(new Date(), parseISO(expiresAt));
}

export function getDaysUntilExpiration(expiresAt: string): number {
  const now = new Date();
  const expiration = parseISO(expiresAt);
  const diffTime = expiration.getTime() - now.getTime();
  return Math.ceil(diffTime / (1000 * 60 * 60 * 24));
}
