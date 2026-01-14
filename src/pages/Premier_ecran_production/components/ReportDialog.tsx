import { X } from 'lucide-react';
import { useState } from 'react';
import { Camera, Image as ImageIcon, Info, Minus, Plus } from 'lucide-react';

interface ReportDialogProps {
  open: boolean;
  onClose: () => void;
  partName: string;
  partDetails: string;
}

export function ReportDialog({ open, onClose, partName, partDetails }: ReportDialogProps) {
  const [issueType, setIssueType] = useState('Pièce endommagée');
  const [quantity, setQuantity] = useState(1);
  
  if (!open) return null;

  const isPieceMissing = issueType === 'Pièce manquante';

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      {/* Overlay */}
      <div 
        className="absolute inset-0 bg-black/50"
        onClick={onClose}
      />
      
      {/* Dialog */}
      <div className="relative bg-white rounded-3xl shadow-2xl w-full max-w-2xl p-10 m-4">
        {/* Header with icon */}
        <div className="flex items-start gap-4 mb-8">
          <div className="flex items-center gap-3">
            <Info className="w-6 h-6" />
            <h2 className="text-2xl uppercase tracking-wide">Report - {partName} {partDetails}</h2>
          </div>
        </div>

        {/* Content */}
        <div className="space-y-6">
          {/* Type, QTÉ et Photos */}
          <div className="flex gap-6 items-end">
            <div className="flex-1">
              <label className="block text-sm mb-2 uppercase">Cause</label>
              <select 
                value={issueType}
                onChange={(e) => setIssueType(e.target.value)}
                className="w-full px-4 py-3 border-2 border-gray-900 rounded-lg bg-white appearance-none cursor-pointer"
                style={{
                  backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='24' height='24' viewBox='0 0 24 24' fill='none' stroke='currentColor' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpolyline points='6 9 12 15 18 9'%3E%3C/polyline%3E%3C/svg%3E")`,
                  backgroundRepeat: 'no-repeat',
                  backgroundPosition: 'right 0.5rem center',
                  backgroundSize: '1.5em 1.5em',
                  paddingRight: '2.5rem'
                }}
              >
                <option>Pièce endommagée</option>
                <option>Pièce manquante</option>
              </select>
            </div>

            <div className="w-32">
              <label className="block text-sm mb-2 uppercase text-center">QTÉ</label>
              <div className="flex items-stretch border-2 border-gray-900 rounded-lg overflow-hidden bg-white h-[52px]">
                <button
                  type="button"
                  className="px-2 hover:bg-gray-100 transition-colors flex items-center justify-center"
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                >
                  <Minus className="w-4 h-4" />
                </button>
                <input
                  type="number"
                  min="1"
                  value={quantity}
                  onChange={(e) => setQuantity(Math.max(1, parseInt(e.target.value) || 1))}
                  className="flex-1 text-center border-none outline-none w-12"
                  style={{ MozAppearance: 'textfield' }}
                />
                <button
                  type="button"
                  className="px-2 hover:bg-gray-100 transition-colors flex items-center justify-center"
                  onClick={() => setQuantity(quantity + 1)}
                >
                  <Plus className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Section Photos */}
            <div className={`flex flex-col items-center gap-2 ${isPieceMissing ? 'opacity-50' : ''}`}>
              <button
                disabled={isPieceMissing}
                className={`w-16 h-16 rounded-lg border-2 border-gray-900 flex items-center justify-center ${isPieceMissing ? 'cursor-not-allowed bg-gray-100' : 'bg-white hover:bg-gray-50'}`}
              >
                <Camera className="w-8 h-8" />
              </button>
              <div className="flex gap-1">
                <button
                  disabled={isPieceMissing}
                  className={`w-8 h-8 rounded border-2 border-gray-900 flex items-center justify-center text-xs relative ${isPieceMissing ? 'cursor-not-allowed bg-gray-100' : 'bg-white'}`}
                >
                  <ImageIcon className="w-4 h-4" />
                  {isPieceMissing && (
                    <div className="absolute inset-0 flex items-center justify-center">
                      <X className="w-5 h-5 text-red-600 font-bold" strokeWidth={3} />
                    </div>
                  )}
                </button>
                <button
                  disabled={isPieceMissing}
                  className={`w-8 h-8 rounded border-2 border-gray-900 flex items-center justify-center text-xs relative ${isPieceMissing ? 'cursor-not-allowed bg-gray-100' : 'bg-white'}`}
                >
                  <ImageIcon className="w-4 h-4" />
                  {isPieceMissing && (
                    <div className="absolute inset-0 flex items-center justify-center">
                      <X className="w-5 h-5 text-red-600 font-bold" strokeWidth={3} />
                    </div>
                  )}
                </button>
              </div>
            </div>
          </div>

          {/* Commentaire */}
          <div>
            <label className="block text-base mb-2">Commentaire :</label>
            <textarea
              className="w-full px-4 py-3 border-2 border-gray-900 rounded-lg resize-none"
              rows={4}
            />
          </div>

          {/* Buttons */}
          <div className="flex justify-end gap-4 pt-4">
            <button
              onClick={onClose}
              className="px-8 py-3 border-2 border-gray-900 rounded-lg hover:bg-gray-100 transition-colors"
            >
              Annuler
            </button>
            <button
              onClick={onClose}
              className="px-8 py-3 bg-gray-900 text-white border-2 border-gray-900 rounded-lg hover:bg-gray-800 transition-colors"
            >
              Confirmer
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}