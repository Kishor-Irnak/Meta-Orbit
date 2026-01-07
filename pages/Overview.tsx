import React from 'react';
import KPICard from '../components/KPICard';
import { SpendVsRevenueChart, ROASTrendChart } from '../components/Charts';
import { MOCK_CAMPAIGNS, CHART_DATA } from '../constants';
import { ArrowRight, DollarSign, TrendingUp, ShoppingBag, PieChart } from 'lucide-react';
import { useAppContext } from '../context/AppContext';

const Overview: React.FC = () => {
  const { formatCurrency } = useAppContext();
  // Calculate aggregate metrics
  const totalSpend = MOCK_CAMPAIGNS.reduce((acc, c) => acc + c.spend, 0);
  const totalRevenue = MOCK_CAMPAIGNS.reduce((acc, c) => acc + c.revenue, 0);
  const avgRoas = totalRevenue / totalSpend;

  return (
    <div className="space-y-6">
      {/* KPI Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <KPICard 
          title="Total Spend" 
          value={formatCurrency(totalSpend)} 
          change={12.5} 
          trend="up"
          icon={DollarSign} 
        />
        <KPICard 
          title="Total Revenue" 
          value={formatCurrency(totalRevenue)} 
          change={24.2} 
          trend="up"
          icon={TrendingUp}
        />
        <KPICard 
          title="ROAS" 
          value={avgRoas.toFixed(2)} 
          change={8.1} 
          trend="up"
          icon={PieChart}
        />
         <KPICard 
          title="Purchases" 
          value="1,710" 
          change={-2.4} 
          trend="down" 
          icon={ShoppingBag}
        />
      </div>

      {/* Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Main Chart: Spend vs Revenue */}
        <div className="dashboard-card lg:col-span-2">
          <div className="flex justify-between items-center mb-6">
            <h3 className="text-lg font-semibold text-primary">Spend vs. Revenue</h3>
          </div>
          <div className="h-72">
            <SpendVsRevenueChart data={CHART_DATA} />
          </div>
        </div>

        {/* Secondary Chart: ROAS Trend */}
        <div className="dashboard-card">
           <div className="flex justify-between items-center mb-6">
            <h3 className="text-lg font-semibold text-primary">ROAS Trend</h3>
          </div>
          <div className="h-72">
            <ROASTrendChart data={CHART_DATA} />
          </div>
        </div>
      </div>

      {/* Top Campaigns Table */}
      <div className="dashboard-card overflow-hidden !p-0">
        <div className="px-6 py-4 border-b border-[var(--border-subtle)] flex justify-between items-center">
          <h3 className="text-lg font-semibold text-primary">Top Campaigns</h3>
          <button className="text-sm text-brand-500 font-medium hover:text-brand-600 flex items-center gap-1">
            View All <ArrowRight size={14} />
          </button>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm text-left">
            <thead className="text-xs text-muted uppercase bg-[var(--border-subtle)] border-b border-[var(--border-subtle)]">
              <tr>
                <th className="px-6 py-3 font-medium">Campaign Name</th>
                <th className="px-6 py-3 font-medium">Status</th>
                <th className="px-6 py-3 font-medium text-right">Spend</th>
                <th className="px-6 py-3 font-medium text-right">Revenue</th>
                <th className="px-6 py-3 font-medium text-right">ROAS</th>
                <th className="px-6 py-3 font-medium text-right">CTR</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[var(--border-subtle)]">
              {MOCK_CAMPAIGNS.slice(0, 5).map((campaign) => (
                <tr key={campaign.id} className="table-row-hover cursor-pointer">
                  <td className="px-6 py-4 font-medium text-primary max-w-xs truncate">
                    {campaign.name}
                  </td>
                  <td className="px-6 py-4">
                    <span className={`
                      inline-flex items-center px-2 py-0.5 rounded text-xs font-medium
                      ${campaign.status === 'Active' ? 'bg-green-500/10 text-green-500' : 
                        campaign.status === 'Paused' ? 'bg-yellow-500/10 text-yellow-500' : 
                        'bg-gray-500/10 text-gray-500'}
                    `}>
                      {campaign.status}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-right text-secondary">
                    {formatCurrency(campaign.spend)}
                  </td>
                  <td className="px-6 py-4 text-right text-secondary">
                    {formatCurrency(campaign.revenue)}
                  </td>
                  <td className="px-6 py-4 text-right">
                    <span className={`font-medium ${campaign.roas >= 3 ? 'text-green-500' : campaign.roas >= 1.5 ? 'text-yellow-500' : 'text-red-500'}`}>
                      {campaign.roas.toFixed(2)}x
                    </span>
                  </td>
                  <td className="px-6 py-4 text-right text-secondary">
                    {campaign.ctr}%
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

export default Overview;