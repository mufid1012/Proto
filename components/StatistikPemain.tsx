
import React, { useState, useEffect } from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts';
import { PLAYERS } from '../constants';
import { PlayerProfile } from '../types';
import { generatePlayerInsights } from '../geminiService';

const StatistikPemain: React.FC = () => {
  const [selectedPlayer, setSelectedPlayer] = useState<PlayerProfile>(PLAYERS[0]);
  const [insight, setInsight] = useState<string>('Memuat rekomendasi...');

  useEffect(() => {
    const fetchInsight = async () => {
      setInsight('Menganalisis data...');
      const text = await generatePlayerInsights(selectedPlayer);
      setInsight(text);
    };
    fetchInsight();
  }, [selectedPlayer]);

  const handlePlayerChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const player = PLAYERS.find(p => p.id === e.target.value);
    if (player) setSelectedPlayer(player);
  };

  return (
    <div className="flex flex-col gap-8">
      <header className="mb-0">
        <div className="bg-gray-200 rounded-lg py-6 text-center shadow-sm">
          <h1 className="text-3xl font-normal text-gray-900">Statistik Pemain</h1>
        </div>
      </header>

      <section className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
        <div className="flex flex-col lg:flex-row gap-4 mb-4">
          <div className="relative w-full lg:w-1/3">
            <select 
              value={selectedPlayer.id}
              onChange={handlePlayerChange}
              className="block w-full pl-4 pr-10 py-3 text-base border-gray-300 bg-gray-100 focus:outline-none focus:ring-black focus:border-black rounded-lg appearance-none"
            >
              {PLAYERS.map(p => (
                <option key={p.id} value={p.id}>{p.name} — {p.position}</option>
              ))}
            </select>
            <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-2 text-gray-500">
              <span className="material-icons-outlined">expand_more</span>
            </div>
          </div>
          <div className="relative w-full lg:w-1/4">
            <select className="block w-full pl-4 pr-10 py-3 text-base border-gray-300 bg-gray-100 focus:outline-none focus:ring-black focus:border-black rounded-lg appearance-none">
              <option>5 Game Terakhir</option>
              <option>10 Game Terakhir</option>
              <option>Musim Ini</option>
            </select>
            <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-2 text-gray-500">
              <span className="material-icons-outlined">expand_more</span>
            </div>
          </div>
        </div>
        <div className="flex flex-col lg:flex-row gap-4 items-center">
          <div className="flex items-center bg-gray-100 rounded-lg p-2 border border-gray-200 flex-grow lg:flex-grow-0">
            <span className="text-gray-500 mr-2 px-2 text-sm">Dari</span>
            <input className="bg-gray-200 border-none rounded px-3 py-1.5 text-sm focus:ring-0" type="date" />
            <span className="text-gray-500 mx-3 text-sm">sampai</span>
            <input className="bg-gray-200 border-none rounded px-3 py-1.5 text-sm focus:ring-0" type="date" />
          </div>
          <button className="bg-black hover:bg-gray-800 text-white font-medium py-3 px-6 rounded-lg transition-colors w-full lg:w-auto">
            Terapkan
          </button>
        </div>
      </section>

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-8">
        <div className="xl:col-span-2 space-y-8">
          <div className="bg-white rounded-xl shadow-sm overflow-hidden border border-gray-200">
            <div className="overflow-x-auto">
              <table className="min-w-full divide-y divide-gray-200">
                <thead className="bg-gray-50">
                  <tr>
                    <th className="px-4 py-3 text-left text-xs font-bold text-gray-500 uppercase tracking-wider">Tanggal</th>
                    <th className="px-4 py-3 text-left text-xs font-bold text-gray-500 uppercase tracking-wider">Lawan</th>
                    <th className="px-2 py-3 text-center text-xs font-bold text-gray-500 uppercase tracking-wider">MIN</th>
                    <th className="px-2 py-3 text-center text-xs font-bold text-gray-500 uppercase tracking-wider">PTS</th>
                    <th className="px-2 py-3 text-center text-xs font-bold text-gray-500 uppercase tracking-wider">REB</th>
                    <th className="px-2 py-3 text-center text-xs font-bold text-gray-500 uppercase tracking-wider">AST</th>
                    <th className="px-2 py-3 text-center text-xs font-bold text-gray-500 uppercase tracking-wider">STL</th>
                    <th className="px-2 py-3 text-center text-xs font-bold text-gray-500 uppercase tracking-wider">BLK</th>
                    <th className="px-2 py-3 text-center text-xs font-bold text-gray-500 uppercase tracking-wider">TOV</th>
                    <th className="px-2 py-3 text-center text-xs font-bold text-gray-500 uppercase tracking-wider">FG%</th>
                    <th className="px-2 py-3 text-center text-xs font-bold text-gray-500 uppercase tracking-wider">3PT%</th>
                    <th className="px-2 py-3 text-center text-xs font-bold text-gray-500 uppercase tracking-wider">EFF</th>
                  </tr>
                </thead>
                <tbody className="bg-white divide-y divide-gray-200 text-sm">
                  {selectedPlayer.recentPerformance.length > 0 ? (
                    selectedPlayer.recentPerformance.map((row, i) => (
                      <tr key={i} className={`hover:bg-gray-50 transition-colors ${i % 2 !== 0 ? 'bg-gray-50' : ''}`}>
                        <td className="px-4 py-4 whitespace-nowrap text-gray-900">{row.date}</td>
                        <td className="px-4 py-4 whitespace-nowrap text-gray-600">{row.opponent}</td>
                        <td className="px-2 py-4 whitespace-nowrap text-center text-gray-600">{row.min}</td>
                        <td className="px-2 py-4 whitespace-nowrap text-center font-bold text-gray-900">{row.pts}</td>
                        <td className="px-2 py-4 whitespace-nowrap text-center text-gray-600">{row.reb}</td>
                        <td className="px-2 py-4 whitespace-nowrap text-center text-gray-600">{row.ast}</td>
                        <td className="px-2 py-4 whitespace-nowrap text-center text-gray-600">{row.stl}</td>
                        <td className="px-2 py-4 whitespace-nowrap text-center text-gray-600">{row.blk}</td>
                        <td className="px-2 py-4 whitespace-nowrap text-center text-gray-600">{row.tov}</td>
                        <td className="px-2 py-4 whitespace-nowrap text-center text-gray-600">{row.fg_pct}</td>
                        <td className="px-2 py-4 whitespace-nowrap text-center text-gray-600">{row.three_p_pct}</td>
                        <td className="px-2 py-4 whitespace-nowrap text-center text-gray-600">{row.eff}</td>
                      </tr>
                    ))
                  ) : (
                    <tr><td colSpan={12} className="px-4 py-8 text-center text-gray-400">Tidak ada data performa baru</td></tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>

          <div className="bg-gray-200 rounded-xl p-6 shadow-sm border border-gray-300 relative h-[400px]">
            <div className="flex justify-between items-center mb-6">
              <h3 className="text-sm font-medium text-gray-500">Grafik Performa</h3>
            </div>
            <div className="h-full w-full">
              <ResponsiveContainer width="100%" height="80%">
                <LineChart data={selectedPlayer.recentPerformance}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#D1D5DB" />
                  <XAxis dataKey="date" tick={{fontSize: 10, fill: '#6B7280'}} axisLine={false} tickLine={false} />
                  <YAxis tick={{fontSize: 10, fill: '#6B7280'}} axisLine={false} tickLine={false} />
                  <Tooltip 
                    contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                  />
                  <Legend verticalAlign="top" align="right" iconType="circle" wrapperStyle={{ paddingBottom: '20px' }} />
                  <Line type="monotone" dataKey="pts" name="Poin" stroke="#3B82F6" strokeWidth={3} dot={{ r: 4, strokeWidth: 2, fill: '#3B82F6', stroke: '#fff' }} />
                  <Line type="monotone" dataKey="reb" name="Rebound" stroke="#10B981" strokeWidth={3} dot={{ r: 4, strokeWidth: 2, fill: '#10B981', stroke: '#fff' }} />
                  <Line type="monotone" dataKey="ast" name="Assist" stroke="#F59E0B" strokeWidth={3} dot={{ r: 4, strokeWidth: 2, fill: '#F59E0B', stroke: '#fff' }} />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>

        <div className="space-y-8">
          <div className="bg-gray-200 rounded-xl p-6 shadow-sm border border-gray-300">
            <div className="flex items-center space-x-4 mb-6">
              <div className="h-16 w-16 bg-white rounded-lg flex items-center justify-center text-gray-400 font-bold shadow-sm overflow-hidden">
                {selectedPlayer.photoUrl ? <img src={selectedPlayer.photoUrl} alt={selectedPlayer.name} className="w-full h-full object-cover" /> : 'FOTO'}
              </div>
              <div>
                <h2 className="text-lg font-bold text-gray-900">{selectedPlayer.name}</h2>
                <p className="text-xs text-gray-500 uppercase tracking-wide">{selectedPlayer.position} • {selectedPlayer.number}</p>
              </div>
            </div>
            <div className="grid grid-cols-3 gap-4">
              <div className="bg-gray-300 rounded-lg p-3 text-center">
                <p className="text-xs text-gray-600 mb-1">AVG Poin</p>
                <p className="text-xl font-bold text-gray-900">{selectedPlayer.avgPts.toFixed(1)}</p>
              </div>
              <div className="bg-gray-300 rounded-lg p-3 text-center">
                <p className="text-xs text-gray-600 mb-1">AVG Reb</p>
                <p className="text-xl font-bold text-gray-900">{selectedPlayer.avgReb.toFixed(1)}</p>
              </div>
              <div className="bg-gray-300 rounded-lg p-3 text-center">
                <p className="text-xs text-gray-600 mb-1">AVG Ast</p>
                <p className="text-xl font-bold text-gray-900">{selectedPlayer.avgAst.toFixed(1)}</p>
              </div>
            </div>
          </div>
          <div className="bg-gray-200 rounded-xl p-6 shadow-sm border border-gray-300 min-h-[192px]">
            <h3 className="text-sm font-medium text-gray-500 mb-2">Catatan & Rekomendasi</h3>
            <p className="text-sm text-gray-700 italic leading-relaxed">
              {insight}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default StatistikPemain;
