'use client';

import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { getReports, getReportById, createReport, markReportResolved } from '@rescuer/api';
import type { CreateReportInput, ReportFilters } from '@rescuer/types';
import { supabase } from '@/lib/supabase';
import { useFilterStore } from '@/stores/filterStore';

export function useReports() {
  const { type, species, dateRange } = useFilterStore();

  const filters: ReportFilters = {};
  if (type) filters.type = type;
  if (species) filters.species = species;
  if (dateRange.from) filters.fromDate = dateRange.from;
  if (dateRange.to) filters.toDate = dateRange.to;

  return useQuery({
    queryKey: ['reports', filters],
    queryFn: () => getReports(supabase, Object.keys(filters).length > 0 ? filters : undefined),
  });
}

export function useReport(id: string | null) {
  return useQuery({
    queryKey: ['report', id],
    queryFn: () => (id ? getReportById(supabase, id) : null),
    enabled: !!id,
  });
}

export function useCreateReport() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({
      input,
      imageUrls,
    }: {
      input: CreateReportInput;
      imageUrls: string[];
    }) => {
      return createReport(supabase, input, imageUrls);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['reports'] });
    },
  });
}

export function useResolveReport() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (id: string) => markReportResolved(supabase, id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['reports'] });
    },
  });
}
