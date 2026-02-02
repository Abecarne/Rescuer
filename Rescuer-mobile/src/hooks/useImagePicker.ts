import { useState, useCallback } from 'react';
import * as ImagePicker from 'expo-image-picker';

export interface PickedImage {
  uri: string;
  type: string;
  name: string;
}

export function useImagePicker() {
  const [images, setImages] = useState<PickedImage[]>([]);

  const pickImage = useCallback(async () => {
    const { status } = await ImagePicker.requestMediaLibraryPermissionsAsync();

    if (status !== 'granted') {
      alert('Permission d\'accès à la galerie refusée');
      return;
    }

    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ['images'],
      allowsMultipleSelection: true,
      quality: 0.8,
      selectionLimit: 5 - images.length,
    });

    if (!result.canceled) {
      const newImages = result.assets.map((asset, index) => ({
        uri: asset.uri,
        type: asset.mimeType || 'image/jpeg',
        name: `image-${Date.now()}-${index}.jpg`,
      }));
      setImages((prev) => [...prev, ...newImages].slice(0, 5));
    }
  }, [images.length]);

  const takePhoto = useCallback(async () => {
    const { status } = await ImagePicker.requestCameraPermissionsAsync();

    if (status !== 'granted') {
      alert('Permission d\'accès à la caméra refusée');
      return;
    }

    const result = await ImagePicker.launchCameraAsync({
      quality: 0.8,
    });

    if (!result.canceled) {
      const newImage = {
        uri: result.assets[0].uri,
        type: result.assets[0].mimeType || 'image/jpeg',
        name: `photo-${Date.now()}.jpg`,
      };
      setImages((prev) => [...prev, newImage].slice(0, 5));
    }
  }, []);

  const removeImage = useCallback((index: number) => {
    setImages((prev) => prev.filter((_, i) => i !== index));
  }, []);

  const clearImages = useCallback(() => {
    setImages([]);
  }, []);

  return {
    images,
    pickImage,
    takePhoto,
    removeImage,
    clearImages,
  };
}
