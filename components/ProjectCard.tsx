
import React from 'react';
import type { FirebaseProject } from '../types';
import { MetricChart } from './MetricChart';
import { Icon } from './Icon';

const formatNumber = (num: number): string => {
    if (num >= 1000000) {
        return (num / 1000000).toFixed(1) + 'M';
    }
    if (num >= 1000) {
        return (num / 1000).toFixed(1) + 'K';
    }
    return num.toString();
};

const TrendIndicator: React.FC<{ trend: 'up' | 'down' | 'stable', change: number }> = ({ trend, change }) => {
    const color = trend === 'up' ? 'text-green-400' : trend === 'down' ? 'text-red-400' : 'text-gray-400';
    const icon = trend === 'up' ? 'trendUp' : trend === 'down' ? 'trendDown' : 'minus';
    
    return (
        <span className={`flex items-center text-sm font-medium ${color}`}>
            <Icon name={icon} className="w-4 h-4 mr-1" />
            {change}%
        </span>
    );
};


export const ProjectCard: React.FC<{ project: FirebaseProject }> = ({ project }) => {
  const { name, id, region, metrics } = project;
  const storagePercentage = (metrics.storage.value / metrics.storage.limit) * 100;

  return (
    <div className="bg-firebase-card rounded-xl shadow-lg p-5 flex flex-col justify-between hover:scale-[1.02] hover:shadow-2xl transition-all duration-300 border border-firebase-border">
      <div>
        <div className="flex justify-between items-start mb-4">
            <div>
                <h3 className="text-lg font-bold text-white truncate">{name}</h3>
                <p className="text-xs text-firebase-text-secondary">{id}</p>
            </div>
            <span className="text-xs bg-firebase-dark text-firebase-text-secondary px-2 py-1 rounded-full">{region}</span>
        </div>
        
        <div className="space-y-3 text-sm mb-5">
            <div className="flex justify-between items-center">
                <span className="text-firebase-text-secondary">Active Users</span>
                <div className="flex items-center space-x-2">
                    <span className="font-semibold text-white">{formatNumber(metrics.activeUsers.value)}</span>
                    <TrendIndicator trend={metrics.activeUsers.trend} change={metrics.activeUsers.change} />
                </div>
            </div>
            <div className="flex justify-between items-center">
                <span className="text-firebase-text-secondary">DB Reads</span>
                <span className="font-semibold text-white">{formatNumber(metrics.databaseReads.value)}</span>
            </div>
             <div className="w-full">
                <div className="flex justify-between items-center mb-1">
                    <span className="text-firebase-text-secondary">Storage</span>
                    <span className="font-semibold text-white">{metrics.storage.value} GB</span>
                </div>
                <div className="w-full bg-firebase-dark rounded-full h-2">
                    <div className="bg-firebase-blue h-2 rounded-full" style={{ width: `${storagePercentage}%` }}></div>
                </div>
            </div>
        </div>
      </div>
      
      <div className="h-24 -ml-5 -mr-1 -mb-2">
        <MetricChart data={metrics.userGrowth} />
      </div>
    </div>
  );
};
