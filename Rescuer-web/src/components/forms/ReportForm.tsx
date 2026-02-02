'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { useRouter } from 'next/navigation';
import { createReportSchema, type CreateReportSchema } from '@rescuer/schemas';
import type { ReportType } from '@rescuer/types';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { ImageUpload } from './ImageUpload';
import { LocationPicker } from './LocationPicker';
import { useCreateReport } from '@/hooks/useReports';
import { useImageUpload } from '@/hooks/useImageUpload';

interface ReportFormProps {
  type: ReportType;
}

const SPECIES_OPTIONS = [
  { value: 'dog', label: 'Chien' },
  { value: 'cat', label: 'Chat' },
  { value: 'bird', label: 'Oiseau' },
  { value: 'rabbit', label: 'Lapin' },
  { value: 'other', label: 'Autre' },
];

const SIZE_OPTIONS = [
  { value: 'small', label: 'Petit' },
  { value: 'medium', label: 'Moyen' },
  { value: 'large', label: 'Grand' },
];

const GENDER_OPTIONS = [
  { value: 'male', label: 'Male' },
  { value: 'female', label: 'Femelle' },
  { value: 'unknown', label: 'Inconnu' },
];

export function ReportForm({ type }: ReportFormProps) {
  const router = useRouter();
  const [images, setImages] = useState<File[]>([]);
  const { upload, isUploading } = useImageUpload();
  const createReport = useCreateReport();
  const isLost = type === 'lost';

  const {
    register,
    handleSubmit,
    setValue,
    watch,
    formState: { errors, isSubmitting },
  } = useForm<CreateReportSchema>({
    resolver: zodResolver(createReportSchema),
    defaultValues: {
      type,
      animal: {
        species: 'dog',
        size: 'medium',
        gender: 'unknown',
        hasCollar: false,
      },
      contactInfo: {
        preferredContact: 'both',
      },
      incidentDate: new Date().toISOString(),
    },
  });

  const coordinates = watch('location.coordinates');

  const onSubmit = async (data: CreateReportSchema) => {
    try {
      let imageUrls: string[] = [];
      if (images.length > 0) {
        imageUrls = await upload(images);
      }

      await createReport.mutateAsync({
        input: data,
        imageUrls,
      });

      router.push('/');
    } catch (error) {
      console.error('Error creating report:', error);
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle>Informations sur l'animal</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="species">Espece *</Label>
              <Select
                value={watch('animal.species')}
                onValueChange={(value) => setValue('animal.species', value as any)}
              >
                <SelectTrigger>
                  <SelectValue placeholder="Selectionnez" />
                </SelectTrigger>
                <SelectContent>
                  {SPECIES_OPTIONS.map((opt) => (
                    <SelectItem key={opt.value} value={opt.value}>
                      {opt.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              {errors.animal?.species && (
                <p className="text-sm text-destructive">{errors.animal.species.message}</p>
              )}
            </div>

            <div className="space-y-2">
              <Label htmlFor="breed">Race</Label>
              <Input {...register('animal.breed')} placeholder="Ex: Golden Retriever" />
            </div>
          </div>

          {isLost && (
            <div className="space-y-2">
              <Label htmlFor="name">Nom de l'animal</Label>
              <Input {...register('animal.name')} placeholder="Ex: Max" />
            </div>
          )}

          <div className="grid grid-cols-3 gap-4">
            <div className="space-y-2">
              <Label htmlFor="color">Couleur *</Label>
              <Input {...register('animal.color')} placeholder="Ex: Noir et blanc" />
              {errors.animal?.color && (
                <p className="text-sm text-destructive">{errors.animal.color.message}</p>
              )}
            </div>

            <div className="space-y-2">
              <Label htmlFor="size">Taille *</Label>
              <Select
                value={watch('animal.size')}
                onValueChange={(value) => setValue('animal.size', value as any)}
              >
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {SIZE_OPTIONS.map((opt) => (
                    <SelectItem key={opt.value} value={opt.value}>
                      {opt.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label htmlFor="gender">Genre</Label>
              <Select
                value={watch('animal.gender')}
                onValueChange={(value) => setValue('animal.gender', value as any)}
              >
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {GENDER_OPTIONS.map((opt) => (
                    <SelectItem key={opt.value} value={opt.value}>
                      {opt.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="distinctiveFeatures">Signes distinctifs</Label>
            <Textarea
              {...register('animal.distinctiveFeatures')}
              placeholder="Cicatrices, taches particulieres, etc."
            />
          </div>

          <div className="flex items-center gap-4">
            <label className="flex items-center gap-2">
              <input type="checkbox" {...register('animal.hasCollar')} className="rounded" />
              <span className="text-sm">Porte un collier</span>
            </label>

            <label className="flex items-center gap-2">
              <input type="checkbox" {...register('animal.microchipped')} className="rounded" />
              <span className="text-sm">Puce electronique</span>
            </label>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Photos</CardTitle>
        </CardHeader>
        <CardContent>
          <ImageUpload images={images} onChange={setImages} maxImages={5} />
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Localisation</CardTitle>
        </CardHeader>
        <CardContent>
          <LocationPicker
            coordinates={coordinates}
            onChange={(coords) => setValue('location.coordinates', coords)}
            onAddressChange={(address) => setValue('location.address', address)}
          />
          {errors.location?.coordinates && (
            <p className="text-sm text-destructive mt-2">
              Veuillez selectionner une localisation sur la carte
            </p>
          )}
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Description</CardTitle>
        </CardHeader>
        <CardContent>
          <Textarea
            {...register('description')}
            placeholder={
              isLost
                ? 'Decrivez les circonstances de la disparition, le comportement de l\'animal...'
                : 'Decrivez ou vous avez trouve l\'animal, son etat...'
            }
            rows={4}
          />
          {errors.description && (
            <p className="text-sm text-destructive">{errors.description.message}</p>
          )}
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Vos coordonnees</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="contactName">Nom *</Label>
            <Input {...register('contactInfo.name')} placeholder="Votre nom" />
            {errors.contactInfo?.name && (
              <p className="text-sm text-destructive">{errors.contactInfo.name.message}</p>
            )}
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="contactPhone">Telephone</Label>
              <Input {...register('contactInfo.phone')} placeholder="+33 6 12 34 56 78" />
            </div>

            <div className="space-y-2">
              <Label htmlFor="contactEmail">Email</Label>
              <Input {...register('contactInfo.email')} type="email" placeholder="email@example.com" />
            </div>
          </div>
          {errors.contactInfo?.root && (
            <p className="text-sm text-destructive">{errors.contactInfo.root.message}</p>
          )}

          <div className="space-y-2">
            <Label>Mode de contact prefere</Label>
            <Select
              value={watch('contactInfo.preferredContact')}
              onValueChange={(value) => setValue('contactInfo.preferredContact', value as any)}
            >
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="phone">Telephone</SelectItem>
                <SelectItem value="email">Email</SelectItem>
                <SelectItem value="both">Les deux</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </CardContent>
      </Card>

      <Button
        type="submit"
        size="lg"
        className="w-full"
        variant={isLost ? 'lost' : 'found'}
        disabled={isSubmitting || isUploading}
      >
        {isSubmitting || isUploading
          ? 'Publication en cours...'
          : `Publier le signalement (${isLost ? 'Perdu' : 'Trouve'})`}
      </Button>
    </form>
  );
}
