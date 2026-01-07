import React from 'react';
import KPICard from '../components/KPICard';
import { FunnelBarChart } from '../components/Charts';
import { MOCK_FUNNEL_DATA } from '../constants';
import { Activity } from 'lucide-react';

const PixelEvents: React.FC = () => {
  return (
    <div className="space-y-6">
      <div className="flex justify-between items-end">
        <div>
          <h2 className="text-2xl font-bold text-primary">Pixel Events & Funnel</h2>
          <p className="text-secondary mt-1">Track event firing health and conversion funnel drop-offs.</p>
        </div>
        <div className="flex items-center gap-2 text-sm text-green-500 bg-green-500/10 px-3 py-1 rounded-full font-medium">
           <span className="w-2 h-2 rounded-full bg-green-500"></span> Pixel Active
        </div>
      </div>

       {/* Top Level Event Metrics */}
       <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {MOCK_FUNNEL_DATA.map((event) => (
           <KPICard 
            key={event.name}
            title={event.name} 
            value={event.count.toLocaleString()} 
            change={Math.floor(Math.random() * 20) - 5} 
            trend="up"
            icon={Activity} 
          />
        ))}
      </div>

      {/* Funnel Chart */}
      <div className="dashboard-card">
          <h3 className="text-lg font-semibold text-primary mb-6">Conversion Funnel</h3>
          <div className="h-80">
            <FunnelBarChart data={MOCK_FUNNEL_DATA} />
          </div>
      </div>

      {/* Events Table */}
      <div className="dashboard-card overflow-hidden !p-0">
        <div className="px-6 py-4 border-b border-[var(--border-subtle)]">
           <h3 className="text-lg font-semibold text-primary">Event Configuration Status</h3>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm text-left">
            <thead className="text-xs text-muted uppercase bg-[var(--border-subtle)] border-b border-[var(--border-subtle)]">
              <tr>
                <th className="px-6 py-3 font-medium">Event Name</th>
                <th className="px-6 py-3 font-medium text-right">Volume (7d)</th>
                <th className="px-6 py-3 font-medium text-right">Step Conv. Rate</th>
                 <th className="px-6 py-3 font-medium text-right">Last Fired</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[var(--border-subtle)]">
              {MOCK_FUNNEL_DATA.map((event, idx) => (
                <tr key={idx} className="table-row-hover">
                  <td className="px-6 py-4 font-medium text-primary flex items-center gap-2">
                    {event.name}
                  </td>
                  <td className="px-6 py-4 text-right text-secondary">{event.count.toLocaleString()}</td>
                  <td className="px-6 py-4 text-right text-secondary">
                     {idx === 0 ? '-' : `${event.conversionRate}%`}
                  </td>
                  <td className="px-6 py-4 text-right text-muted text-xs">
                     {event.lastFired}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default PixelEvents;