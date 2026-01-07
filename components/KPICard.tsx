import React from 'react';
import { ArrowUpRight, ArrowDownRight, Minus } from 'lucide-react';
import { MetricCardProps } from '../types';

const KPICard: React.FC<MetricCardProps> = ({ title, value, change, isCurrency, trend = 'neutral', icon: Icon }) => {
  return (
    <div className="premium-kpi-card flex flex-col justify-between h-full">
      <div className="flex justify-between items-start mb-4">
        <div className="flex gap-3 items-center">
            {Icon && (
                <div className="kpi-icon-box">
                    <Icon size={18} />
                </div>
            )}
            <h3 className="text-sm font-medium text-secondary">{title}</h3>
        </div>
        
        {trend === 'up' && <div className="p-1 bg-green-500/10 rounded text-green-500"><ArrowUpRight size={14} /></div>}
        {trend === 'down' && <div className="p-1 bg-red-500/10 rounded text-red-500"><ArrowDownRight size={14} /></div>}
        {trend === 'neutral' && <div className="p-1 bg-gray-500/10 rounded text-gray-500"><Minus size={14} /></div>}
      </div>
      
      <div>
        <div className="flex items-baseline gap-3">
            <span className="text-2xl font-bold text-primary tracking-tight">{value}</span>
        </div>
        <div className="flex items-center gap-2 mt-1">
            <span className={`text-xs font-medium ${change > 0 ? 'text-green-500' : change < 0 ? 'text-red-500' : 'text-gray-500'}`}>
            {change > 0 ? '+' : ''}{change}%
            </span>
            <span className="text-xs text-muted">
                vs previous period
            </span>
        </div>
      </div>
    </div>
  );
};

export default KPICard;