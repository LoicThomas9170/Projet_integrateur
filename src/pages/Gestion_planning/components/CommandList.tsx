import { useState, useEffect, useRef } from 'react';
import React from 'react';
import { useDrag, useDrop } from 'react-dnd';
import { ChevronDown, ChevronRight, MoreHorizontal, Package, Bike, Clock, AlertTriangle, GripVertical, Trash2 } from 'lucide-react';

const DND_ITEM_TYPE = 'VELO';
const DND_BLOCK_TYPE = 'SCHEDULE_BLOCK';

interface Command {
  id: string;
  numero: string;
  type: 'commande' | 'velo';
  dateCommande?: string;
  deadline?: string;
  modele?: string;
  heures?: string;
  commentaire?: string;
  isExpanded?: boolean;
  status?: 'en-cours' | 'urgent' | 'terminé';
  children?: Command[];
}

interface CommandListProps {
  commands: Command[];
  onToggleExpand: (id: string) => void;
  onDropFromSchedule: (blockData: any, tab: 'reception' | 'urgences') => void;
  onDeleteCommand?: (commandId: string, commandNumero: string) => void;
  onDeleteVelo?: (veloId: string, veloNumero: string) => void;
}

function DraggableVelo({ child, openMenuId, setOpenMenuId, onDeleteVelo }: { 
  child: Command;
  openMenuId: string | null;
  setOpenMenuId: (id: string | null) => void;
  onDeleteVelo?: (veloId: string, veloNumero: string) => void;
}) {
  const [{ isDragging }, drag] = useDrag(() => ({
    type: DND_ITEM_TYPE,
    item: { numero: child.numero, modele: child.modele, id: child.id },
    collect: (monitor) => ({
      isDragging: monitor.isDragging(),
    }),
  }));

  return (
    <tr
      ref={drag}
      className={`hover:bg-slate-50 transition-colors cursor-move border-l-2 border-l-transparent hover:border-l-blue-500 ${
        isDragging ? 'opacity-50' : 'opacity-100'
      }`}
    >
      <td className="border-b border-slate-200 p-3 pl-16">
        <div className="flex items-center gap-2">
          <GripVertical className="w-4 h-4 text-slate-400" />
          <div className="w-8 h-8 rounded bg-teal-500 flex items-center justify-center text-white">
            <Bike className="w-4 h-4" />
          </div>
          <span className="font-medium text-slate-700">{child.numero}</span>
        </div>
      </td>
      <td className="border-b border-slate-200 p-3 text-sm text-slate-600">
        {child.dateCommande || ''}
      </td>
      <td className="border-b border-slate-200 p-3 text-sm text-slate-600">
        {child.deadline || ''}
      </td>
      <td className="border-b border-slate-200 p-3 text-sm">
        {child.modele && (
          <span className="bg-slate-100 px-3 py-1 rounded font-medium text-slate-700">
            {child.modele}
          </span>
        )}
      </td>
      <td className="border-b border-slate-200 p-3 text-sm text-slate-600">
        {child.heures || ''}
      </td>
      <td className="border-b border-slate-200 p-3 relative">
        <div className="relative">
          <button 
            onClick={() => setOpenMenuId(openMenuId === child.id ? null : child.id)}
            className="hover:bg-slate-100 rounded p-2 transition-colors"
          >
            <MoreHorizontal className="w-5 h-5 text-slate-600" />
          </button>
          {openMenuId === child.id && (
            <div className="absolute right-0 mt-1 bg-white border border-slate-200 rounded-lg shadow-lg z-50 min-w-[160px]">
              <button
                onClick={() => {
                  if (onDeleteVelo) {
                    onDeleteVelo(child.id, child.numero);
                  }
                  setOpenMenuId(null);
                }}
                className="w-full flex items-center gap-2 px-4 py-2 text-sm text-red-600 hover:bg-red-50 transition-colors rounded-lg"
              >
                <Trash2 className="w-4 h-4" />
                Supprimer
              </button>
            </div>
          )}
        </div>
      </td>
    </tr>
  );
}

export function CommandList({ commands, onToggleExpand, onDropFromSchedule, onDeleteCommand, onDeleteVelo }: CommandListProps) {
  const [activeTab, setActiveTab] = useState<'reception' | 'urgences'>('reception');
  const [openMenuId, setOpenMenuId] = useState<string | null>(null);

  // Fermer le menu quand on clique en dehors
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      // Vérifier si le clic est en dehors du menu
      const target = event.target as HTMLElement;
      if (!target.closest('.relative')) {
        setOpenMenuId(null);
      }
    };

    if (openMenuId !== null) {
      document.addEventListener('mousedown', handleClickOutside);
    }

    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [openMenuId]);

  // Fonction pour calculer la durée totale d'une commande (somme des vélos)
  const calculateTotalDuration = (command: Command): string => {
    if (!command.children || command.children.length === 0) {
      return command.heures || '0h';
    }

    let totalHours = 0;
    command.children.forEach(child => {
      if (child.heures) {
        // Parser les heures (ex: "2h", "1h30", "2.5h")
        const heuresStr = child.heures;
        
        // Format "Xh" ou "XhYY" (ex: "2h" ou "1h30")
        const match = heuresStr.match(/(\d+)h(\d+)?/);
        if (match) {
          const hours = parseInt(match[1], 10);
          const minutes = match[2] ? parseInt(match[2], 10) : 0;
          totalHours += hours + (minutes / 60);
        } else {
          // Format "X.Yh" (ex: "2.5h")
          const decimalMatch = heuresStr.match(/(\d+\.?\d*)h?/);
          if (decimalMatch) {
            totalHours += parseFloat(decimalMatch[1]);
          }
        }
      }
    });

    // Formater le résultat
    const hours = Math.floor(totalHours);
    const minutes = Math.round((totalHours - hours) * 60);
    
    if (minutes > 0) {
      return `${hours}h${minutes.toString().padStart(2, '0')}`;
    }
    return `${hours}h`;
  };

  const [{ isOver }, drop] = useDrop(() => ({
    accept: DND_BLOCK_TYPE,
    drop: (item: any) => {
      console.log('DROP DETECTED in CommandList!', item, 'on tab:', activeTab);
      
      // Rejeter les pauses
      if (item.canDragToCommands === false) {
        console.log('Cannot drop pause blocks in command list');
        return;
      }
      
      onDropFromSchedule(item, activeTab);
    },
    collect: (monitor) => {
      const over = monitor.isOver();
      const item = monitor.getItem();
      
      // Ne pas afficher le hover si c'est une pause
      if (over && item && item.canDragToCommands === false) {
        return { isOver: false };
      }
      
      if (over) {
        console.log('HOVERING over CommandList drop zone!');
      }
      return {
        isOver: over,
      };
    },
  }), [activeTab, onDropFromSchedule]);

  const getStatusBadge = (status?: string) => {
    switch (status) {
      case 'urgent':
        return (
          <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-gradient-to-r from-red-500 to-orange-500 text-white text-xs font-bold shadow-md">
            <AlertTriangle className="w-3 h-3" />
            Urgent
          </span>
        );
      case 'en-cours':
        return (
          <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-gradient-to-r from-blue-500 to-cyan-500 text-white text-xs font-bold shadow-md">
            <Clock className="w-3 h-3" />
            En cours
          </span>
        );
      case 'terminé':
        return (
          <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-gradient-to-r from-emerald-500 to-teal-500 text-white text-xs font-bold shadow-md">
            ✓ Terminé
          </span>
        );
      default:
        return null;
    }
  };

  // Filter commands based on active tab and if they have children
  const filteredCommands = commands.filter(cmd => {
    if (!cmd.children || cmd.children.length === 0) return false;
    if (activeTab === 'urgences') {
      return cmd.status === 'urgent';
    }
    return cmd.status !== 'urgent';
  });

  const receptionCount = commands.filter(c => c.status !== 'urgent' && c.children && c.children.length > 0).length;
  const urgentCount = commands.filter(c => c.status === 'urgent' && c.children && c.children.length > 0).length;

  return (
    <div 
      ref={drop}
      className={`bg-white rounded-lg shadow border border-slate-200 overflow-hidden transition-all ${
        isOver ? 'ring-2 ring-blue-500' : ''
      }`}
    >
      {/* Tabs */}
      <div className="flex gap-0 border-b border-slate-200">
        <button
          className={`px-6 py-3 font-semibold text-sm transition-all border-b-2 ${
            activeTab === 'reception'
              ? 'bg-white text-blue-600 border-blue-600'
              : 'bg-slate-50 text-slate-600 hover:bg-slate-100 border-transparent'
          }`}
          onClick={() => setActiveTab('reception')}
        >
          <div className="flex items-center gap-2">
            <Package className="w-4 h-4" />
            Réception commande
            <span className="bg-slate-200 text-slate-700 px-2 py-0.5 rounded text-xs font-bold">{receptionCount}</span>
          </div>
        </button>
        <button
          className={`px-6 py-3 font-semibold text-sm transition-all border-b-2 ${
            activeTab === 'urgences'
              ? 'bg-white text-red-600 border-red-600'
              : 'bg-slate-50 text-slate-600 hover:bg-slate-100 border-transparent'
          }`}
          onClick={() => setActiveTab('urgences')}
        >
          <div className="flex items-center gap-2">
            <AlertTriangle className="w-4 h-4" />
            Urgences
            <span className="bg-slate-200 text-slate-700 px-2 py-0.5 rounded text-xs font-bold">{urgentCount}</span>
          </div>
        </button>
      </div>

      {/* Table */}
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="bg-slate-50">
              <th className="border-b border-slate-200 p-3 text-left text-sm font-semibold text-slate-700">
                Numéro de commande/vélo
              </th>
              <th className="border-b border-slate-200 p-3 text-left text-sm font-semibold text-slate-700">
                Date de commande
              </th>
              <th className="border-b border-slate-200 p-3 text-left text-sm font-semibold text-slate-700">
                Deadline
              </th>
              <th className="border-b border-slate-200 p-3 text-left text-sm font-semibold text-slate-700">
                Modèle
              </th>
              <th className="border-b border-slate-200 p-3 text-left text-sm font-semibold text-slate-700">
                Durée
              </th>
              <th className="border-b border-slate-200 p-3 w-12"></th>
            </tr>
          </thead>
          <tbody>
            {filteredCommands.map((command) => [
              <tr key={command.id} className="hover:bg-slate-50 transition-all border-l-2 border-l-transparent hover:border-l-blue-500">
                <td className="border-b border-slate-200 p-3">
                  <div className="flex items-center gap-3">
                    <button
                      onClick={() => onToggleExpand(command.id)}
                      className="w-8 h-8 flex items-center justify-center rounded hover:bg-slate-100 transition-colors"
                    >
                      {command.children && command.children.length > 0 ? (
                        command.isExpanded ? (
                          <ChevronDown className="w-5 h-5 text-blue-600" />
                        ) : (
                          <ChevronRight className="w-5 h-5 text-slate-400" />
                        )
                      ) : (
                        <input
                          type="checkbox"
                          className="w-5 h-5 rounded accent-blue-600"
                        />
                      )}
                    </button>
                    <div className="flex items-center gap-2">
                      <div className="w-9 h-9 rounded bg-blue-600 flex items-center justify-center text-white">
                        <Package className="w-5 h-5" />
                      </div>
                      <span className="font-semibold text-slate-800">{command.numero}</span>
                    </div>
                  </div>
                </td>
                <td className="border-b border-slate-200 p-3 text-sm text-slate-600">
                  {command.dateCommande || ''}
                </td>
                <td className="border-b border-slate-200 p-3 text-sm text-slate-600">
                  {command.deadline || ''}
                </td>
                <td className="border-b border-slate-200 p-3 text-sm">
                  {/* Pas de modèle affiché pour la commande */}
                </td>
                <td className="border-b border-slate-200 p-3 text-sm font-medium text-slate-700">
                  {calculateTotalDuration(command)}
                </td>
                <td className="border-b border-slate-200 p-3 relative">
                  <div className="relative">
                    <button 
                      onClick={() => setOpenMenuId(openMenuId === command.id ? null : command.id)}
                      className="hover:bg-slate-100 rounded p-2 transition-colors"
                    >
                      <MoreHorizontal className="w-5 h-5 text-slate-600" />
                    </button>
                    {openMenuId === command.id && (
                      <div className="absolute right-0 mt-1 bg-white border border-slate-200 rounded-lg shadow-lg z-50 min-w-[160px]">
                        <button
                          onClick={() => {
                            if (onDeleteCommand) {
                              onDeleteCommand(command.id, command.numero);
                            }
                            setOpenMenuId(null);
                          }}
                          className="w-full flex items-center gap-2 px-4 py-2 text-sm text-red-600 hover:bg-red-50 transition-colors rounded-lg"
                        >
                          <Trash2 className="w-4 h-4" />
                          Supprimer
                        </button>
                      </div>
                    )}
                  </div>
                </td>
              </tr>,
              ...(command.isExpanded && command.children
                ? command.children.map((child) => (
                    <DraggableVelo key={child.id} child={child} openMenuId={openMenuId} setOpenMenuId={setOpenMenuId} onDeleteVelo={onDeleteVelo} />
                  ))
                : []),
            ])}
          </tbody>
        </table>
      </div>
    </div>
  );
}