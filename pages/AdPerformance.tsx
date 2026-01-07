import React from 'react';
import { MOCK_ADS } from '../constants';
import { ExternalLink } from 'lucide-react';
import { useAppContext } from '../context/AppContext';

const AdPerformance: React.FC = () => {
  const { formatCurrency } = useAppContext();

  return (
    <div className="space-y-6">
       <div className="flex justify-between items-end">
        <div>
           <h2 className="text-2xl font-bold text-primary">Creative Performance</h2>
           <p className="text-secondary mt-1">Analyze how individual ad creatives are driving results.</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">
        {MOCK_ADS.map((ad) => (
          <div key={ad.id} className="dashboard-card !p-0 overflow-hidden flex flex-col">
            {/* Creative Preview */}
            <div className="relative h-48 bg-[var(--bg-main)] border-b border-[var(--border-subtle)] group">
              <img 
                src={ad.imageUrl} 
                alt="Ad Creative" 
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                 <button className="bg-white text-gray-900 px-4 py-2 rounded-lg text-sm font-medium flex items-center gap-2">
                    <ExternalLink size={16} /> Preview
                 </button>
              </div>
            </div>
            
            <div className="p-4 flex-1 flex flex-col">
              <div className="mb-4">
                <h4 className="font-semibold text-primary line-clamp-1">{ad.headline}</h4>
                <p className="text-xs text-muted mt-1 line-clamp-2">{ad.primaryText}</p>
              </div>
              
              <div className="mt-auto grid grid-cols-2 gap-4 pt-4 border-t border-[var(--border-subtle)]">
                <div>
                   <span className="text-xs text-muted block">ROAS</span>
                   <span className={`text-lg font-bold ${ad.roas > 3 ? 'text-green-500' : 'text-primary'}`}>{ad.roas}x</span>
                </div>
                <div>
                   <span className="text-xs text-muted block">CTR</span>
                   <span className="text-lg font-bold text-primary">{ad.ctr}%</span>
                </div>
                 <div>
                   <span className="text-xs text-muted block">CPC</span>
                   <span className="text-sm font-medium text-secondary">{formatCurrency(ad.cpc)}</span>
                </div>
                <div>
                   <span className="text-xs text-muted block">Purchases</span>
                   <span className="text-sm font-medium text-secondary">{ad.purchases}</span>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default AdPerformance;