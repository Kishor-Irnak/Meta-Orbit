import React from 'react';
import { NAV_ITEMS } from '../constants';
import { Tab } from '../types';
import { Zap, X, Moon, Sun } from 'lucide-react';
import { useAppContext } from '../context/AppContext';

interface SidebarProps {
  activeTab: Tab;
  setActiveTab: (tab: Tab) => void;
  isMobileOpen: boolean;
  setIsMobileOpen: (open: boolean) => void;
}

const Sidebar: React.FC<SidebarProps> = ({ activeTab, setActiveTab, isMobileOpen, setIsMobileOpen }) => {
  const { theme, toggleTheme } = useAppContext();

  return (
    <>
      {/* Mobile Overlay */}
      {isMobileOpen && (
        <div 
          className="fixed inset-0 z-40 bg-black/50 backdrop-blur-sm lg:hidden"
          onClick={() => setIsMobileOpen(false)}
        />
      )}

      {/* Sidebar Container */}
      <aside 
        className={`
          fixed top-0 left-0 z-50 h-full w-64 bg-[var(--bg-surface)] border-r border-[var(--border-subtle)]
          flex flex-col
          transform transition-transform duration-200 ease-in-out
          lg:translate-x-0 lg:static lg:flex
          ${isMobileOpen ? 'translate-x-0' : '-translate-x-full'}
        `}
      >
        <div className="flex items-center justify-between p-6 h-16 border-b border-[var(--border-subtle)] flex-shrink-0">
          <div className="flex items-center gap-2 text-primary font-bold text-lg tracking-tight">
            <div className="w-8 h-8 bg-brand-500 rounded-lg flex items-center justify-center text-white shadow-lg shadow-brand-500/20">
              <Zap size={18} fill="currentColor" />
            </div>
            <span>MetaAlytics</span>
          </div>
          <button 
            className="lg:hidden p-1 text-secondary hover:text-primary rounded-md"
            onClick={() => setIsMobileOpen(false)}
          >
            <X size={20} />
          </button>
        </div>

        <nav className="p-4 space-y-1 flex-1 overflow-y-auto">
          {NAV_ITEMS.map((item) => {
            const isActive = activeTab === item.id;
            const Icon = item.icon;
            
            return (
              <button
                key={item.id}
                onClick={() => {
                  setActiveTab(item.id);
                  setIsMobileOpen(false);
                }}
                className={`sidebar-link w-full ${isActive ? 'active' : ''}`}
              >
                <Icon size={18} className={isActive ? 'text-brand-500' : 'opacity-70'} />
                {item.label}
              </button>
            );
          })}
        </nav>

        {/* Bottom Switch */}
        <div className="p-4 border-t border-[var(--border-subtle)]">
          <button
            onClick={toggleTheme}
            className="sidebar-link w-full justify-between group"
          >
            <div className="flex items-center gap-3">
               {theme === 'dark' ? (
                   <Moon size={18} className="text-brand-500" />
               ) : (
                   <Sun size={18} className="text-yellow-500" />
               )}
               <span>{theme === 'dark' ? 'Dark Mode' : 'Light Mode'}</span>
            </div>
            
            <div className={`relative inline-flex h-5 w-9 items-center rounded-full transition-colors duration-200 ${theme === 'dark' ? 'bg-brand-500' : 'bg-[var(--border-highlight)]'}`}>
                <span className={`inline-block h-3.5 w-3.5 transform rounded-full bg-white transition-transform duration-200 ${theme === 'dark' ? 'translate-x-5' : 'translate-x-0.5'}`} />
            </div>
          </button>
        </div>
      </aside>
    </>
  );
};

export default Sidebar;