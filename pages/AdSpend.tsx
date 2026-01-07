import React, { useState } from 'react';
import { MOCK_CAMPAIGNS } from '../constants';
import { Play, Pause, Edit2, Copy, Trash2 } from 'lucide-react';
import { Campaign } from '../types';
import { useAppContext } from '../context/AppContext';

const AdSpend: React.FC = () => {
  const { formatCurrency, currency } = useAppContext();
  const [campaigns, setCampaigns] = useState<Campaign[]>(MOCK_CAMPAIGNS);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editBudgetVal, setEditBudgetVal] = useState<number>(0);

  const toggleStatus = (id: string) => {
    setCampaigns(prev => prev.map(c => {
      if (c.id === id) {
        return { ...c, status: c.status === 'Active' ? 'Paused' : 'Active' };
      }
      return c;
    }));
  };

  const startEdit = (c: Campaign) => {
    setEditingId(c.id);
    setEditBudgetVal(c.budget);
  };

  const saveEdit = (id: string) => {
    setCampaigns(prev => prev.map(c => c.id === id ? { ...c, budget: editBudgetVal } : c));
    setEditingId(null);
  };
  
  const getSymbol = () => {
    if (currency === 'EUR') return '€';
    if (currency === 'GBP') return '£';
    if (currency === 'INR') return '₹';
    return '$';
  }

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-end">
        <div>
           <h2 className="text-2xl font-bold text-primary">Campaign Management</h2>
           <p className="text-secondary mt-1">Manage budgets and status across all active campaigns.</p>
        </div>
      </div>

      <div className="dashboard-card overflow-hidden !p-0">
        <div className="overflow-x-auto">
          <table className="w-full text-sm text-left">
            <thead className="text-xs text-muted uppercase bg-[var(--border-subtle)] border-b border-[var(--border-subtle)]">
              <tr>
                <th className="px-6 py-4 font-medium">Campaign</th>
                <th className="px-6 py-4 font-medium">Status</th>
                <th className="px-6 py-4 font-medium w-48">Daily Budget</th>
                <th className="px-6 py-4 font-medium text-right">Spend (Period)</th>
                <th className="px-6 py-4 font-medium text-right">Purchases</th>
                <th className="px-6 py-4 font-medium text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[var(--border-subtle)]">
              {campaigns.map((campaign) => (
                <tr key={campaign.id} className="table-row-hover group">
                  <td className="px-6 py-4 font-medium text-primary">
                    <div className="flex flex-col">
                      <span>{campaign.name}</span>
                      <span className="text-xs text-muted font-normal">ID: {campaign.id}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <button 
                      onClick={() => toggleStatus(campaign.id)}
                      className={`
                        inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium transition-colors
                        ${campaign.status === 'Active' 
                          ? 'bg-green-500/10 text-green-500 hover:bg-green-500/20' 
                          : 'bg-yellow-500/10 text-yellow-500 hover:bg-yellow-500/20'}
                      `}
                    >
                      {campaign.status === 'Active' ? <Play size={10} fill="currentColor"/> : <Pause size={10} fill="currentColor" />}
                      {campaign.status}
                    </button>
                  </td>
                  <td className="px-6 py-4">
                    {editingId === campaign.id ? (
                      <div className="flex items-center gap-2">
                        <span className="text-secondary">{getSymbol()}</span>
                        <input 
                          type="number" 
                          value={editBudgetVal} 
                          onChange={(e) => setEditBudgetVal(Number(e.target.value))}
                          className="w-20 px-2 py-1 text-sm border border-[var(--border-highlight)] bg-[var(--bg-main)] text-primary rounded focus:outline-none focus:border-brand-500"
                          autoFocus
                        />
                        <button onClick={() => saveEdit(campaign.id)} className="text-xs bg-brand-500 text-white px-2 py-1 rounded">Save</button>
                      </div>
                    ) : (
                       <div className="flex items-center gap-2 text-secondary group-hover:text-primary">
                          <span>{formatCurrency(campaign.budget)}</span>
                          <button onClick={() => startEdit(campaign)} className="opacity-0 group-hover:opacity-100 p-1 text-muted hover:text-brand-500 transition-opacity">
                            <Edit2 size={14} />
                          </button>
                       </div>
                    )}
                  </td>
                  <td className="px-6 py-4 text-right text-secondary">
                    {formatCurrency(campaign.spend)}
                  </td>
                  <td className="px-6 py-4 text-right text-secondary">
                    {campaign.purchases}
                  </td>
                  <td className="px-6 py-4 text-right">
                    <div className="flex items-center justify-end gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                      <button className="p-1.5 text-muted hover:bg-[var(--bg-surface)] hover:text-primary rounded">
                        <Copy size={16} />
                      </button>
                       <button className="p-1.5 text-muted hover:bg-red-500/10 hover:text-red-500 rounded">
                        <Trash2 size={16} />
                      </button>
                    </div>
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

export default AdSpend;