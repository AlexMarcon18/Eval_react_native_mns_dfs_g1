import { ThemedText } from '@/components/ThemedText';
import { ThemedView } from '@/components/ThemedView';
import { IconSymbol } from '@/components/ui/IconSymbol';
import { router } from 'expo-router';
import React, { useCallback, useEffect, useState } from 'react';
import { Alert, FlatList, StyleSheet, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { StorageService } from '../../services/StorageService';
import { Obstacle, OBSTACLE_TYPES } from '../../types/Obstacle';

export default function ObstaclesScreen() {
  const [obstacles, setObstacles] = useState<Obstacle[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  const loadObstacles = useCallback(async () => {
    try {
      setIsLoading(true);
      const loadedObstacles = await StorageService.getObstacles();
      setObstacles(loadedObstacles);
    } catch (error) {
      console.error('Erreur lors du chargement des obstacles:', error);
      Alert.alert('Erreur', 'Impossible de charger les obstacles');
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    loadObstacles();
  }, [loadObstacles]);

  const handleDeleteObstacle = useCallback(async (obstacleId: string) => {
    Alert.alert(
      'Supprimer l\'obstacle',
      'Êtes-vous sûr de vouloir supprimer cet obstacle ?',
      [
        { text: 'Annuler', style: 'cancel' },
        {
          text: 'Supprimer',
          style: 'destructive',
          onPress: async () => {
            try {
              await StorageService.removeObstacle(obstacleId);
              await loadObstacles();
            } catch (error) {
              Alert.alert('Erreur', 'Impossible de supprimer l\'obstacle');
            }
          },
        },
      ]
    );
  }, [loadObstacles]);

  const handleAddObstacle = useCallback(() => {
    router.push('/add-obstacle');
  }, []);

  const renderObstacle = useCallback(({ item }: { item: Obstacle }) => (
    <ThemedView style={styles.obstacleItem}>
      <ThemedView style={styles.obstacleHeader}>
        <ThemedView style={styles.obstacleInfo}>
          <ThemedText type="subtitle" style={styles.obstacleType}>
            {OBSTACLE_TYPES[item.type]}
          </ThemedText>
          <ThemedText style={styles.obstacleDescription}>
            {item.description}
          </ThemedText>
          {(item.latitude && item.longitude) && (
            <ThemedText style={styles.coordinates}>
              📍 {item.latitude.toFixed(6)}, {item.longitude.toFixed(6)}
            </ThemedText>
          )}
          <ThemedText style={styles.date}>
            Créé le {new Date(item.createdAt).toLocaleDateString('fr-FR')}
          </ThemedText>
        </ThemedView>
        <TouchableOpacity
          style={styles.deleteButton}
          onPress={() => handleDeleteObstacle(item.id)}
        >
          <IconSymbol size={24} name="trash.fill" color="#FF3B30" />
        </TouchableOpacity>
      </ThemedView>
    </ThemedView>
  ), [handleDeleteObstacle]);

  const renderEmptyState = () => (
    <ThemedView style={styles.emptyState}>
      <IconSymbol size={64} name="exclamationmark.triangle" color="#999" />
      <ThemedText style={styles.emptyText}>Aucun obstacle enregistré</ThemedText>
      <ThemedText style={styles.emptySubtext}>
        Appuyez sur le bouton + pour ajouter votre premier obstacle
      </ThemedText>
    </ThemedView>
  );

  return (
    <SafeAreaView style={styles.container}>
      <ThemedView style={styles.header}>
        <ThemedText type="title">Obstacles du Parcours</ThemedText>
        <ThemedText style={styles.headerSubtitle}>
          Liste des obstacles à rencontrer pendant le transport
        </ThemedText>
      </ThemedView>

      <FlatList
        data={obstacles}
        renderItem={renderObstacle}
        keyExtractor={(item) => item.id}
        style={styles.list}
        showsVerticalScrollIndicator={false}
        ListEmptyComponent={renderEmptyState}
        refreshing={isLoading}
        onRefresh={loadObstacles}
      />

      <TouchableOpacity style={styles.addButton} onPress={handleAddObstacle}>
        <IconSymbol size={28} name="plus" color="#FFFFFF" />
      </TouchableOpacity>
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
  obstacleItem: {
    padding: 16,
    marginVertical: 6,
    borderRadius: 12,
    backgroundColor: '#FFFFFF',
    borderLeftWidth: 4,
    borderLeftColor: '#FF3B30',
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  obstacleHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
  },
  obstacleInfo: {
    flex: 1,
    marginRight: 16,
  },
  obstacleType: {
    marginBottom: 4,
    color: '#FF3B30',
  },
  obstacleDescription: {
    marginBottom: 8,
    fontSize: 16,
  },
  coordinates: {
    fontSize: 12,
    opacity: 0.7,
    marginBottom: 4,
  },
  date: {
    fontSize: 12,
    opacity: 0.5,
  },
  deleteButton: {
    padding: 8,
    borderRadius: 8,
    backgroundColor: 'rgba(255, 59, 48, 0.1)',
  },
  addButton: {
    position: 'absolute',
    right: 20,
    bottom: 100,
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: '#007AFF',
    justifyContent: 'center',
    alignItems: 'center',
    elevation: 8,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
  },
  emptyState: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingVertical: 60,
  },
  emptyText: {
    fontSize: 18,
    fontWeight: '600',
    marginTop: 16,
    marginBottom: 8,
  },
  emptySubtext: {
    fontSize: 14,
    opacity: 0.7,
    textAlign: 'center',
    paddingHorizontal: 40,
  },
});