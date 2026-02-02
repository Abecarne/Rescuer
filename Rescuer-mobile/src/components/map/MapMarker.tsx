import { View, StyleSheet } from 'react-native';
import { Dog, Cat, Bird, Rabbit, HelpCircle } from 'lucide-react-native';
import type { ReportType, Species } from '@rescuer/types';

interface MapMarkerProps {
  type: ReportType;
  species: Species;
}

const speciesIcons: Record<Species, React.ComponentType<{ size: number; color: string }>> = {
  dog: Dog,
  cat: Cat,
  bird: Bird,
  rabbit: Rabbit,
  other: HelpCircle,
};

export function MapMarker({ type, species }: MapMarkerProps) {
  const Icon = speciesIcons[species] || HelpCircle;
  const isLost = type === 'lost';

  return (
    <View style={[styles.marker, isLost ? styles.lostMarker : styles.foundMarker]}>
      <Icon size={20} color="#fff" />
    </View>
  );
}

const styles = StyleSheet.create({
  marker: {
    width: 40,
    height: 40,
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 4,
    elevation: 5,
  },
  lostMarker: {
    backgroundColor: '#EF4444',
  },
  foundMarker: {
    backgroundColor: '#22C55E',
  },
});
