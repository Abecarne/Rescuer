import { View, Text, Image, StyleSheet } from 'react-native';
import { formatSpecies, formatRelativeDate } from '@rescuer/utils';
import type { AnimalReport } from '@rescuer/types';

interface MapCalloutProps {
  report: AnimalReport;
}

export function MapCallout({ report }: MapCalloutProps) {
  const isLost = report.type === 'lost';

  return (
    <View style={styles.container}>
      {report.images[0] && (
        <Image source={{ uri: report.images[0] }} style={styles.image} />
      )}

      <View style={styles.content}>
        <View style={styles.header}>
          <View style={[styles.badge, isLost ? styles.lostBadge : styles.foundBadge]}>
            <Text style={styles.badgeText}>{isLost ? 'Perdu' : 'Trouve'}</Text>
          </View>
          <Text style={styles.date}>{formatRelativeDate(report.createdAt)}</Text>
        </View>

        <Text style={styles.title}>
          {report.animal.name || formatSpecies(report.animal.species)}
        </Text>

        <Text style={styles.subtitle}>
          {formatSpecies(report.animal.species)}
          {report.animal.breed && ` - ${report.animal.breed}`}
        </Text>

        {report.location.city && (
          <Text style={styles.location}>{report.location.city}</Text>
        )}

        <Text style={styles.tapHint}>Appuyez pour voir les details</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    width: 200,
    backgroundColor: 'white',
    borderRadius: 12,
    overflow: 'hidden',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 4,
    elevation: 5,
  },
  image: {
    width: '100%',
    height: 100,
  },
  content: {
    padding: 12,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  badge: {
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 8,
  },
  lostBadge: {
    backgroundColor: '#FEE2E2',
  },
  foundBadge: {
    backgroundColor: '#DCFCE7',
  },
  badgeText: {
    fontSize: 10,
    fontWeight: '600',
  },
  date: {
    fontSize: 10,
    color: '#6B7280',
  },
  title: {
    fontSize: 14,
    fontWeight: '600',
    color: '#1F2937',
  },
  subtitle: {
    fontSize: 12,
    color: '#6B7280',
    marginTop: 2,
  },
  location: {
    fontSize: 10,
    color: '#9CA3AF',
    marginTop: 4,
  },
  tapHint: {
    fontSize: 10,
    color: '#3B82F6',
    marginTop: 8,
    textAlign: 'center',
  },
});
