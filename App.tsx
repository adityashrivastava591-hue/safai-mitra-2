
import React, { useState } from 'react';
import { View } from './types';
import Header from './components/Header';
import Sidebar from './components/Sidebar';
import Dashboard from './components/Dashboard';
import SourceAttribution from './components/SourceAttribution';
import InterventionEffectiveness from './components/InterventionEffectiveness';
import Recommendations from './components/Recommendations';

const App: React.FC = () => {
  const [currentView, setCurrentView] = useState<View>(View.Dashboard);

  const renderContent = () => {
    switch (currentView) {
      case View.Dashboard:
        return <Dashboard />;
      case View.SourceAttribution:
        return <SourceAttribution />;
      case View.InterventionEffectiveness:
        return <InterventionEffectiveness />;
      case View.Recommendations:
        return <Recommendations />;
      default:
        return <Dashboard />;
    }
  };

  return (
    <div className="flex h-screen bg-gray-100 dark:bg-gray-900 font-sans text-gray-900 dark:text-gray-100">
      <Sidebar currentView={currentView} setCurrentView={setCurrentView} />
      <div className="flex-1 flex flex-col overflow-hidden">
        <Header />
        <main className="flex-1 overflow-x-hidden overflow-y-auto bg-gray-100 dark:bg-gray-900 p-6 lg:p-8">
          {renderContent()}
        </main>
      </div>
    </div>
  );
};

export default App;
