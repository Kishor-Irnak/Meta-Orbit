import React, { useState } from 'react';
import Sidebar from './components/Sidebar';
import TopBar from './components/TopBar';
import Overview from './pages/Overview';
import AdSpend from './pages/AdSpend';
import AdPerformance from './pages/AdPerformance';
import AudienceInsights from './pages/AudienceInsights';
import PixelEvents from './pages/PixelEvents';
import RoasRevenue from './pages/RoasRevenue';
import Attribution from './pages/Attribution';
import TopAds from './pages/TopAds';
import Settings from './pages/Settings';
import Placeholder from './pages/Placeholder';
import { Tab } from './types';
import { AppProvider } from './context/AppContext';

const AppContent: React.FC = () => {
  const [activeTab, setActiveTab] = useState<Tab>(Tab.OVERVIEW);
  const [isMobileOpen, setIsMobileOpen] = useState(false);

  const renderContent = () => {
    switch (activeTab) {
      case Tab.OVERVIEW:
        return <Overview />;
      case Tab.AD_SPEND:
        return <AdSpend />;
      case Tab.AD_PERFORMANCE:
        return <AdPerformance />;
      case Tab.AUDIENCE:
        return <AudienceInsights />;
      case Tab.PIXEL:
        return <PixelEvents />;
      case Tab.ROAS:
        return <RoasRevenue />;
      case Tab.ATTRIBUTION:
        return <Attribution />;
      case Tab.TOP_ADS:
        return <TopAds />;
      case Tab.SETTINGS:
        return <Settings />;
      default:
        return <Placeholder title={activeTab} />;
    }
  };

  return (
    <div className="flex h-screen overflow-hidden">
      <Sidebar 
        activeTab={activeTab} 
        setActiveTab={setActiveTab} 
        isMobileOpen={isMobileOpen}
        setIsMobileOpen={setIsMobileOpen}
      />
      
      <main className="flex-1 flex flex-col h-full overflow-hidden relative">
        <TopBar 
          activeTab={activeTab} 
          toggleSidebar={() => setIsMobileOpen(!isMobileOpen)} 
        />
        
        <div className="flex-1 overflow-y-auto p-4 lg:p-8 scroll-smooth">
          <div className="max-w-7xl mx-auto pb-10">
            {renderContent()}
          </div>
        </div>
      </main>
    </div>
  );
};

const App: React.FC = () => {
  return (
    <AppProvider>
      <AppContent />
    </AppProvider>
  );
};

export default App;