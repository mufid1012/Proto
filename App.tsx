
import React, { useState } from 'react';
import Sidebar from './components/Sidebar';
import StatistikPemain from './components/StatistikPemain';
import PerbandinganPemain from './components/PerbandinganPemain';
import { TabType } from './types';

const App: React.FC = () => {
  const [currentTab, setCurrentTab] = useState<TabType>('Statistik Pemain');

  const renderContent = () => {
    switch (currentTab) {
      case 'Statistik Pemain':
        return <StatistikPemain />;
      case 'Perbandingan Pemain':
        return <PerbandinganPemain />;
      case 'Dashboard':
        return (
          <div className="flex items-center justify-center h-full bg-white rounded-xl shadow-sm border border-gray-200 p-12">
            <div className="text-center">
              <span className="material-icons-outlined text-6xl text-gray-300 mb-4">dashboard</span>
              <h2 className="text-xl font-bold text-gray-900">Dashboard Overview</h2>
              <p className="text-gray-500 mt-2 italic">Selamat datang kembali, Justin. Silakan pilih menu untuk mulai menganalisis.</p>
            </div>
          </div>
        );
      default:
        return (
          <div className="flex items-center justify-center h-full bg-white rounded-xl shadow-sm border border-gray-200 p-12">
            <div className="text-center">
              <span className="material-icons-outlined text-6xl text-gray-300 mb-4">construction</span>
              <h2 className="text-xl font-bold text-gray-900">{currentTab}</h2>
              <p className="text-gray-500 mt-2">Halaman ini sedang dalam tahap pengembangan.</p>
            </div>
          </div>
        );
    }
  };

  return (
    <div className="flex min-h-screen bg-[#F3F4F6] transition-colors duration-200">
      <Sidebar currentTab={currentTab} onTabChange={setCurrentTab} />
      <main className="flex-1 ml-64 p-8 overflow-y-auto min-h-screen">
        <div className="max-w-7xl mx-auto">
          {renderContent()}
        </div>
      </main>
    </div>
  );
};

export default App;
