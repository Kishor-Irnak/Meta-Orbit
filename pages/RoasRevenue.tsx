import React from 'react';
import KPICard from '../components/KPICard';
import { SpendVsRevenueChart, ROASTrendChart } from '../components/Charts';
import { CHART_DATA, MOCK_CAMPAIGNS } from '../constants';
import { useAppContext } from '../context/AppContext';
import { DollarSign, TrendingUp, BarChart2 } from 'lucide-react';

const RoasRevenue: React.FC = () => {
    const { formatCurrency } = useAppContext();
    const totalSpend = MOCK_CAMPAIGNS.reduce((acc, c) => acc + c.spend, 0);
    const totalRevenue = MOCK_CAMPAIGNS.reduce((acc, c) => acc + c.revenue, 0);
    const avgRoas = totalRevenue / totalSpend;

  return (
    <div className="space-y-6">
       <div className="flex justify-between items-end">
        <div>
           <h2 className="text-2xl font-bold text-primary">ROAS & Revenue</h2>
           <p className="text-secondary mt-1">Deep dive into profitability and return on ad spend.</p>
        </div>
      </div>

       <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <KPICard 
          title="Total Revenue" 
          value={formatCurrency(totalRevenue)} 
          change={24.2} 
          trend="up"
          icon={DollarSign}
        />
        <KPICard 
          title="Total Spend" 
          value={formatCurrency(totalSpend)} 
          change={12.5} 
          trend="up"
          icon={TrendingUp} 
        />
        <KPICard 
          title="Overall ROAS" 
          value={`${avgRoas.toFixed(2)}x`} 
          change={8.1} 
          trend="up" 
          icon={BarChart2}
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
         <div className="dashboard-card">
            <h3 className="text-lg font-semibold text-primary mb-6">Revenue vs Spend</h3>
            <div className="h-72">
                <SpendVsRevenueChart data={CHART_DATA} />
            </div>
         </div>
         <div className="dashboard-card">
            <h3 className="text-lg font-semibold text-primary mb-6">Daily ROAS</h3>
            <div className="h-72">
                <ROASTrendChart data={CHART_DATA} />
            </div>
         </div>
      </div>

      <div className="dashboard-card overflow-hidden !p-0">
        <div className="px-6 py-4 border-b border-[var(--border-subtle)]">
          <h3 className="text-lg font-semibold text-primary">Campaign Profitability</h3>
        </div>
         <div className="overflow-x-auto">
          <table className="w-full text-sm text-left">
            <thead className="text-xs text-muted uppercase bg-[var(--border-subtle)] border-b border-[var(--border-subtle)]">
              <tr>
                <th className="px-6 py-3 font-medium">Campaign</th>
                <th className="px-6 py-3 font-medium text-right">Revenue</th>
                <th className="px-6 py-3 font-medium text-right">Spend</th>
                <th className="px-6 py-3 font-medium text-right">ROAS</th>
                <th className="px-6 py-3 font-medium text-right">Profit (Est)</th>
              </tr>
            </thead>
             <tbody className="divide-y divide-[var(--border-subtle)]">
              {MOCK_CAMPAIGNS.map((c) => (
                <tr key={c.id} className="table-row-hover">
                  <td className="px-6 py-4 font-medium text-primary">{c.name}</td>
                  <td className="px-6 py-4 text-right text-secondary">{formatCurrency(c.revenue)}</td>
                  <td className="px-6 py-4 text-right text-secondary">{formatCurrency(c.spend)}</td>
                   <td className="px-6 py-4 text-right">
                    <span className={`font-medium ${c.roas >= 3 ? 'text-green-500' : c.roas >= 1.5 ? 'text-yellow-500' : 'text-red-500'}`}>
                      {c.roas.toFixed(2)}x
                    </span>
                  </td>
                  <td className="px-6 py-4 text-right text-green-500 font-medium">
                    {formatCurrency(c.revenue - c.spend)}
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

export default RoasRevenue;