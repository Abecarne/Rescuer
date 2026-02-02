import type { SupabaseClient } from '@supabase/supabase-js';
import type {
  AnimalReport,
  CreateReportInput,
  ReportFilters,
  BoundingBox,
} from '@rescuer/types';

interface DatabaseReport {
  id: string;
  type: 'lost' | 'found';
  status: 'active' | 'resolved' | 'expired';
  species: string;
  breed: string | null;
  animal_name: string | null;
  color: string;
  size: string;
  gender: string;
  age: string | null;
  distinctive_features: string | null;
  has_collar: boolean;
  collar_description: string | null;
  microchipped: boolean | null;
  latitude: number;
  longitude: number;
  address: string | null;
  city: string | null;
  region: string | null;
  country: string | null;
  images: string[];
  video_url: string | null;
  description: string;
  contact_name: string;
  contact_phone: string | null;
  contact_email: string | null;
  contact_preference: string;
  incident_date: string;
  created_at: string;
  updated_at: string;
  expires_at: string;
  user_id: string | null;
}

function mapDatabaseToReport(row: DatabaseReport): AnimalReport {
  return {
    id: row.id,
    type: row.type,
    status: row.status as AnimalReport['status'],
    animal: {
      species: row.species as AnimalReport['animal']['species'],
      breed: row.breed ?? undefined,
      name: row.animal_name ?? undefined,
      color: row.color,
      size: row.size as AnimalReport['animal']['size'],
      gender: row.gender as AnimalReport['animal']['gender'],
      age: row.age ?? undefined,
      distinctiveFeatures: row.distinctive_features ?? undefined,
      hasCollar: row.has_collar,
      collarDescription: row.collar_description ?? undefined,
      microchipped: row.microchipped ?? undefined,
    },
    location: {
      coordinates: {
        latitude: row.latitude,
        longitude: row.longitude,
      },
      address: row.address ?? undefined,
      city: row.city ?? undefined,
      region: row.region ?? undefined,
      country: row.country ?? undefined,
    },
    images: row.images || [],
    videoUrl: row.video_url ?? undefined,
    description: row.description,
    contactInfo: {
      name: row.contact_name,
      phone: row.contact_phone ?? undefined,
      email: row.contact_email ?? undefined,
      preferredContact: row.contact_preference as AnimalReport['contactInfo']['preferredContact'],
    },
    createdAt: row.created_at,
    updatedAt: row.updated_at,
    incidentDate: row.incident_date,
    expiresAt: row.expires_at,
    userId: row.user_id ?? undefined,
  };
}

export async function getReports(
  client: SupabaseClient,
  filters?: ReportFilters
): Promise<AnimalReport[]> {
  let query = client.from('reports').select('*').eq('status', 'active');

  if (filters?.type) {
    query = query.eq('type', filters.type);
  }
  if (filters?.species) {
    query = query.eq('species', filters.species);
  }
  if (filters?.fromDate) {
    query = query.gte('incident_date', filters.fromDate);
  }
  if (filters?.toDate) {
    query = query.lte('incident_date', filters.toDate);
  }

  const { data, error } = await query.order('created_at', { ascending: false });

  if (error) throw error;
  return (data as DatabaseReport[]).map(mapDatabaseToReport);
}

export async function getReportsInBounds(
  client: SupabaseClient,
  bounds: BoundingBox
): Promise<AnimalReport[]> {
  const { data, error } = await client.rpc('find_reports_in_bounds', {
    sw_lat: bounds.southWest.latitude,
    sw_lng: bounds.southWest.longitude,
    ne_lat: bounds.northEast.latitude,
    ne_lng: bounds.northEast.longitude,
  });

  if (error) throw error;
  return (data as DatabaseReport[]).map(mapDatabaseToReport);
}

export async function getReportById(
  client: SupabaseClient,
  id: string
): Promise<AnimalReport | null> {
  const { data, error } = await client
    .from('reports')
    .select('*')
    .eq('id', id)
    .single();

  if (error) {
    if (error.code === 'PGRST116') return null;
    throw error;
  }
  return mapDatabaseToReport(data as DatabaseReport);
}

export async function createReport(
  client: SupabaseClient,
  input: CreateReportInput,
  imageUrls: string[]
): Promise<AnimalReport> {
  const expiresAt = new Date();
  expiresAt.setDate(expiresAt.getDate() + 30);

  const { data, error } = await client
    .from('reports')
    .insert({
      type: input.type,
      status: 'active',
      species: input.animal.species,
      breed: input.animal.breed,
      animal_name: input.animal.name,
      color: input.animal.color,
      size: input.animal.size,
      gender: input.animal.gender,
      age: input.animal.age,
      distinctive_features: input.animal.distinctiveFeatures,
      has_collar: input.animal.hasCollar,
      collar_description: input.animal.collarDescription,
      microchipped: input.animal.microchipped,
      latitude: input.location.coordinates.latitude,
      longitude: input.location.coordinates.longitude,
      address: input.location.address,
      images: imageUrls,
      description: input.description,
      contact_name: input.contactInfo.name,
      contact_phone: input.contactInfo.phone,
      contact_email: input.contactInfo.email,
      contact_preference: input.contactInfo.preferredContact,
      incident_date: input.incidentDate,
      expires_at: expiresAt.toISOString(),
    })
    .select()
    .single();

  if (error) throw error;
  return mapDatabaseToReport(data as DatabaseReport);
}

export async function markReportResolved(
  client: SupabaseClient,
  id: string
): Promise<void> {
  const { error } = await client
    .from('reports')
    .update({ status: 'resolved', updated_at: new Date().toISOString() })
    .eq('id', id);

  if (error) throw error;
}

export async function renewReport(
  client: SupabaseClient,
  id: string
): Promise<void> {
  const expiresAt = new Date();
  expiresAt.setDate(expiresAt.getDate() + 30);

  const { error } = await client
    .from('reports')
    .update({
      expires_at: expiresAt.toISOString(),
      updated_at: new Date().toISOString(),
    })
    .eq('id', id);

  if (error) throw error;
}
