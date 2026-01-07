import React from 'react';
import { MOCK_ADS } from '../constants';
import { Sparkles } from 'lucide-react';

const TopAds: React.FC = () => {
    // Sort ads by score for this view
    const sortedAds = [...MOCK_ADS].sort((a, b) => (b.score || 0) - (a.score || 0));

  return (
    <div className="space-y-6">
       <div className="flex justify-between items-end">
        <div>
           <h2 className="text-2xl font-bold text-primary">Top Performing Creative</h2>
           <p className="text-secondary mt-1">AI-scored analysis of your best performing ad assets.</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {sortedAds.map((ad) => (
          <div key={ad.id} className="dashboard-card overflow-hidden flex flex-col md:flex-row !p-0">
            {/* Image */}
            <div className="w-full md:w-48 h-48 bg-[var(--bg-main)] flex-shrink-0">
                <img src={ad.imageUrl} alt="Ad" className="w-full h-full object-cover" />
            </div>
            
            <div className="p-5 flex-1 flex flex-col justify-between">
                <div>
                    <div className="flex justify-between items-start mb-2">
                        <h4 className="font-semibold text-primary line-clamp-1">{ad.headline}</h4>
                        <span className="inline-flex items-center px-2 py-0.5 rounded text-xs font-bold bg-brand-500/10 text-brand-500">
                            Score: {ad.score}
                        </span>
                    </div>
                    
                    {/* AI Insight */}
                    <div className="flex items-start gap-2 bg-blue-500/10 p-3 rounded-lg mb-4">
                        <Sparkles size={16} className="text-blue-500 flex-shrink-0 mt-0.5" />
                        <p className="text-xs text-blue-400 leading-snug">{ad.aiInsight}</p>
                    </div>
                </div>

                <div className="grid grid-cols-3 gap-2 text-center border-t border-[var(--border-subtle)] pt-4">
                     <div>
                        <span className="text-xs text-muted uppercase tracking-wide">ROAS</span>
                        <div className="text-lg font-bold text-primary">{ad.roas}x</div>
                     </div>
                     <div>
                        <span className="text-xs text-muted uppercase tracking-wide">CTR</span>
                        <div className="text-lg font-bold text-primary">{ad.ctr}%</div>
                     </div>
                     <div>
                        <span className="text-xs text-muted uppercase tracking-wide">Purchases</span>
                        <div className="text-lg font-bold text-primary">{ad.purchases}</div>
                     </div>
                </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default TopAds;