import { useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  Switch,
  Image,
  TouchableOpacity,
  Alert,
} from 'react-native';
import { useRouter } from 'expo-router';
import { useForm, Controller } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { Camera, ImageIcon, X, MapPin } from 'lucide-react-native';
import { createReportSchema, type CreateReportSchema } from '@rescuer/schemas';
import type { ReportType } from '@rescuer/types';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { Select } from '@/components/ui/Select';
import { LocationPicker } from './LocationPicker';
import { useCreateReport } from '@/hooks/useReports';
import { useImagePicker } from '@/hooks/useImagePicker';
import { uploadMultipleImages } from '@rescuer/api';
import { supabase } from '@/lib/supabase';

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
  { value: 'male', label: 'Mâle' },
  { value: 'female', label: 'Femelle' },
  { value: 'unknown', label: 'Inconnu' },
];

export function ReportForm({ type }: ReportFormProps) {
  const router = useRouter();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { images, pickImage, takePhoto, removeImage } = useImagePicker();
  const createReport = useCreateReport();
  const isLost = type === 'lost';

  const {
    control,
    handleSubmit,
    setValue,
    watch,
    formState: { errors },
  } = useForm<CreateReportSchema>({
    resolver: zodResolver(createReportSchema),
    defaultValues: {
      type,
      animal: {
        species: 'dog',
        size: 'medium',
        gender: 'unknown',
        hasCollar: false,
        color: '',
      },
      contactInfo: {
        preferredContact: 'both',
        name: '',
      },
      description: '',
      incidentDate: new Date().toISOString(),
    },
  });

  const coordinates = watch('location.coordinates');

  const onSubmit = async (data: CreateReportSchema) => {
    setIsSubmitting(true);
    try {
      let imageUrls: string[] = [];

      if (images.length > 0) {
        const blobs = await Promise.all(
          images.map(async (img) => {
            const response = await fetch(img.uri);
            return response.blob();
          })
        );
        imageUrls = await uploadMultipleImages(supabase, blobs);
      }

      await createReport.mutateAsync({
        input: data,
        imageUrls,
      });

      Alert.alert('Succès', 'Votre signalement a été publié !', [
        { text: 'OK', onPress: () => router.push('/') },
      ]);
    } catch (error) {
      Alert.alert('Erreur', 'Une erreur est survenue. Veuillez réessayer.');
      console.error(error);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Informations sur l'animal</Text>

        <Controller
          control={control}
          name="animal.species"
          render={({ field: { onChange, value } }) => (
            <Select
              label="Espèce *"
              value={value}
              options={SPECIES_OPTIONS}
              onChange={onChange}
              error={errors.animal?.species?.message}
            />
          )}
        />

        <Controller
          control={control}
          name="animal.breed"
          render={({ field: { onChange, value } }) => (
            <Input
              label="Race"
              placeholder="Ex: Golden Retriever"
              value={value || ''}
              onChangeText={onChange}
            />
          )}
        />

        {isLost && (
          <Controller
            control={control}
            name="animal.name"
            render={({ field: { onChange, value } }) => (
              <Input
                label="Nom de l'animal"
                placeholder="Ex: Max"
                value={value || ''}
                onChangeText={onChange}
              />
            )}
          />
        )}

        <Controller
          control={control}
          name="animal.color"
          render={({ field: { onChange, value } }) => (
            <Input
              label="Couleur *"
              placeholder="Ex: Noir et blanc"
              value={value}
              onChangeText={onChange}
              error={errors.animal?.color?.message}
            />
          )}
        />

        <View style={styles.row}>
          <View style={styles.halfWidth}>
            <Controller
              control={control}
              name="animal.size"
              render={({ field: { onChange, value } }) => (
                <Select label="Taille *" value={value} options={SIZE_OPTIONS} onChange={onChange} />
              )}
            />
          </View>
          <View style={styles.halfWidth}>
            <Controller
              control={control}
              name="animal.gender"
              render={({ field: { onChange, value } }) => (
                <Select label="Genre" value={value} options={GENDER_OPTIONS} onChange={onChange} />
              )}
            />
          </View>
        </View>

        <Controller
          control={control}
          name="animal.distinctiveFeatures"
          render={({ field: { onChange, value } }) => (
            <Input
              label="Signes distinctifs"
              placeholder="Cicatrices, taches particulières..."
              value={value || ''}
              onChangeText={onChange}
              multiline
              numberOfLines={2}
            />
          )}
        />

        <Controller
          control={control}
          name="animal.hasCollar"
          render={({ field: { onChange, value } }) => (
            <View style={styles.switchRow}>
              <Text style={styles.switchLabel}>Porte un collier</Text>
              <Switch value={value} onValueChange={onChange} />
            </View>
          )}
        />
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Photos</Text>

        <View style={styles.imageButtons}>
          <TouchableOpacity style={styles.imageButton} onPress={takePhoto}>
            <Camera size={24} color="#3B82F6" />
            <Text style={styles.imageButtonText}>Caméra</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.imageButton} onPress={pickImage}>
            <ImageIcon size={24} color="#3B82F6" />
            <Text style={styles.imageButtonText}>Galerie</Text>
          </TouchableOpacity>
        </View>

        {images.length > 0 && (
          <View style={styles.imagePreview}>
            {images.map((img, index) => (
              <View key={index} style={styles.imageContainer}>
                <Image source={{ uri: img.uri }} style={styles.image} />
                <TouchableOpacity
                  style={styles.removeImage}
                  onPress={() => removeImage(index)}
                >
                  <X size={16} color="#fff" />
                </TouchableOpacity>
              </View>
            ))}
          </View>
        )}
        <Text style={styles.imageCount}>{images.length}/5 photos</Text>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Localisation</Text>
        <LocationPicker
          coordinates={coordinates}
          onChange={(coords) => setValue('location.coordinates', coords)}
        />
        {errors.location?.coordinates && (
          <Text style={styles.error}>Veuillez sélectionner une localisation</Text>
        )}
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Description</Text>
        <Controller
          control={control}
          name="description"
          render={({ field: { onChange, value } }) => (
            <Input
              placeholder={
                isLost
                  ? "Décrivez les circonstances de la disparition..."
                  : "Décrivez où vous avez trouvé l'animal..."
              }
              value={value}
              onChangeText={onChange}
              multiline
              numberOfLines={4}
              error={errors.description?.message}
            />
          )}
        />
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Vos coordonnées</Text>

        <Controller
          control={control}
          name="contactInfo.name"
          render={({ field: { onChange, value } }) => (
            <Input
              label="Nom *"
              placeholder="Votre nom"
              value={value}
              onChangeText={onChange}
              error={errors.contactInfo?.name?.message}
            />
          )}
        />

        <Controller
          control={control}
          name="contactInfo.phone"
          render={({ field: { onChange, value } }) => (
            <Input
              label="Téléphone"
              placeholder="+33 6 12 34 56 78"
              value={value || ''}
              onChangeText={onChange}
              keyboardType="phone-pad"
            />
          )}
        />

        <Controller
          control={control}
          name="contactInfo.email"
          render={({ field: { onChange, value } }) => (
            <Input
              label="Email"
              placeholder="email@example.com"
              value={value || ''}
              onChangeText={onChange}
              keyboardType="email-address"
              autoCapitalize="none"
            />
          )}
        />
      </View>

      <Button
        title={isSubmitting ? 'Publication...' : `Publier (${isLost ? 'Perdu' : 'Trouvé'})`}
        onPress={handleSubmit(onSubmit)}
        variant={isLost ? 'lost' : 'found'}
        loading={isSubmitting}
        style={styles.submitButton}
      />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F9FAFB',
  },
  content: {
    padding: 16,
    paddingBottom: 40,
  },
  section: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 16,
    marginBottom: 16,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#1F2937',
    marginBottom: 16,
  },
  row: {
    flexDirection: 'row',
    gap: 12,
  },
  halfWidth: {
    flex: 1,
  },
  switchRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 8,
  },
  switchLabel: {
    fontSize: 16,
    color: '#374151',
  },
  imageButtons: {
    flexDirection: 'row',
    gap: 12,
    marginBottom: 12,
  },
  imageButton: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    paddingVertical: 12,
    borderWidth: 1,
    borderColor: '#3B82F6',
    borderRadius: 8,
    borderStyle: 'dashed',
  },
  imageButtonText: {
    color: '#3B82F6',
    fontWeight: '500',
  },
  imagePreview: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  imageContainer: {
    position: 'relative',
  },
  image: {
    width: 80,
    height: 80,
    borderRadius: 8,
  },
  removeImage: {
    position: 'absolute',
    top: -8,
    right: -8,
    backgroundColor: '#EF4444',
    borderRadius: 12,
    padding: 4,
  },
  imageCount: {
    textAlign: 'center',
    color: '#6B7280',
    marginTop: 8,
    fontSize: 12,
  },
  error: {
    color: '#EF4444',
    fontSize: 12,
    marginTop: 4,
  },
  submitButton: {
    marginTop: 8,
  },
});
