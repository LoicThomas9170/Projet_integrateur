import { ChevronLeft, Calendar } from "lucide-react";
import React from "react";
import { useNavigate, useLocation } from "react-router-dom";

interface HeaderProps {
  title?: string; // On ajoute une prop optionnelle
}

export function Header({ title = "Menu Principal" }: HeaderProps) {
  const navigate = useNavigate();
  const location = useLocation();
  const isMainMenu = location.pathname === "/";

  return (
    <div className="bg-white border-b border-gray-200 px-6 py-3 flex items-center justify-between">
      <div className="flex items-center gap-4 flex-1">
        {/* La flèche de retour n'apparaît que si on n'est PAS sur le menu principal */}
        {!isMainMenu && (
          <button
            onClick={() => navigate("/")} // Retour au hub
            className="p-2 hover:bg-gray-100 rounded-lg transition-colors flex items-center gap-1 group"
          >
            <ChevronLeft className="w-5 h-5 text-gray-600 group-hover:text-purple-600" />
            <span className="text-sm text-gray-500 group-hover:text-purple-600">
              Retour
            </span>
          </button>
        )}

        <div className="flex items-center gap-3">
          <div className="w-9 h-9 bg-blue-600 rounded-md flex items-center justify-center">
            <Calendar className="w-5 h-5 text-white" />
          </div>
          <div>
            {/* 1. Sur les sous-pages, on affiche le petit label gris au-dessus */}
            {!isMainMenu && (
              <div className="text-xs text-gray-500 uppercase tracking-wide">
                Menu Principal
              </div>
            )}
            <div className="text-lg font-bold text-slate-800">{title}</div>
          </div>
        </div>
      </div>

      <div className="flex items-center gap-3">
        <div className="text-right">
          <div className="text-sm font-bold text-gray-900">
            Gabriel Godlewski
          </div>
          <div className="text-xs text-gray-500">Matricule: 240123</div>
        </div>
        <div className="w-9 h-9 bg-blue-600 rounded-full flex items-center justify-center">
          <span className="text-white text-sm font-medium">GG</span>
        </div>
      </div>
    </div>
  );
}
