import { View, Text, ScrollView, StyleSheet, Image, TouchableOpacity, Linking } from 'react-native';
import { useLocalSearchParams } from 'expo-router';
import { MapPin, Phone, Mail, Calendar, Clock } from 'lucide-react-native';
import { useReport } from '@/hooks/useReports';
import {
  formatSpecies,
  formatSize,
  formatGender,
  formatDate,
  formatRelativeDate,
  getDaysUntilExpiration,
} from '@rescuer/utils';

export default function AnimalDetailScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const { data: report, isLoading, error } = useReport(id);

  if (isLoading) {
    return (
      <View style={styles.centered}>
        <Text>Chargement...</Text>
      </View>
    );
  }

  if (error || !report) {
    return (
      <View style={styles.centered}>
        <Text style={styles.errorText}>Signalement non trouvé</Text>
      </View>
    );
  }

  const isLost = report.type === 'lost';
  const daysLeft = getDaysUntilExpiration(report.expiresAt);

  const handlePhonePress = () => {
    if (report.contactInfo.phone) {
      Linking.openURL(`tel:${report.contactInfo.phone}`);
    }
  };

  const handleEmailPress = () => {
    if (report.contactInfo.email) {
      Linking.openURL(`mailto:${report.contactInfo.email}`);
    }
  };

  return (
    <ScrollView style={styles.container}>
      {report.images.length > 0 ? (
        <Image source={{ uri: report.images[0] }} style={styles.mainImage} />
      ) : (
        <View style={styles.noImage}>
          <Text style={styles.noImageText}>Pas de photo</Text>
        </View>
      )}

      <View style={styles.content}>
        <View style={styles.header}>
          <View style={[styles.badge, isLost ? styles.lostBadge : styles.foundBadge]}>
            <Text style={styles.badgeText}>{isLost ? 'Perdu' : 'Trouvé'}</Text>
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

        <Text style={styles.details}>
          {formatSize(report.animal.size)} | {formatGender(report.animal.gender)} |{' '}
          {report.animal.color}
        </Text>

        {report.location.address && (
          <View style={styles.infoRow}>
            <MapPin size={16} color="#6B7280" />
            <Text style={styles.infoText}>{report.location.address}</Text>
          </View>
        )}

        <View style={styles.infoRow}>
          <Calendar size={16} color="#6B7280" />
          <Text style={styles.infoText}>
            {isLost ? 'Perdu le' : 'Trouvé le'} {formatDate(report.incidentDate)}
          </Text>
        </View>

        {daysLeft > 0 && (
          <View style={styles.infoRow}>
            <Clock size={16} color="#6B7280" />
            <Text style={styles.infoText}>Expire dans {daysLeft} jours</Text>
          </View>
        )}

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Description</Text>
          <Text style={styles.description}>{report.description}</Text>

          {report.animal.distinctiveFeatures && (
            <>
              <Text style={styles.subsectionTitle}>Signes distinctifs</Text>
              <Text style={styles.description}>{report.animal.distinctiveFeatures}</Text>
            </>
          )}

          <View style={styles.tags}>
            {report.animal.hasCollar && (
              <View style={styles.tag}>
                <Text style={styles.tagText}>Collier</Text>
              </View>
            )}
            {report.animal.microchipped && (
              <View style={styles.tag}>
                <Text style={styles.tagText}>Pucé</Text>
              </View>
            )}
          </View>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Contact</Text>
          <Text style={styles.contactName}>{report.contactInfo.name}</Text>

          {report.contactInfo.phone && (
            <TouchableOpacity style={styles.contactButton} onPress={handlePhonePress}>
              <Phone size={20} color="#3B82F6" />
              <Text style={styles.contactButtonText}>{report.contactInfo.phone}</Text>
            </TouchableOpacity>
          )}

          {report.contactInfo.email && (
            <TouchableOpacity style={styles.contactButton} onPress={handleEmailPress}>
              <Mail size={20} color="#3B82F6" />
              <Text style={styles.contactButtonText}>{report.contactInfo.email}</Text>
            </TouchableOpacity>
          )}
        </View>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  centered: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  errorText: {
    color: '#6B7280',
    fontSize: 16,
  },
  mainImage: {
    width: '100%',
    height: 300,
  },
  noImage: {
    width: '100%',
    height: 200,
    backgroundColor: '#F3F4F6',
    justifyContent: 'center',
    alignItems: 'center',
  },
  noImageText: {
    color: '#9CA3AF',
  },
  content: {
    padding: 16,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 8,
  },
  badge: {
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderRadius: 12,
  },
  lostBadge: {
    backgroundColor: '#FEE2E2',
  },
  foundBadge: {
    backgroundColor: '#DCFCE7',
  },
  badgeText: {
    fontWeight: '600',
    fontSize: 12,
  },
  date: {
    color: '#6B7280',
    fontSize: 12,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#1F2937',
    marginBottom: 4,
  },
  subtitle: {
    fontSize: 16,
    color: '#6B7280',
    marginBottom: 4,
  },
  details: {
    fontSize: 14,
    color: '#9CA3AF',
    marginBottom: 16,
  },
  infoRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginBottom: 8,
  },
  infoText: {
    color: '#6B7280',
    fontSize: 14,
  },
  section: {
    marginTop: 24,
    paddingTop: 16,
    borderTopWidth: 1,
    borderTopColor: '#F3F4F6',
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#1F2937',
    marginBottom: 12,
  },
  subsectionTitle: {
    fontSize: 14,
    fontWeight: '500',
    color: '#374151',
    marginTop: 12,
    marginBottom: 4,
  },
  description: {
    fontSize: 15,
    color: '#4B5563',
    lineHeight: 22,
  },
  tags: {
    flexDirection: 'row',
    gap: 8,
    marginTop: 12,
  },
  tag: {
    backgroundColor: '#F3F4F6',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 16,
  },
  tagText: {
    fontSize: 12,
    color: '#4B5563',
  },
  contactName: {
    fontSize: 16,
    fontWeight: '500',
    color: '#1F2937',
    marginBottom: 12,
  },
  contactButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#F3F4F6',
  },
  contactButtonText: {
    fontSize: 16,
    color: '#3B82F6',
  },
});
