import React from 'react';
import { Menu, Calendar, ChevronDown, Download, UserCircle } from 'lucide-react';
import { Tab } from '../types';

interface TopBarProps {
  activeTab: Tab;
  toggleSidebar: () => void;
}

const TopBar: React.FC<TopBarProps> = ({ activeTab, toggleSidebar }) => {
  return (
    <header className="glass sticky top-0 z-30 flex flex-col w-full transition-colors duration-200">
      <div className="flex items-center justify-between px-4 py-3 lg:px-8">
        
        {/* Left: Breadcrumbs & Mobile Toggle */}
        <div className="flex items-center gap-4">
          <button 
            onClick={toggleSidebar}
            className="p-2 -ml-2 text-secondary lg:hidden hover:bg-[var(--border-subtle)] rounded-md"
          >
            <Menu size={20} />
          </button>
          
          <nav className="hidden sm:flex items-center text-sm font-medium text-muted">
            <span>Meta Ads</span>
            <span className="mx-2 text-[var(--border-highlight)]">/</span>
            <span className="text-primary">{activeTab}</span>
          </nav>
        </div>

        {/* Right: Actions */}
        <div className="flex items-center gap-3">
            <button className="hidden md:flex items-center gap-2 px-3 py-1.5 text-sm font-medium text-secondary bg-[var(--bg-card)] border border-[var(--border-subtle)] rounded-lg hover:border-[var(--border-highlight)] transition-colors">
                <Download size={16} />
                Export
            </button>
            
            <div className="h-6 w-px bg-[var(--border-subtle)] hidden md:block" />
            
            <button className="flex items-center gap-2 text-sm font-medium text-secondary hover:text-primary">
                <UserCircle size={24} className="opacity-70" />
                <span className="hidden sm:inline">Acme Corp</span>
                <ChevronDown size={14} className="opacity-50" />
            </button>
        </div>
      </div>

      {/* Filter Row */}
      <div className="flex flex-wrap items-center gap-3 px-4 py-2 border-t border-[var(--border-subtle)] bg-[var(--bg-surface)]/50 overflow-x-auto scrollbar-hide lg:px-8">
        <button className="flex items-center gap-2 px-3 py-1.5 text-xs font-medium text-secondary bg-[var(--bg-card)] border border-[var(--border-subtle)] rounded-md shadow-sm hover:border-[var(--border-highlight)] whitespace-nowrap">
            <Calendar size={14} className="opacity-70" />
            Last 30 Days
            <ChevronDown size={12} className="opacity-50" />
        </button>
        
        <button className="flex items-center gap-2 px-3 py-1.5 text-xs font-medium text-secondary bg-[var(--bg-card)] border border-[var(--border-subtle)] rounded-md shadow-sm hover:border-[var(--border-highlight)] whitespace-nowrap">
            Ad Account: <span className="text-brand-500">Main Account (2391...)</span>
            <ChevronDown size={12} className="opacity-50" />
        </button>

         <button className="flex items-center gap-2 px-3 py-1.5 text-xs font-medium text-secondary bg-[var(--bg-card)] border border-[var(--border-subtle)] rounded-md shadow-sm hover:border-[var(--border-highlight)] whitespace-nowrap">
            Campaigns: <span className="text-primary">All Active</span>
            <ChevronDown size={12} className="opacity-50" />
        </button>
      </div>
    </header>
  );
};

export default TopBar;