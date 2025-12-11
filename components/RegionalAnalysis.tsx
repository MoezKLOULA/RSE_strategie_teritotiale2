import React from 'react';
import { REGION_DETAILS } from '../constants';
import { Region } from '../types';
import { MapPin, Zap, Anchor, Tractor, Globe } from 'lucide-react';

const RegionalAnalysis: React.FC = () => {
  const getIcon = (region: string) => {
    if (region.includes('Sud-Est')) return <Zap className="w-6 h-6 text-amber-600" />;
    if (region.includes('Littoral')) return <Anchor className="w-6 h-6 text-blue-600" />;
    if (region.includes('Nord-Ouest')) return <Tractor className="w-6 h-6 text-emerald-600" />;
    return <Globe className="w-6 h-6 text-indigo-600" />;
  };

  const getColor = (region: string) => {
    if (region.includes('Sud-Est')) return 'bg-amber-50 border-amber-100';
    if (region.includes('Littoral')) return 'bg-blue-50 border-blue-100';
    if (region.includes('Nord-Ouest')) return 'bg-emerald-50 border-emerald-100';
    return 'bg-indigo-50 border-indigo-100';
  };

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
      {(Object.entries(REGION_DETAILS) as [Region, typeof REGION_DETAILS[Region]][]).map(([key, detail]) => (
        <div key={key} className={`rounded-xl p-6 border shadow-sm ${getColor(detail.title)} flex flex-col h-full`}>
          <div className="flex items-center gap-3 mb-4">
             <div className="p-2 bg-white rounded-full shadow-sm">
                {getIcon(detail.title)}
             </div>
             <h3 className="font-bold text-slate-800 text-sm uppercase tracking-wide">{detail.title.split('(')[0]}</h3>
          </div>
          
          <div className="mb-4">
             <span className="text-xs font-bold text-slate-500 uppercase">Focus Sectoriel</span>
             <p className="font-semibold text-slate-900">{detail.focus}</p>
          </div>
          
          <div className="mb-4 flex-grow">
             <span className="text-xs font-bold text-slate-500 uppercase">Opportunité RSE</span>
             <p className="text-sm text-slate-700 leading-relaxed mt-1">{detail.opportunity}</p>
          </div>

          <div className="pt-4 border-t border-slate-200/50">
             <span className="text-xs font-bold text-slate-500 uppercase flex items-center gap-1">
                <MapPin className="w-3 h-3" /> Axe Prioritaire
             </span>
             <p className="text-sm font-medium text-slate-800 mt-1">{detail.priority}</p>
          </div>
        </div>
      ))}
    </div>
  );
};

export default RegionalAnalysis;