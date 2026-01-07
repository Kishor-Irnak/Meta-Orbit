import React from 'react';
import KPICard from '../components/KPICard';
import { AttributionBarChart } from '../components/Charts';
import { MOCK_ATTRIBUTION_DATA } from '../constants';
import { GitMerge } from 'lucide-react';

const Attribution: React.FC = () => {
  return (
    <div className="space-y-6">
       <div className="flex justify-between items-end">
        <div>
           <h2 className="text-2xl font-bold text-primary">Attribution Models</h2>
           <p className="text-secondary mt-1">Compare how different attribution models impact campaign credit.</p>
        </div>
      </div>

       <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <KPICard 
          title="Last Click Conv." 
          value="670" 
          change={0} 
          trend="neutral"
          icon={GitMerge}
        />
        <KPICard 
          title="First Touch Conv." 
          value="530" 
          change={-2} 
          trend="down"
          icon={GitMerge}
        />
        <KPICard 
          title="Data Driven Conv." 
          value="645" 
          change={5} 
          trend="up"
          icon={GitMerge}
        />
      </div>

       <div className="dashboard-card">
            <h3 className="text-lg font-semibold text-primary mb-6">Model Comparison by Campaign</h3>
            <div className="h-96">
                <AttributionBarChart data={MOCK_ATTRIBUTION_DATA} />
            </div>
      </div>

       <div className="dashboard-card overflow-hidden !p-0">
        <div className="px-6 py-4 border-b border-[var(--border-subtle)]">
           <h3 className="text-lg font-semibold text-primary">Attribution Breakdown</h3>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm text-left">
            <thead className="text-xs text-muted uppercase bg-[var(--border-subtle)] border-b border-[var(--border-subtle)]">
              <tr>
                <th className="px-6 py-3 font-medium">Campaign</th>
                <th className="px-6 py-3 font-medium text-right">Last Click</th>
                <th className="px-6 py-3 font-medium text-right">First Touch</th>
                <th className="px-6 py-3 font-medium text-right">Data Driven</th>
                <th className="px-6 py-3 font-medium text-right">Variance (LC vs DD)</th>
              </tr>
            </thead>
             <tbody className="divide-y divide-[var(--border-subtle)]">
              {MOCK_ATTRIBUTION_DATA.map((row, idx) => {
                 const variance = ((row.dataDriven - row.lastClick) / row.lastClick * 100).toFixed(1);
                 return (
                <tr key={idx} className="table-row-hover">
                  <td className="px-6 py-4 font-medium text-primary">{row.campaign}</td>
                  <td className="px-6 py-4 text-right text-secondary">{row.lastClick}</td>
                  <td className="px-6 py-4 text-right text-secondary">{row.firstTouch}</td>
                  <td className="px-6 py-4 text-right text-brand-500 font-medium">{row.dataDriven}</td>
                   <td className="px-6 py-4 text-right">
                    <span className={`text-xs px-2 py-1 rounded ${Number(variance) > 0 ? 'bg-green-500/10 text-green-500' : 'bg-red-500/10 text-red-500'}`}>
                      {Number(variance) > 0 ? '+' : ''}{variance}%
                    </span>
                  </td>
                </tr>
              )})}
            </tbody>
          </table>
         </div>
      </div>
    </div>
  );
};

export default Attribution;