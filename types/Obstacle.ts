export interface Obstacle {
  id: string;
  description: string;
  type: 'feu_tricolore' | 'route_coupee' | 'personne_appeler' | 'voie_ferree' | 'autre';
  latitude?: number;
  longitude?: number;
  createdAt: string;
}

export const OBSTACLE_TYPES = {
  feu_tricolore: 'Feu tricolore à démonter',
  route_coupee: 'Route à couper',
  personne_appeler: 'Personne à appeler',
  voie_ferree: 'Voie ferrée à traverser',
  autre: 'Autre obstacle'
} as const;