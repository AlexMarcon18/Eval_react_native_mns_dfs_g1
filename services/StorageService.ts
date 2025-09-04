import AsyncStorage from '@react-native-async-storage/async-storage';
import { Obstacle } from '../types/Obstacle';

const OBSTACLES_KEY = '@transport_obstacles';

export class StorageService {
  static async getObstacles(): Promise<Obstacle[]> {
    try {
      const obstaclesJson = await AsyncStorage.getItem(OBSTACLES_KEY);
      return obstaclesJson ? JSON.parse(obstaclesJson) : [];
    } catch (error) {
      console.error('Erreur lors de la récupération des obstacles:', error);
      return [];
    }
  }

  static async saveObstacles(obstacles: Obstacle[]): Promise<void> {
    try {
      await AsyncStorage.setItem(OBSTACLES_KEY, JSON.stringify(obstacles));
    } catch (error) {
      console.error('Erreur lors de la sauvegarde des obstacles:', error);
      throw error;
    }
  }

  static async addObstacle(obstacle: Obstacle): Promise<void> {
    try {
      const obstacles = await this.getObstacles();
      obstacles.push(obstacle);
      await this.saveObstacles(obstacles);
    } catch (error) {
      console.error('Erreur lors de l\'ajout de l\'obstacle:', error);
      throw error;
    }
  }

  static async removeObstacle(obstacleId: string): Promise<void> {
    try {
      const obstacles = await this.getObstacles();
      const filteredObstacles = obstacles.filter(obstacle => obstacle.id !== obstacleId);
      await this.saveObstacles(filteredObstacles);
    } catch (error) {
      console.error('Erreur lors de la suppression de l\'obstacle:', error);
      throw error;
    }
  }
}