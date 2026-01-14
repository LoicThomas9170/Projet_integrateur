import {
  X,
  Calendar,
  MessageSquare,
  Clock,
  Package,
  Wrench,
  CheckCircle2,
  Trash2,
  Save,
  Coffee,
  AlertCircle,
  Bike,
} from "lucide-react";
import React from "react";
import { useState, useEffect } from "react";

interface DetailsSidebarProps {
  selectedItem: any;
  onClose: () => void;
  onDelete: () => void;
  onSave: () => void;
  onUpdateDuration?: (newDuration: number) => void;
}

export function DetailsSidebar({
  selectedItem,
  onClose,
  onDelete,
  onSave,
  onUpdateDuration,
}: DetailsSidebarProps) {
  const isPause = selectedItem?.type === "pause";

  // Extraire la durée en heures depuis le champ heures
  const extractDuration = (heuresStr: string): number => {
    if (!heuresStr) return 1;
    const match = heuresStr.match(/^([\d.]+)h/);
    return match ? parseFloat(match[1]) : 1;
  };

  const initialDuration = selectedItem
    ? extractDuration(selectedItem.heures)
    : 1;
  const [durationInput, setDurationInput] = useState(
    initialDuration.toString()
  );
  const [commentaire, setCommentaire] = useState(
    selectedItem?.commentaire || ""
  );

  // Mettre à jour l'input quand selectedItem change (nouveau bloc sélectionné)
  useEffect(() => {
    setDurationInput(initialDuration.toString());
    setCommentaire(selectedItem?.commentaire || "");
  }, [selectedItem?.id, initialDuration]);

  const handleDurationChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    let value = e.target.value;
    setDurationInput(value); // Mettre à jour l'input immédiatement

    // Remplacer la virgule par un point pour la conversion
    value = value.replace(",", ".");
    const newDuration = parseFloat(value);

    if (
      !isNaN(newDuration) &&
      newDuration > 0 &&
      newDuration <= 11 &&
      onUpdateDuration
    ) {
      onUpdateDuration(newDuration);
    }
  };

  // Utiliser la couleur passée par le bloc, ou une couleur par défaut selon le type
  const getHeaderColor = () => {
    if (selectedItem?.color) {
      return selectedItem.color;
    }
    // Fallback si pas de couleur spécifiée
    switch (selectedItem?.type) {
      case "urgent":
        return "#ef4444";
      case "reparation":
        return "#3b82f6";
      case "montage":
        return "#6366f1";
      case "pause":
        return "#f59e0b";
      default:
        return "#475569";
    }
  };

  const getTypeIcon = (type?: string) => {
    switch (type) {
      case "reparation":
        return Wrench;
      case "montage":
        return Package;
      case "pause":
        return Coffee;
      case "urgent":
        return AlertCircle;
      default:
        return Package;
    }
  };

  const TypeIcon = getTypeIcon(selectedItem?.type);

  return (
    <div className="fixed top-0 bottom-0 right-0 w-[480px] bg-slate-50 shadow-lg border-l border-slate-200 flex flex-col z-50">
      {/* Header */}
      <div
        className="text-white p-3 relative overflow-hidden"
        style={{ backgroundColor: getHeaderColor() }}
      >
        <div className="relative flex items-center justify-between mb-2">
          <div className="flex items-center gap-2">
            <div className="w-9 h-9 bg-white/20 backdrop-blur-sm rounded-xl flex items-center justify-center shadow-lg">
              <span className="text-lg">👷</span>
            </div>
            <div>
              <div className="text-xs opacity-90">Monteur</div>
              <div className="font-bold text-sm">
                {selectedItem?.monteur || "N/A"}
              </div>
            </div>
          </div>
          <button
            onClick={onClose}
            className="w-7 h-7 bg-white/20 backdrop-blur-sm rounded-lg flex items-center justify-center hover:bg-white/30 transition-all"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="relative flex items-center gap-2 bg-white/20 backdrop-blur-sm rounded-lg p-2">
          <Bike className="w-4 h-4" />
          <span className="font-bold">
            {isPause ? "Pause" : selectedItem?.commande || "N/A"}
          </span>
        </div>
      </div>

      {/* Content */}
      <div className="flex-1 p-3 space-y-2 overflow-y-auto">
        {isPause ? (
          // Affichage simplifié pour les pauses - seulement la durée
          <div className="bg-white rounded-xl p-3 shadow-sm">
            <label className="flex items-center gap-1 text-[13px] font-medium text-slate-700 mb-2">
              <Clock className="w-3 h-3 text-indigo-600" />
              Durée (heures)
            </label>
            <input
              type="number"
              className="bg-slate-50 border-0 rounded-lg p-2 text-[15px] text-slate-800 w-full focus:outline-none focus:ring-2 focus:ring-indigo-500"
              value={durationInput}
              onChange={handleDurationChange}
              placeholder="2"
              min="0.5"
              max="11"
              step="0.5"
            />
          </div>
        ) : (
          // Affichage complet pour les vélos (montage, réparation, urgent)
          <>
            <div className="grid grid-cols-2 gap-2">
              <div className="bg-white rounded-xl p-3 shadow-sm">
                <label className="flex items-center gap-1 text-[13px] font-medium text-slate-700 mb-2">
                  <Calendar className="w-3 h-3 text-blue-600" />
                  Date de commande
                </label>
                <div className="bg-slate-50 rounded-lg p-2 text-[15px] text-slate-800">
                  {selectedItem?.dateCommande || "16/01/2025"}
                </div>
              </div>

              <div className="bg-white rounded-xl p-3 shadow-sm">
                <label className="text-[13px] font-medium text-slate-700 mb-2 block">
                  Modèle
                </label>
                <div className="bg-slate-50 rounded-lg p-2 text-[15px] text-slate-800">
                  {selectedItem?.modele || "N/A"}
                </div>
              </div>
            </div>

            <div className="bg-white rounded-xl p-3 shadow-sm">
              <label className="flex items-center gap-1 text-[13px] font-medium text-slate-700 mb-2">
                <MessageSquare className="w-3 h-3 text-slate-600" />
                Commentaire
              </label>
              <textarea
                className="w-full bg-slate-50 border-0 rounded-lg p-2 text-[15px] text-slate-800 focus:outline-none focus:ring-2 focus:ring-indigo-500 resize-none"
                placeholder="Ajouter un commentaire..."
                value={commentaire}
                onChange={(e) => setCommentaire(e.target.value)}
                rows={2}
              />
            </div>

            <div className="grid grid-cols-2 gap-2">
              <div className="bg-white rounded-xl p-3 shadow-sm">
                <label className="flex items-center gap-1 text-[13px] font-medium text-slate-700 mb-2">
                  <Clock className="w-3 h-3 text-red-600" />
                  Deadline
                </label>
                <div className="bg-slate-50 rounded-lg p-2 text-[15px] text-slate-800">
                  18/01 18:00
                </div>
              </div>

              <div className="bg-white rounded-xl p-3 shadow-sm">
                <label className="flex items-center gap-1 text-[13px] font-medium text-slate-700 mb-2">
                  <Clock className="w-3 h-3 text-indigo-600" />
                  Durée (heures)
                </label>
                <input
                  type="number"
                  className="w-full bg-slate-50 rounded-lg p-2 text-[15px] text-slate-800 focus:outline-none focus:ring-2 focus:ring-indigo-500 border-0"
                  value={durationInput}
                  onChange={handleDurationChange}
                  placeholder="2"
                  min="0.5"
                  max="11"
                  step="0.5"
                />
              </div>
            </div>

            <div className="bg-white rounded-xl p-3 shadow-sm">
              <div className="text-[13px] text-slate-600 mb-1">
                Planifié pour:
              </div>
              <div className="text-[15px] font-medium text-blue-600">
                {selectedItem?.heures || "2h (9:00-11:00)"}
              </div>
            </div>

            <div className="bg-white rounded-xl p-3 shadow-sm">
              <label className="flex items-center gap-1 text-[13px] font-medium text-slate-700 mb-2">
                <CheckCircle2 className="w-3 h-3 text-teal-600" />
                Statut
              </label>
              <button className="bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2 rounded-lg text-[15px] font-medium transition-colors">
                À réaliser
              </button>
            </div>

            {/* Boutons d'action */}
            <div className="space-y-2 pt-10">
              <button
                onClick={onSave}
                className="w-full bg-blue-600 hover:bg-blue-700 text-white py-3.5 px-4 rounded-lg font-semibold transition-colors flex items-center justify-center gap-2 text-[15px]"
              >
                <Save className="w-4 h-4" />
                Enregistrer
              </button>
              <button
                onClick={onDelete}
                className="w-full bg-red-600 hover:bg-red-700 text-white py-3.5 px-4 rounded-lg font-semibold transition-colors flex items-center justify-center gap-2 text-[15px]"
              >
                <Trash2 className="w-4 h-4" />
                Supprimer
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
