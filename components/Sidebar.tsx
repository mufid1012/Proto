
import React from 'react';
import { TabType } from '../types';

interface SidebarProps {
  currentTab: TabType;
  onTabChange: (tab: TabType) => void;
}

const Sidebar: React.FC<SidebarProps> = ({ currentTab, onTabChange }) => {
  const menuItems: { label: TabType; icon: string }[] = [
    { label: 'Dashboard', icon: 'dashboard' },
    { label: 'Statistik Pemain', icon: 'insights' },
    { label: 'Perbandingan Pemain', icon: 'compare_arrows' },
    { label: 'Laporan Scout', icon: 'assignment' },
    { label: 'Pemain & Calon Pemain', icon: 'groups' },
    { label: 'Assign Calon Pemain', icon: 'person_add' },
  ];

  return (
    <aside className="w-64 bg-[#E5E7EB] flex-shrink-0 flex flex-col h-screen fixed left-0 top-0 overflow-y-auto border-r border-gray-300 z-20">
      <div className="p-6">
        <div className="bg-white rounded-xl p-4 shadow-sm flex items-center space-x-3">
          <div className="h-10 w-10 rounded-full bg-purple-100 text-purple-600 flex items-center justify-center font-bold text-lg">
            JL
          </div>
          <div>
            <h3 className="text-sm font-semibold text-gray-900">Justin Laksana</h3>
            <p className="text-xs text-gray-500">Coach</p>
          </div>
        </div>
      </div>
      <nav className="flex-1 px-4 space-y-2">
        {menuItems.map((item) => (
          <button
            key={item.label}
            onClick={() => onTabChange(item.label)}
            className={`w-full flex items-center px-4 py-3 rounded-lg transition-all group ${
              currentTab === item.label
                ? 'bg-white text-black shadow-sm border-l-4 border-black'
                : 'text-gray-600 hover:bg-white hover:text-black'
            }`}
          >
            <span className="material-icons-outlined mr-3 text-xl">{item.icon}</span>
            <span className="font-medium text-sm">{item.label}</span>
          </button>
        ))}
      </nav>
      <div className="p-4 mt-auto border-t border-gray-300">
        <button className="flex items-center px-4 py-2 text-gray-600 hover:text-red-600 transition-colors w-full">
          <span className="material-icons-outlined mr-3 text-[22px]">logout</span>
          <span className="font-medium text-sm">Logout</span>
        </button>
      </div>
    </aside>
  );
};

export default Sidebar;
