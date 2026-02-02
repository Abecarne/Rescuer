export type ContactPreference = 'phone' | 'email' | 'both';

export interface ContactInfo {
  name: string;
  phone?: string;
  email?: string;
  preferredContact: ContactPreference;
}
