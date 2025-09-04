import { ThemedText } from '@/components/ThemedText';
import { ThemedView } from '@/components/ThemedView';
import { IconSymbol } from '@/components/ui/IconSymbol';
import * as Location from 'expo-location';
import { router } from 'expo-router';
import React, { useState } from 'react';
import {
    ActivityIndicator,
    Alert,
    ScrollView,
    StyleSheet,
    TextInput,
    TouchableOpacity,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { StorageService } from '../services/StorageService';
import { Obstacle, OBSTACLE_TYPES } from '../types/Obstacle';

type ObstacleType = keyof typeof OBSTACLE_TYPES;

export default function AddObstacleScreen() {
  const [description, setDescription] = useState('');
  const [selectedType, setSelectedType] = useState<ObstacleType>('autre');
  const [latitude, setLatitude] = useState('');
  const [longitude, setLongitude] = useState('');
  const [isLoadingLocation, setIsLoadingLocation] = useState(false);
  const [isSaving, setIsSaving] = useState(false);

  const handleGetCurrentLocation = async () => {
    try {
      setIsLoadingLocation(true);
      
      const { status } = await Location.requestForegroundPermissionsAsync();
      if (status !== 'granted') {
        Alert.alert(
          'Permission refusée',
          'L\'autorisation de localisation est nécessaire pour obtenir votre position actuelle.'
        );
        return;
      }

      const location = await Location.getCurrentPositionAsync({
        accuracy: Location.Accuracy.High,
      });

      setLatitude(location.coords.latitude.toString());
      setLongitude(location.coords.longitude.toString());
    } catch (error) {
      console.error('Erreur lors de la géolocalisation:', error);
      Alert.alert('Erreur', 'Impossible d\'obtenir votre position actuelle');
    } finally {
      setIsLoadingLocation(false);
    }
  };

  const handleSave = async () => {
    if (!description.trim()) {
      Alert.alert('Erreur', 'Veuillez saisir une description pour l\'obstacle');
      return;
    }

    try {
      setIsSaving(true);
      
      const newObstacle: Obstacle = {
        id: Date.now().toString(),
        description: description.trim(),
        type: selectedType,
        latitude: latitude ? parseFloat(latitude) : undefined,
        longitude: longitude ? parseFloat(longitude) : undefined,
        createdAt: new Date().toISOString(),
      };

      await StorageService.addObstacle(newObstacle);
      
      Alert.alert('Succès', 'Obstacle ajouté avec succès', [
        { text: 'OK', onPress: () => router.back() }
      ]);
    } catch (error) {
      console.error('Erreur lors de la sauvegarde:', error);
      Alert.alert('Erreur', 'Impossible de sauvegarder l\'obstacle');
    } finally {
      setIsSaving(false);
    }
  };

  const renderTypeOption = (type: ObstacleType) => (
    <TouchableOpacity
      key={type}
      style={[
        styles.typeOption,
        selectedType === type && styles.selectedTypeOption
      ]}
      onPress={() => setSelectedType(type)}
    >
      <ThemedText style={[
        styles.typeText,
        selectedType === type && styles.selectedTypeText
      ]}>
        {OBSTACLE_TYPES[type]}
      </ThemedText>
    </TouchableOpacity>
  );

  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
        <ThemedView style={styles.content}>
        
        {/* Type d'obstacle */}
        <ThemedView style={styles.section}>
          <ThemedText type="subtitle" style={styles.sectionTitle}>
            Type d'obstacle
          </ThemedText>
          <ThemedView style={styles.typeContainer}>
            {Object.keys(OBSTACLE_TYPES).map(type => renderTypeOption(type as ObstacleType))}
          </ThemedView>
        </ThemedView>

        {/* Description */}
        <ThemedView style={styles.section}>
          <ThemedText type="subtitle" style={styles.sectionTitle}>
            Description
          </ThemedText>
          <TextInput
            style={styles.textInput}
            placeholder="Décrivez l'obstacle en détail..."
            placeholderTextColor="#999"
            value={description}
            onChangeText={setDescription}
            multiline
            numberOfLines={4}
            textAlignVertical="top"
          />
        </ThemedView>

        {/* Coordonnées géographiques */}
        <ThemedView style={styles.section}>
          <ThemedView style={styles.locationHeader}>
            <ThemedText type="subtitle" style={styles.sectionTitle}>
              Position géographique (optionnel)
            </ThemedText>
            <TouchableOpacity
              style={styles.gpsButton}
              onPress={handleGetCurrentLocation}
              disabled={isLoadingLocation}
            >
              {isLoadingLocation ? (
                <ActivityIndicator size="small" color="#007AFF" />
              ) : (
                <IconSymbol size={20} name="location.fill" color="#007AFF" />
              )}
              <ThemedText style={styles.gpsButtonText}>
                {isLoadingLocation ? 'Localisation...' : 'GPS'}
              </ThemedText>
            </TouchableOpacity>
          </ThemedView>
          
          <ThemedView style={styles.coordinatesContainer}>
            <ThemedView style={styles.coordinateInput}>
              <ThemedText style={styles.coordinateLabel}>Latitude</ThemedText>
              <TextInput
                style={styles.coordinateTextInput}
                placeholder="Ex: 48.8566"
                placeholderTextColor="#999"
                value={latitude}
                onChangeText={setLatitude}
                keyboardType="numeric"
              />
            </ThemedView>
            
            <ThemedView style={styles.coordinateInput}>
              <ThemedText style={styles.coordinateLabel}>Longitude</ThemedText>
              <TextInput
                style={styles.coordinateTextInput}
                placeholder="Ex: 2.3522"
                placeholderTextColor="#999"
                value={longitude}
                onChangeText={setLongitude}
                keyboardType="numeric"
              />
            </ThemedView>
          </ThemedView>
        </ThemedView>

        {/* Boutons d'action */}
        <ThemedView style={styles.buttonContainer}>
          <TouchableOpacity
            style={styles.cancelButton}
            onPress={() => router.back()}
          >
            <ThemedText style={styles.cancelButtonText}>Annuler</ThemedText>
          </TouchableOpacity>
          
          <TouchableOpacity
            style={[styles.saveButton, isSaving && styles.disabledButton]}
            onPress={handleSave}
            disabled={isSaving}
          >
            {isSaving ? (
              <ActivityIndicator size="small" color="#FFFFFF" />
            ) : (
              <ThemedText style={styles.saveButtonText}>Sauvegarder</ThemedText>
            )}
          </TouchableOpacity>
        </ThemedView>
      </ThemedView>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#f8f9fa',
  },
  container: {
    flex: 1,
  },
  content: {
    padding: 20,
  },
  section: {
    marginBottom: 24,
  },
  sectionTitle: {
    marginBottom: 12,
  },
  typeContainer: {
    gap: 8,
  },
  typeOption: {
    padding: 12,
    borderRadius: 8,
    backgroundColor: '#FFFFFF',
    borderWidth: 2,
    borderColor: '#E5E5E7',
  },
  selectedTypeOption: {
    borderColor: '#007AFF',
    backgroundColor: 'rgba(0, 122, 255, 0.1)',
  },
  typeText: {
    fontSize: 16,
  },
  selectedTypeText: {
    color: '#007AFF',
    fontWeight: '600',
  },
  textInput: {
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#E5E5E7',
    borderRadius: 8,
    padding: 12,
    fontSize: 16,
    minHeight: 100,
  },
  locationHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  gpsButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    padding: 8,
    borderRadius: 6,
    backgroundColor: 'rgba(0, 122, 255, 0.1)',
  },
  gpsButtonText: {
    color: '#007AFF',
    fontWeight: '600',
  },
  coordinatesContainer: {
    flexDirection: 'row',
    gap: 12,
  },
  coordinateInput: {
    flex: 1,
  },
  coordinateLabel: {
    fontSize: 14,
    marginBottom: 6,
    opacity: 0.7,
  },
  coordinateTextInput: {
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#E5E5E7',
    borderRadius: 8,
    padding: 12,
    fontSize: 16,
  },
  buttonContainer: {
    flexDirection: 'row',
    gap: 12,
    marginTop: 20,
  },
  cancelButton: {
    flex: 1,
    padding: 16,
    borderRadius: 8,
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#E5E5E7',
    alignItems: 'center',
  },
  cancelButtonText: {
    fontSize: 16,
    fontWeight: '600',
  },
  saveButton: {
    flex: 1,
    padding: 16,
    borderRadius: 8,
    backgroundColor: '#007AFF',
    alignItems: 'center',
  },
  disabledButton: {
    opacity: 0.6,
  },
  saveButtonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '600',
  },
});