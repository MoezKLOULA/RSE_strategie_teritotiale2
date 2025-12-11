import React, { useState } from 'react';
import { ACTORS } from '../constants';
import { AxisType, Region } from '../types';
import { Search, Filter } from 'lucide-react';

const DataTable: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [regionFilter, setRegionFilter] = useState<Region | 'ALL'>('ALL');
  const [axisFilter, setAxisFilter] = useState<AxisType | 'ALL'>('ALL');

  const filteredActors = ACTORS.filter(actor => {
    const matchesSearch = actor.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          actor.contribution.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesRegion = regionFilter === 'ALL' || actor.regions.includes(regionFilter);
    const matchesAxis = axisFilter === 'ALL' || actor.axes.includes(axisFilter);
    return matchesSearch && matchesRegion && matchesAxis;
  });

  return (
    <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
      {/* Controls */}
      <div className="p-4 border-b border-slate-100 bg-slate-50 flex flex-col lg:flex-row gap-4 justify-between items-center">
        <h3 className="text-lg font-bold text-slate-800 whitespace-nowrap">Cartographie Complète</h3>
        
        <div className="flex flex-col sm:flex-row gap-3 w-full lg:w-auto">
           {/* Search */}
          <div className="relative flex-1 min-w-[200px]">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
            <input 
              type="text" 
              placeholder="Rechercher entreprise, projet..." 
              className="w-full pl-9 pr-4 py-2 text-sm border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>

          {/* Filters */}
          <div className="flex gap-2">
            <select 
              className="px-3 py-2 text-sm border border-slate-300 rounded-lg bg-white text-slate-700 outline-none focus:border-blue-500 cursor-pointer"
              value={regionFilter}
              onChange={(e) => setRegionFilter(e.target.value as Region | 'ALL')}
            >
              <option value="ALL">Toutes Zones</option>
              {Object.values(Region).map(r => (
                <option key={r} value={r}>{r}</option>
              ))}
            </select>
             <select 
              className="px-3 py-2 text-sm border border-slate-300 rounded-lg bg-white text-slate-700 outline-none focus:border-blue-500 cursor-pointer"
              value={axisFilter}
              onChange={(e) => setAxisFilter(e.target.value as AxisType | 'ALL')}
            >
              <option value="ALL">Tous Axes</option>
              {Object.values(AxisType).map(a => (
                <option key={a} value={a}>{a}</option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {/* Table */}
      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-slate-100 text-slate-500 text-xs uppercase tracking-wider">
              <th className="p-4 font-semibold border-b border-slate-200">Entreprise / Acteur</th>
              <th className="p-4 font-semibold border-b border-slate-200">Zone & Secteur</th>
              <th className="p-4 font-semibold border-b border-slate-200 w-1/3">Contribution Stratégique (RSE)</th>
              <th className="p-4 font-semibold border-b border-slate-200">Axes d'intervention</th>
            </tr>
          </thead>
          <tbody className="text-sm divide-y divide-slate-100">
            {filteredActors.map((actor) => (
              <tr key={actor.id} className="hover:bg-slate-50 transition-colors">
                <td className="p-4">
                  <div className="font-bold text-slate-800">{actor.name}</div>
                  <div className="text-xs text-slate-500 mt-1">{actor.contact}</div>
                  {actor.type === 'Public' && <span className="inline-block mt-1 px-2 py-0.5 rounded text-[10px] bg-slate-200 text-slate-600">Public</span>}
                  {actor.type === 'International' && <span className="inline-block mt-1 px-2 py-0.5 rounded text-[10px] bg-indigo-100 text-indigo-600">International</span>}
                </td>
                <td className="p-4">
                  <div className="text-slate-700 font-medium">{actor.sector}</div>
                  <div className="mt-2 flex flex-wrap gap-1">
                    {actor.regions.map(r => (
                      <span key={r} className="px-2 py-1 bg-slate-100 text-slate-600 rounded text-[10px] whitespace-nowrap">
                        {r.split('(')[0].trim()}
                      </span>
                    ))}
                  </div>
                </td>
                <td className="p-4">
                  <p className="text-slate-600 leading-relaxed mb-2">{actor.contribution}</p>
                  {actor.projectExample && (
                    <div className="text-xs bg-amber-50 text-amber-800 p-2 rounded border border-amber-100">
                      <strong>Pilote:</strong> {actor.projectExample}
                    </div>
                  )}
                </td>
                <td className="p-4">
                  <div className="flex flex-col gap-1">
                    {actor.axes.map(axis => {
                      let colorClass = 'bg-gray-100 text-gray-600';
                      if (axis === AxisType.DIGITAL) colorClass = 'bg-blue-100 text-blue-700';
                      if (axis === AxisType.IMPACT) colorClass = 'bg-emerald-100 text-emerald-700';
                      if (axis === AxisType.ECONOMY) colorClass = 'bg-orange-100 text-orange-700';
                      
                      return (
                        <span key={axis} className={`px-2 py-1 rounded text-xs font-medium w-fit ${colorClass}`}>
                          {axis}
                        </span>
                      );
                    })}
                  </div>
                </td>
              </tr>
            ))}
            {filteredActors.length === 0 && (
              <tr>
                <td colSpan={4} className="p-8 text-center text-slate-400">
                  Aucune entreprise ne correspond aux critères de recherche.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default DataTable;