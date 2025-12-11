import React, { useState } from 'react';
import { FileText, Download, ExternalLink } from 'lucide-react';

const DOCUMENTS = [
  {
    id: 'rapport',
    label: 'Rapport Stratégique',
    title: 'RAPPORT STRATÉGIQUE : Mobilisation RSE',
    filename: 'Rapport_Strategique.pdf',
    description: 'Analyse du contexte, justification RSE et identification des axes stratégiques (Digitalisation, Impact, Économie).'
  },
  {
    id: 'methodologie',
    label: 'Méthodologie',
    title: 'Méthodologie de cartographie (étape par étape)',
    filename: 'Methodologie_Cartographie.pdf',
    description: 'Guide méthodologique pour la définition du périmètre, la segmentation des acteurs et la mise en œuvre.'
  }
];

const DocumentViewer: React.FC = () => {
  const [activeDoc, setActiveDoc] = useState(DOCUMENTS[0]);

  return (
    <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden mt-8 scroll-mt-20" id="documents">
      <div className="p-6 border-b border-slate-200 bg-slate-50">
        <div className="flex items-center gap-3 mb-4">
          <div className="p-2 bg-indigo-100 rounded-lg">
            <FileText className="w-6 h-6 text-indigo-600" />
          </div>
          <div>
            <h3 className="text-lg font-bold text-slate-800">Documents de Référence</h3>
            <p className="text-sm text-slate-500">Consultation des rapports officiels du projet.</p>
          </div>
        </div>

        <div className="flex flex-wrap gap-2">
          {DOCUMENTS.map((doc) => (
            <button
              key={doc.id}
              onClick={() => setActiveDoc(doc)}
              className={`px-4 py-2.5 rounded-lg text-sm font-medium transition-all flex items-center gap-2 border ${
                activeDoc.id === doc.id
                  ? 'bg-white border-indigo-200 text-indigo-700 shadow-sm ring-1 ring-indigo-200'
                  : 'bg-slate-100 border-transparent text-slate-600 hover:bg-white hover:border-slate-300'
              }`}
            >
              <span className={`w-2 h-2 rounded-full ${activeDoc.id === doc.id ? 'bg-indigo-500' : 'bg-slate-400'}`} />
              {doc.label}
            </button>
          ))}
        </div>
      </div>

      <div className="p-4 bg-white border-b border-slate-100">
        <h4 className="font-semibold text-slate-800">{activeDoc.title}</h4>
        <p className="text-sm text-slate-600 mt-1">{activeDoc.description}</p>
      </div>

      <div className="relative w-full h-[800px] bg-slate-100">
        <object
          data={activeDoc.filename}
          type="application/pdf"
          className="w-full h-full"
        >
          <div className="flex flex-col items-center justify-center h-full p-8 text-center text-slate-500">
            <FileText className="w-16 h-16 mb-4 text-slate-300" />
            <h4 className="text-lg font-semibold text-slate-700 mb-2">Visualisation indisponible</h4>
            <p className="mb-6 max-w-md text-sm text-slate-500">
              Le navigateur ne peut pas afficher ce PDF directement ou le fichier 
              <code className="mx-1 px-1 py-0.5 bg-slate-200 rounded text-slate-700 font-mono text-xs">{activeDoc.filename}</code>
              est introuvable.
            </p>
            <div className="flex gap-4">
              <a 
                href={activeDoc.filename}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition-colors shadow-sm"
              >
                <Download className="w-4 h-4" />
                Télécharger le PDF
              </a>
            </div>
          </div>
        </object>
      </div>
      
      <div className="bg-slate-50 p-3 flex justify-between items-center border-t border-slate-200">
        <span className="text-xs text-slate-400">Lecteur PDF intégré</span>
        <a 
            href={activeDoc.filename} 
            target="_blank"
            rel="noreferrer"
            className="text-indigo-600 hover:text-indigo-800 text-xs font-medium flex items-center gap-1"
        >
           Ouvrir dans un nouvel onglet <ExternalLink className="w-3 h-3" />
        </a>
      </div>
    </div>
  );
};

export default DocumentViewer;