
import React, { useState } from 'react';
import { PLAYERS } from '../constants';
import { PlayerProfile, Position } from '../types';

const PerbandinganPemain: React.FC = () => {
  const [selectedPlayerIds, setSelectedPlayerIds] = useState<string[]>([]);
  const [view, setView] = useState<'selection' | 'result'>('selection');
  const [activeFilter, setActiveFilter] = useState<Position | 'All'>('All');

  const togglePlayer = (id: string) => {
    setSelectedPlayerIds(prev => {
      if (prev.includes(id)) return prev.filter(pid => pid !== id);
      if (prev.length >= 3) return prev;
      return [...prev, id];
    });
  };

  const selectedPlayers = PLAYERS.filter(p => selectedPlayerIds.includes(p.id));

  if (view === 'result') {
    return (
      <div className="space-y-8">
        <header className="flex items-center space-x-4">
          <button 
            onClick={() => setView('selection')}
            className="bg-gray-200 p-2 rounded-lg hover:bg-gray-300 transition-colors"
          >
            <span className="material-icons-outlined text-gray-900">arrow_back</span>
          </button>
          <div className="bg-gray-200 rounded-lg py-4 px-8 flex-grow text-center shadow-sm">
            <h1 className="text-2xl font-normal text-gray-900">Perbandingan Pemain</h1>
          </div>
        </header>

        <div className={`grid grid-cols-${selectedPlayers.length} gap-8 mb-4`}>
          {selectedPlayers.map(p => (
            <div key={p.id} className="bg-gray-300 rounded-lg p-8 relative flex justify-center items-center h-64 border border-gray-400">
              <div className="w-32 h-32 rounded-full bg-gray-400 flex items-center justify-center text-white font-bold text-sm z-10 border-4 border-gray-300 overflow-hidden">
                <img src={p.photoUrl} alt={p.name} className="w-full h-full object-cover" />
              </div>
              <div className="absolute bottom-16 left-[25%] lg:left-[30%] w-12 h-12 rounded-full bg-gray-500 flex items-center justify-center text-xs text-white font-bold z-20 border-2 border-gray-300">
                {p.number}
              </div>
              <div className="absolute bottom-16 right-[25%] lg:right-[30%] w-12 h-12 rounded-full bg-gray-500 flex items-center justify-center text-xs text-white font-bold z-20 border-2 border-gray-300">
                {p.position.split(' ').map(w => w[0]).join('')}
              </div>
            </div>
          ))}
        </div>

        <div className="bg-white border border-gray-300 text-sm overflow-hidden rounded-lg shadow-sm">
          <div className="bg-gray-300 border-b border-gray-400 py-2 px-4 font-bold text-center text-gray-800 uppercase tracking-wider text-xs">
            PROFILE
          </div>
          <div className={`grid grid-cols-[1fr_${selectedPlayers.length}fr]`}>
            {/* Rows mapping profile */}
            {['NAMA', 'UMUR', 'NEGARA', 'TINGGI', 'BERAT', 'WINGSPAN'].map((label, idx) => (
              <React.Fragment key={label}>
                <div className="bg-gray-200 px-4 py-3 font-semibold border-r border-b border-gray-300 flex items-center justify-center text-xs">{label}</div>
                <div className={`grid grid-cols-${selectedPlayers.length} divide-x divide-gray-300 border-b border-gray-300`}>
                  {selectedPlayers.map(p => {
                    let val: string | number = '';
                    if (label === 'NAMA') val = p.name;
                    if (label === 'UMUR') val = p.age;
                    if (label === 'NEGARA') val = p.country;
                    if (label === 'TINGGI') val = p.height;
                    if (label === 'BERAT') val = p.weight;
                    if (label === 'WINGSPAN') val = p.wingspan;
                    return <div key={p.id} className={`px-4 py-3 text-center ${idx % 2 === 0 ? 'bg-gray-50' : 'bg-white'}`}>{val}</div>
                  })}
                </div>
              </React.Fragment>
            ))}
          </div>

          <div className="bg-gray-300 border-y border-gray-400 py-2 px-4 font-bold text-center text-gray-800 uppercase tracking-wider text-xs">
            SEASON STATS
          </div>
          <div className={`grid grid-cols-[1fr_${selectedPlayers.length}fr]`}>
            {/* Rows mapping stats */}
            {['G', 'PTS/G', 'RB/G', 'AST/G', 'BLK/G', 'STL/G', 'FG', 'FGA', 'FG%', '3P', '3PA', '3P%', 'FT', 'FTA', 'FT%', 'TPG'].map((label, idx) => (
              <React.Fragment key={label}>
                <div className="bg-gray-200 px-4 py-3 font-semibold border-r border-b border-gray-300 flex items-center justify-center text-xs">{label}</div>
                <div className={`grid grid-cols-${selectedPlayers.length} divide-x divide-gray-300 border-b border-gray-300`}>
                  {selectedPlayers.map(p => {
                    const s = p.seasonStats;
                    let val: string | number = '';
                    if (label === 'G') val = s.games;
                    if (label === 'PTS/G') val = s.pts_g;
                    if (label === 'RB/G') val = s.rb_g;
                    if (label === 'AST/G') val = s.ast_g;
                    if (label === 'BLK/G') val = s.blk_g;
                    if (label === 'STL/G') val = s.stl_g;
                    if (label === 'FG') val = s.fg;
                    if (label === 'FGA') val = s.fga;
                    if (label === 'FG%') val = s.fg_pct;
                    if (label === '3P') val = s.three_p;
                    if (label === '3PA') val = s.three_pa;
                    if (label === '3P%') val = s.three_p_pct;
                    if (label === 'FT') val = s.ft;
                    if (label === 'FTA') val = s.fta;
                    if (label === 'FT%') val = s.ft_pct;
                    if (label === 'TPG') val = s.tpg;
                    return <div key={p.id} className={`px-4 py-3 text-center ${idx % 2 === 0 ? 'bg-white' : 'bg-gray-50'}`}>{val}</div>
                  })}
                </div>
              </React.Fragment>
            ))}
          </div>
        </div>
      </div>
    );
  }

  const positions = ['All', ...Object.values(Position)];
  const filteredPlayers = activeFilter === 'All' ? PLAYERS : PLAYERS.filter(p => p.position === activeFilter);

  return (
    <div className="flex flex-col h-full">
      <div className="flex-1 overflow-y-auto p-8 lg:p-12 pb-24">
        <header className="mb-12 text-center">
          <h1 className="text-3xl lg:text-4xl font-bold text-gray-900 tracking-tight mb-3">Perbandingan Pemain</h1>
          <p className="text-gray-500 text-sm">*Pilih maksimal 3 pemain untuk melihat perbandingannya</p>
        </header>

        <section className="mb-10">
          <div className="flex flex-wrap justify-center gap-3">
            {positions.map(pos => (
              <button
                key={pos}
                onClick={() => setActiveFilter(pos as any)}
                className={`px-5 py-2.5 rounded-full text-xs font-semibold uppercase tracking-wider transition-all shadow-sm border ${
                  activeFilter === pos
                    ? 'bg-black text-white border-black ring-2 ring-offset-2 ring-black transform scale-105'
                    : 'bg-white text-gray-500 border-gray-200 hover:bg-gray-50 hover:text-black'
                }`}
              >
                {pos}
              </button>
            ))}
          </div>
        </section>

        <section className="mb-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
            {filteredPlayers.map(p => {
              const isSelected = selectedPlayerIds.includes(p.id);
              return (
                <div
                  key={p.id}
                  onClick={() => togglePlayer(p.id)}
                  className={`group relative flex items-center p-3 rounded-xl cursor-pointer transition-all duration-200 border-2 ${
                    isSelected 
                      ? 'bg-white border-black shadow-md' 
                      : 'bg-white border-gray-200 hover:border-black hover:shadow-card'
                  }`}
                >
                  <div className="h-10 w-10 rounded-full bg-gray-100 flex-shrink-0 flex items-center justify-center overflow-hidden border border-gray-100">
                    <img alt={p.name} className="h-full w-full object-cover" src={p.photoUrl} />
                  </div>
                  <div className="ml-3 min-w-0">
                    <p className="text-sm font-semibold text-gray-900 truncate">{p.name}</p>
                    <p className="text-[10px] text-gray-500 uppercase tracking-wide">{p.team}</p>
                  </div>
                  {isSelected && (
                    <div className="absolute -top-1.5 -right-1.5 bg-white rounded-full">
                      <span className="material-symbols-outlined text-black text-xl fill-current">check_circle</span>
                    </div>
                  )}
                </div>
              );
            })}
            {/* Placeholder slots to match UI */}
            {Array.from({ length: Math.max(0, 15 - filteredPlayers.length) }).map((_, i) => (
              <div key={i} className="group relative flex items-center p-3 bg-white border border-gray-200 rounded-xl opacity-50 cursor-not-allowed">
                <div className="h-10 w-10 rounded-full bg-gray-100 flex-shrink-0 flex items-center justify-center text-gray-400">
                  <span className="material-symbols-outlined text-[20px]">person</span>
                </div>
                <div className="ml-3 min-w-0 flex-1">
                  <p className="text-sm font-semibold text-gray-400">Slot Kosong</p>
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>

      <div className="border-t border-gray-200 bg-white p-6 flex justify-center sticky bottom-0 z-10">
        <button
          disabled={selectedPlayerIds.length === 0}
          onClick={() => setView('result')}
          className={`font-bold py-3 px-16 rounded-lg shadow-lg transition-all uppercase tracking-wide transform active:scale-[0.98] ${
            selectedPlayerIds.length > 0 
              ? 'bg-black hover:bg-gray-800 text-white' 
              : 'bg-gray-300 text-gray-500 cursor-not-allowed'
          }`}
        >
          Confirm
        </button>
      </div>
    </div>
  );
};

export default PerbandinganPemain;
