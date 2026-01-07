import React from 'react';
import { ToggleLeft, ToggleRight, Check } from 'lucide-react';
import { useAppContext } from '../context/AppContext';
import { Currency } from '../types';

const Settings: React.FC = () => {
  const { theme, toggleTheme, currency, setCurrency } = useAppContext();

  return (
    <div className="max-w-3xl space-y-8">
       <div className="flex justify-between items-end border-b border-[var(--border-subtle)] pb-6">
        <div>
           <h2 className="text-2xl font-bold text-primary">Settings</h2>
           <p className="text-secondary mt-1">Manage your integrations and account preferences.</p>
        </div>
      </div>

      {/* Meta Connection */}
      <section className="space-y-4">
        <h3 className="text-lg font-medium text-primary">Ad Integrations</h3>
        <div className="dashboard-card flex items-center justify-between">
            <div className="flex items-center gap-4">
                <div className="w-10 h-10 bg-blue-600 rounded-full flex items-center justify-center text-white font-bold text-lg">f</div>
                <div>
                    <h4 className="font-medium text-primary">Meta Ads Manager</h4>
                    <p className="text-sm text-secondary">Connected to 2 Ad Accounts</p>
                </div>
            </div>
            <button className="px-4 py-2 border border-[var(--border-subtle)] rounded-lg text-sm font-medium hover:bg-[var(--border-subtle)] text-secondary">Manage</button>
        </div>
        
         <div className="dashboard-card flex items-center justify-between">
            <div className="flex items-center gap-4">
                <div className="w-10 h-10 bg-green-500 rounded-full flex items-center justify-center text-white font-bold text-lg">S</div>
                <div>
                    <h4 className="font-medium text-primary">Shopify</h4>
                    <p className="text-sm text-green-500 flex items-center gap-1"><Check size={14}/> Sync Active (Last: 5m ago)</p>
                </div>
            </div>
             <button className="px-4 py-2 border border-red-500/30 text-red-500 rounded-lg text-sm font-medium hover:bg-red-500/10">Disconnect</button>
        </div>
      </section>

      {/* Preferences */}
      <section className="space-y-4 pt-4">
        <h3 className="text-lg font-medium text-primary">Preferences</h3>
        
        <div className="dashboard-card divide-y divide-[var(--border-subtle)] !p-0">
            <div className="p-4 flex items-center justify-between">
                <div>
                    <h5 className="font-medium text-primary">Attribution Window</h5>
                    <p className="text-sm text-secondary">Default window for reporting conversions</p>
                </div>
                <select className="bg-[var(--bg-main)] border border-[var(--border-subtle)] text-primary text-sm rounded-lg focus:ring-brand-500 focus:border-brand-500 block p-2.5">
                    <option>7-day click, 1-day view</option>
                    <option>1-day click</option>
                    <option>Click only</option>
                </select>
            </div>

            <div className="p-4 flex items-center justify-between">
                <div>
                    <h5 className="font-medium text-primary">Currency</h5>
                    <p className="text-sm text-secondary">Display currency for all monetary values</p>
                </div>
                 <select 
                   value={currency}
                   onChange={(e) => setCurrency(e.target.value as Currency)}
                   className="bg-[var(--bg-main)] border border-[var(--border-subtle)] text-primary text-sm rounded-lg focus:ring-brand-500 focus:border-brand-500 block p-2.5"
                 >
                    <option value="INR">INR (₹)</option>
                    <option value="USD">USD ($)</option>
                    <option value="EUR">EUR (€)</option>
                    <option value="GBP">GBP (£)</option>
                </select>
            </div>

            <div className="p-4 flex items-center justify-between cursor-pointer" onClick={toggleTheme}>
                <div>
                    <h5 className="font-medium text-primary">Dark Mode</h5>
                    <p className="text-sm text-secondary">Switch between light and dark themes</p>
                </div>
                <button className="text-brand-500 focus:outline-none">
                  {theme === 'dark' ? (
                    <ToggleRight size={32} />
                  ) : (
                    <ToggleLeft size={32} className="text-muted" />
                  )}
                </button>
            </div>
        </div>
      </section>
    </div>
  );
};

export default Settings;