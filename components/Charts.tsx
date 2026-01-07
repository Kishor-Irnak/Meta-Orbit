import React from 'react';
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  BarChart,
  Bar,
  Legend,
  PieChart,
  Pie,
  Cell
} from 'recharts';
import { ChartDataPoint, AudienceDemographic, AttributionModelData } from '../types';
import { useAppContext } from '../context/AppContext';

interface ChartProps {
  data: any[];
}

export const SpendVsRevenueChart: React.FC<ChartProps> = ({ data }) => {
  const { theme, currency } = useAppContext();
  const isDark = theme === 'dark';
  const gridColor = isDark ? '#374151' : '#E5E7EB';
  const textColor = isDark ? '#9CA3AF' : '#6B7280';
  const tooltipBg = isDark ? '#1F2937' : '#fff';
  const tooltipBorder = isDark ? '#374151' : '#E5E7EB';

  const formatCurrencyAxis = (val: number) => {
     return new Intl.NumberFormat('en-US', { style: 'currency', currency, maximumFractionDigits: 0 }).format(val);
  }

  return (
    <div className="h-full w-full">
      <ResponsiveContainer width="100%" height="100%">
        <LineChart data={data} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
          <CartesianGrid strokeDasharray="3 3" vertical={false} stroke={gridColor} />
          <XAxis 
            dataKey="date" 
            axisLine={false} 
            tickLine={false} 
            tick={{ fill: textColor, fontSize: 12 }} 
            dy={10}
          />
          <YAxis 
            yAxisId="left" 
            orientation="left" 
            axisLine={false} 
            tickLine={false} 
            tick={{ fill: textColor, fontSize: 12 }}
            tickFormatter={formatCurrencyAxis}
          />
          <YAxis 
            yAxisId="right" 
            orientation="right" 
            axisLine={false} 
            tickLine={false} 
            tick={{ fill: textColor, fontSize: 12 }}
            tickFormatter={formatCurrencyAxis}
          />
          <Tooltip 
            contentStyle={{ backgroundColor: tooltipBg, borderRadius: '8px', border: `1px solid ${tooltipBorder}`, boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
            itemStyle={{ fontSize: '12px', fontWeight: 500, color: isDark ? '#fff' : '#000' }}
          />
          <Legend wrapperStyle={{ paddingTop: '20px' }} />
          <Line 
            yAxisId="left"
            type="monotone" 
            dataKey="spend" 
            name="Ad Spend" 
            stroke="#9333EA" 
            strokeWidth={2} 
            dot={false}
            activeDot={{ r: 4, strokeWidth: 0 }}
          />
          <Line 
            yAxisId="right"
            type="monotone" 
            dataKey="revenue" 
            name="Revenue" 
            stroke="#10B981" 
            strokeWidth={2} 
            dot={false}
            activeDot={{ r: 4, strokeWidth: 0 }}
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
};

export const ROASTrendChart: React.FC<ChartProps> = ({ data }) => {
  const { theme } = useAppContext();
  const isDark = theme === 'dark';
  const gridColor = isDark ? '#374151' : '#E5E7EB';
  const textColor = isDark ? '#9CA3AF' : '#6B7280';
  const tooltipBg = isDark ? '#1F2937' : '#fff';
  const tooltipBorder = isDark ? '#374151' : '#E5E7EB';

  return (
    <div className="h-full w-full">
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={data} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
          <CartesianGrid strokeDasharray="3 3" vertical={false} stroke={gridColor} />
          <XAxis 
            dataKey="date" 
            axisLine={false} 
            tickLine={false} 
            tick={{ fill: textColor, fontSize: 12 }} 
            dy={10}
          />
          <YAxis 
            axisLine={false} 
            tickLine={false} 
            tick={{ fill: textColor, fontSize: 12 }}
          />
          <Tooltip 
             cursor={{ fill: isDark ? '#374151' : '#F3F4F6' }}
             contentStyle={{ backgroundColor: tooltipBg, borderRadius: '8px', border: `1px solid ${tooltipBorder}`, boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
             itemStyle={{ color: isDark ? '#fff' : '#000' }}
          />
          <Bar 
            dataKey="roas" 
            name="ROAS" 
            fill="#3B82F6" 
            radius={[4, 4, 0, 0]} 
            barSize={40}
          />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
};

export const DonutChart: React.FC<ChartProps> = ({ data }) => {
  const { theme } = useAppContext();
  const isDark = theme === 'dark';
  const tooltipBg = isDark ? '#1F2937' : '#fff';
  const tooltipBorder = isDark ? '#374151' : '#E5E7EB';

  return (
    <div className="h-full w-full">
      <ResponsiveContainer width="100%" height="100%">
        <PieChart>
          <Pie
            data={data}
            innerRadius={60}
            outerRadius={80}
            paddingAngle={5}
            dataKey="value"
          >
            {data.map((entry, index) => (
              <Cell key={`cell-${index}`} fill={entry.fill} stroke={isDark ? '#1F2937' : '#fff'} />
            ))}
          </Pie>
          <Tooltip 
             contentStyle={{ backgroundColor: tooltipBg, borderRadius: '8px', border: `1px solid ${tooltipBorder}` }}
             itemStyle={{ color: isDark ? '#fff' : '#000' }}
          />
          <Legend verticalAlign="bottom" height={36}/>
        </PieChart>
      </ResponsiveContainer>
    </div>
  );
};

export const SimpleBarChart: React.FC<ChartProps> = ({ data }) => {
  const { theme } = useAppContext();
  const isDark = theme === 'dark';
  const gridColor = isDark ? '#374151' : '#E5E7EB';
  const textColor = isDark ? '#9CA3AF' : '#6B7280';
  const tooltipBg = isDark ? '#1F2937' : '#fff';
  const tooltipBorder = isDark ? '#374151' : '#E5E7EB';

  return (
    <div className="h-full w-full">
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={data} layout="vertical" margin={{ top: 5, right: 30, left: 20, bottom: 5 }}>
           <CartesianGrid strokeDasharray="3 3" horizontal={false} stroke={gridColor} />
          <XAxis type="number" hide />
          <YAxis 
            dataKey="label" 
            type="category" 
            axisLine={false} 
            tickLine={false}
            tick={{ fill: textColor, fontSize: 12 }}
            width={50}
          />
          <Tooltip 
            cursor={{ fill: 'transparent' }}
            contentStyle={{ backgroundColor: tooltipBg, borderRadius: '8px', border: `1px solid ${tooltipBorder}` }}
            itemStyle={{ color: isDark ? '#fff' : '#000' }}
          />
          <Bar dataKey="value" fill="#9333EA" radius={[0, 4, 4, 0]} barSize={20} />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
};

export const FunnelBarChart: React.FC<ChartProps> = ({ data }) => {
  const { theme } = useAppContext();
  const isDark = theme === 'dark';
  const gridColor = isDark ? '#374151' : '#E5E7EB';
  const textColor = isDark ? '#9CA3AF' : '#6B7280';
  const tooltipBg = isDark ? '#1F2937' : '#fff';
  const tooltipBorder = isDark ? '#374151' : '#E5E7EB';

  return (
    <div className="h-full w-full">
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={data} layout="horizontal" margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
           <CartesianGrid strokeDasharray="3 3" vertical={false} stroke={gridColor} />
          <XAxis 
            dataKey="name" 
            axisLine={false} 
            tickLine={false}
            tick={{ fill: textColor, fontSize: 11 }}
            dy={10}
          />
          <YAxis hide />
          <Tooltip 
             cursor={{ fill: isDark ? '#374151' : '#F3F4F6' }}
             contentStyle={{ backgroundColor: tooltipBg, borderRadius: '8px', border: `1px solid ${tooltipBorder}` }}
             itemStyle={{ color: isDark ? '#fff' : '#000' }}
          />
          <Bar dataKey="count" fill="#3B82F6" radius={[4, 4, 0, 0]} barSize={50} label={{ position: 'top', fill: textColor, fontSize: 12 }} />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
};

export const AttributionBarChart: React.FC<ChartProps> = ({ data }) => {
  const { theme } = useAppContext();
  const isDark = theme === 'dark';
  const gridColor = isDark ? '#374151' : '#E5E7EB';
  const textColor = isDark ? '#9CA3AF' : '#6B7280';
  const tooltipBg = isDark ? '#1F2937' : '#fff';
  const tooltipBorder = isDark ? '#374151' : '#E5E7EB';

  return (
    <div className="h-full w-full">
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={data} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
          <CartesianGrid strokeDasharray="3 3" vertical={false} stroke={gridColor} />
          <XAxis dataKey="campaign" axisLine={false} tickLine={false} tick={{ fill: textColor, fontSize: 12 }} dy={10} />
          <YAxis axisLine={false} tickLine={false} tick={{ fill: textColor, fontSize: 12 }} />
          <Tooltip 
            contentStyle={{ backgroundColor: tooltipBg, borderRadius: '8px', border: `1px solid ${tooltipBorder}` }} 
            itemStyle={{ color: isDark ? '#fff' : '#000' }}
          />
          <Legend wrapperStyle={{ paddingTop: '20px' }} />
          <Bar dataKey="lastClick" name="Last Click" fill="#9333EA" radius={[4, 4, 0, 0]} />
          <Bar dataKey="firstTouch" name="First Touch" fill="#3B82F6" radius={[4, 4, 0, 0]} />
          <Bar dataKey="dataDriven" name="Data Driven" fill="#10B981" radius={[4, 4, 0, 0]} />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
};