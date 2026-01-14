import { useState } from 'react';
import { Info } from 'lucide-react';
import { ReportDialog } from './ReportDialog';

interface BikePartRowProps {
  image: string;
  label: string;
  details: string;
  location: string;
  quantity: number;
}

export function BikePartRow({ image, label, details, location, quantity }: BikePartRowProps) {
  const [showReport, setShowReport] = useState(false);

  return (
    <>
      <div className="flex items-center gap-8 py-5 border-b border-slate-100">
        {/* Image avec nom en dessous */}
        <div className="flex flex-col items-center gap-2 w-52">
          <div className="relative">
            <div className="w-32 h-32 rounded-2xl border-2 border-slate-200 bg-white flex items-center justify-center overflow-hidden">
              <img 
                src={image} 
                alt={label}
                className="w-full h-full object-cover"
              />
            </div>
            <div className="absolute -top-2 -right-2 bg-white border-2 border-slate-300 rounded-lg px-3 py-1.5">
              <span className="text-base">x{quantity}</span>
            </div>
          </div>
          <div className="uppercase text-lg text-center">{label}</div>
        </div>

        {/* Séparateur */}
        <div className="h-32 w-px bg-slate-200"></div>

        {/* Colonne Détails */}
        <div className="w-96 flex flex-col">
          <div className="text-xs text-gray-500 uppercase tracking-wide mb-1.5">Détails</div>
          <div className="text-2xl">{details}</div>
        </div>

        {/* Séparateur */}
        <div className="h-32 w-px bg-slate-200"></div>

        {/* Colonne Localisation */}
        <div className="w-56 flex flex-col">
          <div className="text-xs text-gray-500 uppercase tracking-wide mb-1.5">Localisation</div>
          <div className="text-3xl uppercase tracking-wider">{location}</div>
        </div>

        {/* Séparateur */}
        <div className="h-32 w-px bg-slate-200"></div>

        {/* Bouton Report */}
        <div className="w-56 flex items-center">
          <button
            onClick={() => setShowReport(true)}
            className="flex items-center gap-3 px-7 py-3.5 border-2 border-gray-900 rounded-full hover:bg-gray-100 transition-colors"
          >
            <Info className="w-5 h-5" />
            <span className="uppercase text-lg">Report</span>
          </button>
        </div>
      </div>

      <ReportDialog 
        open={showReport} 
        onClose={() => setShowReport(false)}
        partName={label}
        partDetails={details}
      />
    </>
  );
}