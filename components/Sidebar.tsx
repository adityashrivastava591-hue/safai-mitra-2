
import React from 'react';
import { View } from '../types';
import DashboardIcon from './icons/DashboardIcon';
import SourceIcon from './icons/SourceIcon';
import InterventionIcon from './icons/InterventionIcon';
import AIIcon from './icons/AIIcon';

interface SidebarProps {
  currentView: View;
  setCurrentView: (view: View) => void;
}

const NavItem: React.FC<{
  icon: React.ReactNode;
  label: View;
  isActive: boolean;
  onClick: () => void;
}> = ({ icon, label, isActive, onClick }) => (
  <li
    className={`flex items-center p-3 my-1 rounded-lg cursor-pointer transition-colors ${
      isActive
        ? 'bg-blue-600 text-white'
        : 'text-gray-400 hover:bg-gray-700 hover:text-white'
    }`}
    onClick={onClick}
  >
    {icon}
    <span className="ml-3 font-medium">{label}</span>
  </li>
);

const Sidebar: React.FC<SidebarProps> = ({ currentView, setCurrentView }) => {
  const navItems = [
    { id: View.Dashboard, icon: <DashboardIcon />, label: View.Dashboard },
    { id: View.SourceAttribution, icon: <SourceIcon />, label: View.SourceAttribution },
    { id: View.InterventionEffectiveness, icon: <InterventionIcon />, label: View.InterventionEffectiveness },
    { id: View.Recommendations, icon: <AIIcon />, label: View.Recommendations },
  ];

  return (
    <div className="w-64 bg-gray-800 dark:bg-gray-900 flex flex-col p-4 border-r border-gray-700">
      <div className="flex items-center mb-8">
        <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-teal-400 rounded-full flex items-center justify-center mr-3">
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6 text-white">
              <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 15a4.5 4.5 0 0 0 4.5 4.5H18a3.75 3.75 0 0 0 1.332-7.257 3 3 0 0 0-5.056-1.921-4.5 4.5 0 0 0-7.232-1.65A4.5 4.5 0 0 0 2.25 15Z" />
            </svg>
        </div>
        <h2 className="text-2xl font-bold text-white">Vayu-Darpan</h2>
      </div>
      <nav>
        <ul>
          {navItems.map((item) => (
            <NavItem
              key={item.id}
              icon={item.icon}
              label={item.label}
              isActive={currentView === item.id}
              onClick={() => setCurrentView(item.id)}
            />
          ))}
        </ul>
      </nav>
    </div>
  );
};

export default Sidebar;
