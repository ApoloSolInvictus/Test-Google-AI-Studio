
import React from 'react';
import { AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts';
import type { MetricDataPoint } from '../types';

interface MetricChartProps {
  data: MetricDataPoint[];
}

const CustomTooltip: React.FC<any> = ({ active, payload, label }) => {
  if (active && payload && payload.length) {
    return (
      <div className="bg-firebase-dark p-2 border border-firebase-border rounded-md shadow-lg">
        <p className="text-sm text-firebase-text-secondary">{`${label}`}</p>
        <p className="text-base font-bold text-firebase-orange">{`${payload[0].value.toLocaleString()} users`}</p>
      </div>
    );
  }

  return null;
};

export const MetricChart: React.FC<MetricChartProps> = ({ data }) => {
  return (
    <ResponsiveContainer width="100%" height="100%">
      <AreaChart
        data={data}
        margin={{
          top: 5,
          right: 0,
          left: 0,
          bottom: 5,
        }}
      >
        <defs>
            <linearGradient id="colorUv" x1="0" y1="0" x2="0" y2="1">
            <stop offset="5%" stopColor="#FFCA28" stopOpacity={0.6}/>
            <stop offset="95%" stopColor="#FFCA28" stopOpacity={0}/>
            </linearGradient>
        </defs>
        <Tooltip content={<CustomTooltip />} cursor={{ stroke: '#FFCA28', strokeWidth: 1, strokeDasharray: '3 3' }}/>
        <Area type="monotone" dataKey="value" stroke="#FFCA28" strokeWidth={2} fillOpacity={1} fill="url(#colorUv)" />
        <XAxis dataKey="date" hide={true} />
        <YAxis hide={true} domain={['dataMin - 100', 'dataMax + 100']} />
      </AreaChart>
    </ResponsiveContainer>
  );
};
