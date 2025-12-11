import React from 'react';
import { Target, TrendingUp, Users } from 'lucide-react';
import DocumentViewer from './DocumentViewer';

const NarrativeSection: React.FC = () => {
  return (
    <div className="space-y-8">
      {/* Main Strategy Card */}
      <div className="bg-white rounded-xl p-8 shadow-sm border border-slate-200">
        <h2 className="text-2xl font-bold text-slate-800 mb-4">Narratif Stratégique : RSE & Valeur Partagée</h2>
        <div className="prose max-w-none text-slate-600">
          <p className="mb-4 text-lg">
            Dans un contexte de décentralisation et de ressources budgétaires limitées pour les communes du Sud et du Nord-Ouest, 
            le recours à la <span className="font-bold text-indigo-600">Responsabilité Sociétale des Entreprises (RSE)</span> n'est plus une option philanthropique, 
            mais un levier stratégique de développement local.
          </p>
          <p className="mb-6">
            Les entreprises cartographiées cherchent à passer d'une RSE de "gestion des risques" (compenser les nuisances industrielles) 
            à une RSE de <span className="font-bold text-slate-900">"Valeur Partagée" (Shared Value)</span>.
            L'opportunité réside dans l'alignement strict des intérêts :
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-6 mt-8">
          <div className="bg-indigo-50 p-6 rounded-lg border border-indigo-100">
            <div className="flex items-center gap-3 mb-3">
              <div className="p-2 bg-indigo-100 rounded-lg">
                <Target className="w-6 h-6 text-indigo-600" />
              </div>
              <h3 className="font-bold text-indigo-900">Pour la Commune</h3>
            </div>
            <p className="text-indigo-800 text-sm leading-relaxed">
              Accéder à des fonds privés, des compétences technologiques de pointe et une agilité d'exécution que l'administration ne possède pas.
            </p>
          </div>
          <div className="bg-emerald-50 p-6 rounded-lg border border-emerald-100">
            <div className="flex items-center gap-3 mb-3">
              <div className="p-2 bg-emerald-100 rounded-lg">
                <Users className="w-6 h-6 text-emerald-600" />
              </div>
              <h3 className="font-bold text-emerald-900">Pour l'Entreprise</h3>
            </div>
            <p className="text-emerald-800 text-sm leading-relaxed">
              Renforcer son "Permis social d'opérer", stabiliser son bassin d'emploi local, et améliorer son image de marque employeur auprès des jeunes.
            </p>
          </div>
        </div>
      </div>

      {/* Methodology Steps */}
      <div className="bg-slate-900 text-white rounded-xl p-8 shadow-lg">
        <h3 className="text-xl font-bold mb-6 flex items-center gap-2">
          <TrendingUp className="text-emerald-400" />
          Méthodologie de Mobilisation
        </h3>
        <div className="grid md:grid-cols-3 gap-8">
           <div className="relative pl-6 border-l-2 border-slate-700">
             <span className="absolute -left-[9px] top-0 w-4 h-4 rounded-full bg-indigo-500 ring-4 ring-slate-900"></span>
             <h4 className="font-bold text-indigo-300 mb-2">1. Cartographier</h4>
             <p className="text-sm text-slate-300">Identifier les acteurs selon leur ancrage territorial (Sud, Littoral, Nord-Ouest) et leur potentiel (Industrie, Tech, Services).</p>
           </div>
           <div className="relative pl-6 border-l-2 border-slate-700">
             <span className="absolute -left-[9px] top-0 w-4 h-4 rounded-full bg-emerald-500 ring-4 ring-slate-900"></span>
             <h4 className="font-bold text-emerald-300 mb-2">2. Segmenter</h4>
             <p className="text-sm text-slate-300">Répartir les contributions sur 3 axes clairs : Digitalisation, Impact Social/Env, et Initiatives Économiques.</p>
           </div>
           <div className="relative pl-6 border-l-2 border-slate-700">
             <span className="absolute -left-[9px] top-0 w-4 h-4 rounded-full bg-amber-500 ring-4 ring-slate-900"></span>
             <h4 className="font-bold text-amber-300 mb-2">3. Activer</h4>
             <p className="text-sm text-slate-300">Proposer des "Projets Pilotes" (ex: Guichet Digital, Transport Collaboratif) plutôt que de demander de la charité.</p>
           </div>
        </div>
      </div>

      {/* PDF Document Viewer */}
      <DocumentViewer />
    </div>
  );
};

export default NarrativeSection;