import { ThemedText } from '@/components/ThemedText';
import { ThemedView } from '@/components/ThemedView';
import React from 'react';
import { FlatList, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

// Liste fixe des contacts utiles
const CONTACTS = [
  { id: '1', name: 'Urgences', phone: '15', description: 'Services d\'urgence' },
  { id: '2', name: 'Police', phone: '17', description: 'Police nationale' },
  { id: '3', name: 'Pompiers', phone: '18', description: 'Sapeurs-pompiers' },
  { id: '4', name: 'Gendarmerie', phone: '17', description: 'Gendarmerie nationale' },
  { id: '5', name: 'Dépannage', phone: '+33 1 23 45 67 89', description: 'Service de dépannage 24h/24' },
  { id: '6', name: 'Centrale Transport', phone: '+33 1 98 76 54 32', description: 'Centrale de l\'entreprise' },
  { id: '7', name: 'SNCF Info', phone: '3635', description: 'Informations trafic SNCF' },
  { id: '8', name: 'Bison Futé', phone: '+33 1 40 58 33 33', description: 'Informations trafic routier' },
];

interface Contact {
  id: string;
  name: string;
  phone: string;
  description: string;
}

export default function ContactsScreen() {
  const renderContact = ({ item }: { item: Contact }) => (
    <ThemedView style={styles.contactItem}>
      <ThemedView style={styles.contactHeader}>
        <ThemedText type="subtitle" style={styles.contactName}>{item.name}</ThemedText>
        <ThemedText type="defaultSemiBold" style={styles.contactPhone}>{item.phone}</ThemedText>
      </ThemedView>
      <ThemedText style={styles.contactDescription}>{item.description}</ThemedText>
    </ThemedView>
  );

  return (
    <SafeAreaView style={styles.container}>
      <ThemedView style={styles.header}>
        <ThemedText type="title">Contacts Utiles</ThemedText>
        <ThemedText style={styles.headerSubtitle}>
          Liste des contacts d'urgence et utiles pour le transport
        </ThemedText>
      </ThemedView>
      
      <FlatList
        data={CONTACTS}
        renderItem={renderContact}
        keyExtractor={(item) => item.id}
        style={styles.list}
        showsVerticalScrollIndicator={false}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f8f9fa',
  },
  header: {
    padding: 20,
    paddingBottom: 10,
  },
  headerSubtitle: {
    marginTop: 8,
    opacity: 0.7,
  },
  list: {
    flex: 1,
    paddingHorizontal: 20,
  },
  contactItem: {
    padding: 16,
    marginVertical: 6,
    borderRadius: 12,
    backgroundColor: '#FFFFFF',
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  contactHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  contactName: {
    flex: 1,
  },
  contactPhone: {
    color: '#007AFF',
  },
  contactDescription: {
    opacity: 0.7,
    fontSize: 14,
  },
});