import type { AnimalDetails } from './animal';
import type { Location, LocationInput } from './location';
import type { ContactInfo } from './contact';

export type ReportType = 'lost' | 'found';

export type ReportStatus = 'active' | 'resolved' | 'expired';

export interface AnimalReport {
  id: string;
  type: ReportType;
  status: ReportStatus;

  // Animal information
  animal: AnimalDetails;

  // Location
  location: Location;

  // Media
  images: string[];
  videoUrl?: string;

  // Details
  description: string;
  contactInfo: ContactInfo;

  // Timestamps
  createdAt: string;
  updatedAt: string;
  incidentDate: string;
  expiresAt: string;

  // Optional user reference (for future auth)
  userId?: string;
}

export interface CreateReportInput {
  type: ReportType;
  animal: AnimalDetails;
  location: LocationInput;
  description: string;
  contactInfo: ContactInfo;
  incidentDate: string;
}

export interface ReportFilters {
  type?: ReportType;
  species?: string;
  status?: ReportStatus;
  fromDate?: string;
  toDate?: string;
}
