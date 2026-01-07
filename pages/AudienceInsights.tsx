import React from 'react';
import { MOCK_GENDER_DATA, MOCK_AGE_DATA, MOCK_LOCATION_DATA } from '../constants';
import { DonutChart, SimpleBarChart } from '../components/Charts';
import { useAppContext } from '../context/AppContext';

const AudienceInsights: React.FC = () => {
  const { formatCurrency } = useAppContext();

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-end">
        <div>
          <h2 className="text-2xl font-bold text-primary">Audience Insights</h2>
          <p className="text-secondary mt-1">Demographic and geographic breakdown of your ad performance.</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Gender Distribution */}
        <div className="dashboard-card">
          <h3 className="text-lg font-semibold text-primary mb-4">Gender Distribution</h3>
          <div className="h-64">
            <DonutChart data={MOCK_GENDER_DATA} />
          </div>
        </div>

        {/* Age Distribution */}
        <div className="dashboard-card">
          <h3 className="text-lg font-semibold text-primary mb-4">Age Distribution</h3>
           <div className="h-64">
            <SimpleBarChart data={MOCK_AGE_DATA} />
          </div>
        </div>
      </div>

      {/* Top Locations Table */}
      <div className="dashboard-card overflow-hidden !p-0">
        <div className="px-6 py-4 border-b border-[var(--border-subtle)]">
          <h3 className="text-lg font-semibold text-primary">Top Locations by Spend</h3>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm text-left">
            <thead className="text-xs text-muted uppercase bg-[var(--border-subtle)] border-b border-[var(--border-subtle)]">
              <tr>
                <th className="px-6 py-3 font-medium">Location</th>
                <th className="px-6 py-3 font-medium text-right">Spend</th>
                <th className="px-6 py-3 font-medium text-right">Purchases</th>
                <th className="px-6 py-3 font-medium text-right">ROAS</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[var(--border-subtle)]">
              {MOCK_LOCATION_DATA.map((loc, idx) => (
                <tr key={idx} className="table-row-hover">
                  <td className="px-6 py-4 font-medium text-primary">{loc.region}</td>
                  <td className="px-6 py-4 text-right text-secondary">{formatCurrency(loc.spend)}</td>
                  <td className="px-6 py-4 text-right text-secondary">{loc.purchases}</td>
                   <td className="px-6 py-4 text-right">
                    <span className={`font-medium ${loc.roas >= 3 ? 'text-green-500' : 'text-secondary'}`}>
                      {loc.roas}x
                    </span>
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

export default AudienceInsights;