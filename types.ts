
export interface MetricDataPoint {
  date: string;
  value: number;
}

export interface ProjectMetrics {
  activeUsers: {
    value: number;
    trend: 'up' | 'down' | 'stable';
    change: number;
  };
  storage: {
    value: number; // in GB
    limit: number;
  };
  databaseReads: {
    value: number;
    change: number;
  };
  userGrowth: MetricDataPoint[];
}

export interface FirebaseProject {
  id: string;
  name: string;
  region: string;
  createdAt: string;
  metrics: ProjectMetrics;
}
