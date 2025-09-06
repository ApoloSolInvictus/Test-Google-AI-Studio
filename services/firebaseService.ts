
import type { FirebaseProject } from '../types';

const generateUserGrowthData = (base: number, days: number): { date: string; value: number }[] => {
  const data = [];
  let currentValue = base;
  for (let i = days - 1; i >= 0; i--) {
    const date = new Date();
    date.setDate(date.getDate() - i);
    data.push({
      date: date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' }),
      value: Math.round(currentValue),
    });
    currentValue += (Math.random() - 0.45) * (base / 10);
    if (currentValue < 0) currentValue = 0;
  }
  return data;
};

const mockProjects: FirebaseProject[] = [
  {
    id: 'prod-ecomm-platform',
    name: 'E-Commerce Platform',
    region: 'us-central1',
    createdAt: '2023-01-15',
    metrics: {
      activeUsers: { value: 12580, trend: 'up', change: 5.2 },
      storage: { value: 78.5, limit: 100 },
      databaseReads: { value: 1200000, change: 12.1 },
      userGrowth: generateUserGrowthData(11000, 30),
    },
  },
  {
    id: 'dev-social-app',
    name: 'Social Media App',
    region: 'europe-west1',
    createdAt: '2023-03-22',
    metrics: {
      activeUsers: { value: 4500, trend: 'up', change: 8.9 },
      storage: { value: 32.1, limit: 50 },
      databaseReads: { value: 750000, change: 15.3 },
      userGrowth: generateUserGrowthData(4000, 30),
    },
  },
  {
    id: 'staging-analytics-tool',
    name: 'Analytics Dashboard',
    region: 'asia-east1',
    createdAt: '2022-11-05',
    metrics: {
      activeUsers: { value: 750, trend: 'down', change: -1.5 },
      storage: { value: 15.8, limit: 20 },
      databaseReads: { value: 98000, change: -2.4 },
      userGrowth: generateUserGrowthData(800, 30),
    },
  },
  {
    id: 'legacy-blog-service',
    name: 'Legacy Blog Service',
    region: 'us-east1',
    createdAt: '2021-06-10',
    metrics: {
      activeUsers: { value: 15200, trend: 'stable', change: 0.2 },
      storage: { value: 95.2, limit: 100 },
      databaseReads: { value: 2100000, change: 0.8 },
      userGrowth: generateUserGrowthData(15000, 30),
    },
  },
];

export const getProjects = (): Promise<FirebaseProject[]> => {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve(mockProjects);
    }, 1500); // Simulate network delay
  });
};
