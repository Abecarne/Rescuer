import { View, StyleSheet, TouchableOpacity, Text } from 'react-native';
import { Link } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import { MapView } from '@/components/map/MapView';
import { Plus } from 'lucide-react-native';

export default function HomeScreen() {
  return (
    <View style={styles.container}>
      <MapView />

      <View style={styles.buttonContainer}>
        <Link href="/report/lost" asChild>
          <TouchableOpacity style={[styles.button, styles.lostButton]}>
            <Plus size={20} color="#fff" />
            <Text style={styles.buttonText}>Animal perdu</Text>
          </TouchableOpacity>
        </Link>

        <Link href="/report/found" asChild>
          <TouchableOpacity style={[styles.button, styles.foundButton]}>
            <Plus size={20} color="#fff" />
            <Text style={styles.buttonText}>Animal trouvé</Text>
          </TouchableOpacity>
        </Link>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  buttonContainer: {
    position: 'absolute',
    bottom: 24,
    left: 16,
    right: 16,
    flexDirection: 'row',
    gap: 12,
  },
  button: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 14,
    borderRadius: 12,
    gap: 8,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 4,
    elevation: 5,
  },
  lostButton: {
    backgroundColor: '#EF4444',
  },
  foundButton: {
    backgroundColor: '#22C55E',
  },
  buttonText: {
    color: '#fff',
    fontWeight: '600',
    fontSize: 16,
  },
});
