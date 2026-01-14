import { useState } from "react";
import { ScheduleGrid } from "./components/ScheduleGrid";
import { WeekView } from "./components/WeekView";
import { CommandList } from "./components/CommandList";
import { DetailsSidebar } from "./components/DetailsSidebar";
import { ConfirmModal } from "./components/ConfirmModal";
import { ChevronLeft, ChevronRight, Menu, Calendar, Users } from "lucide-react";
import { DndProvider } from "react-dnd";
import { HTML5Backend } from "react-dnd-html5-backend";
import React from "react";
import { TouchBackend } from "react-dnd-touch-backend";
import {
  MultiBackend,
  TouchTransition,
  MouseTransition,
} from "dnd-multi-backend";

interface ScheduleBlock {
  id: string;
  monteur: string;
  startHour: number;
  duration: number;
  type: "montage" | "reparation" | "pause" | "urgent";
  color: string;
  gradient: string;
  commande?: string;
  modele?: string;
  icon?: any;
  date: string;
}

interface Command {
  id: string;
  numero: string;
  type: "commande" | "velo";
  dateCommande?: string;
  deadline?: string;
  modele?: string;
  heures?: string;
  commentaire?: string;
  isExpanded?: boolean;
  status?: "en-cours" | "urgent" | "terminé";
  children?: Command[];
}

// On définit quel moteur utiliser selon l'événement détecté
const HTML5toTouch = {
  backends: [
    {
      id: "html5",
      backend: HTML5Backend,
      transition: MouseTransition, // Utilise HTML5 pour la souris
    },
    {
      id: "touch",
      backend: TouchBackend,
      options: { enableMouseEvents: false }, // Touch pur pour le tactile
      preview: true, // Important pour voir l'élément bouger sous le doigt
      transition: TouchTransition, // Utilise Touch pour le doigt
    },
  ],
};

// Configurez les options pour supporter les deux (souris + tactile)
const options = {
  enableMouseEvents: true,
  delayTouchStart: 200, // Optionnel : petit délai pour éviter de dragger par erreur en scrollant
};

export default function Gestion_planning() {
  const [selectedDate, setSelectedDate] = useState(new Date(2025, 0, 17)); // Friday 17/01
  const [viewMode, setViewMode] = useState<"day" | "week">("day");
  const [selectedItem, setSelectedItem] = useState<any>(null);
  const [showDetails, setShowDetails] = useState(false);
  const [selectedBlockId, setSelectedBlockId] = useState<string | null>(null);
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [commandToDelete, setCommandToDelete] = useState<{
    id: string;
    numero: string;
  } | null>(null);
  const [scheduleBlocks, setScheduleBlocks] = useState<ScheduleBlock[]>([
    {
      id: "2",
      monteur: "MARC",
      startHour: 9,
      duration: 2,
      type: "montage",
      color: "#94a3b8",
      gradient: "from-slate-300 to-slate-500",
      commande: "Vélo 6.5",
      modele: 'Adventure 28"',
      date: "2025-01-17",
    },
    {
      id: "3",
      monteur: "MARC",
      startHour: 12,
      duration: 1,
      type: "pause",
      color: "#f59e0b",
      gradient: "from-amber-400 to-orange-500",
      date: "2025-01-17",
    },
    {
      id: "4",
      monteur: "LUC",
      startHour: 8,
      duration: 3,
      type: "urgent",
      color: "#ef4444",
      gradient: "from-rose-400 to-red-600",
      commande: "Vélo 9.1",
      modele: 'Explorer 26"',
      date: "2025-01-17",
    },
  ]);

  const [commands, setCommands] = useState<Command[]>([
    {
      id: "7",
      numero: "Commande #7",
      type: "commande",
      isExpanded: true,
      modele: 'City 26"',
      dateCommande: "14/01/2025",
      deadline: "17/01/2025",
      heures: "2h",
      status: "en-cours",
      children: [
        {
          id: "7-1",
          numero: "Vélo 7.1",
          type: "velo",
          modele: 'Adventure 28"',
          heures: "2h",
          status: "en-cours",
        },
      ],
    },
    {
      id: "1",
      numero: "Commande #8",
      type: "commande",
      isExpanded: true,
      modele: 'City 26", Adventure 28"',
      dateCommande: "15/01/2025",
      deadline: "18/01/2025",
      heures: "4h",
      status: "en-cours",
      children: [
        {
          id: "1-1",
          numero: "Vélo 8.1",
          type: "velo",
          modele: 'City 26"',
          heures: "2h",
          status: "en-cours",
        },
      ],
    },
    {
      id: "2",
      numero: "Commande #9",
      type: "commande",
      isExpanded: false,
      modele: 'Explorer 26"',
      dateCommande: "16/01/2025",
      deadline: "17/01/2025",
      heures: "3h",
      status: "urgent",
      children: [],
    },
  ]);

  // Fonction pour extraire le numéro de commande à partir du numéro de vélo
  const extractCommandNumber = (veloNumero: string): string => {
    const match = veloNumero.match(/(\d+)\./);
    return match ? `#${match[1]}` : "#?";
  };

  // Fonction pour trouver ou créer une commande
  const findOrCreateCommand = (
    veloNumero: string,
    status: "en-cours" | "urgent"
  ): Command => {
    const commandNumero = `Commande ${extractCommandNumber(veloNumero)}`;
    let command = commands.find((cmd) => cmd.numero === commandNumero);

    if (!command) {
      command = {
        id: `cmd-${Date.now()}`,
        numero: commandNumero,
        type: "commande",
        isExpanded: true,
        dateCommande: new Date().toLocaleDateString("fr-FR"),
        deadline: new Date(
          Date.now() + 2 * 24 * 60 * 60 * 1000
        ).toLocaleDateString("fr-FR"),
        heures: "2h",
        status: status,
        children: [],
      };
    }
    return command;
  };

  const addScheduleBlock = (
    monteur: string,
    hour: number,
    veloData: any,
    targetDate?: Date
  ) => {
    console.log("Adding schedule block:", {
      monteur,
      hour,
      veloData,
      targetDate,
    });

    // Utiliser la date cible si fournie, sinon utiliser selectedDate
    const dateToUse = targetDate || selectedDate;

    // Créer le bloc dans le planning
    const newBlock: ScheduleBlock = {
      id: `block-${Date.now()}`,
      monteur,
      startHour: hour,
      duration: 2,
      type: "montage",
      color: "#6366f1",
      gradient: "from-indigo-400 to-indigo-600",
      commande: veloData.numero,
      modele: veloData.modele,
      date: formatDateToISO(dateToUse),
    };

    setScheduleBlocks((prev) => {
      const updated = [...prev, newBlock];
      console.log("Updated schedule blocks:", updated);
      return updated;
    });

    // Retirer le vélo de la commande
    setCommands((prev) => {
      console.log("Before removing velo, commands:", prev);
      console.log("Looking for velo with ID:", veloData.id);

      const updated = prev.map((cmd) => {
        if (cmd.children) {
          console.log(
            `Checking command ${cmd.numero}, children:`,
            cmd.children.map((c) => ({ id: c.id, numero: c.numero }))
          );
          const childBefore = cmd.children.length;
          const newChildren = cmd.children.filter((child) => {
            const shouldKeep = child.id !== veloData.id;
            if (!shouldKeep) {
              console.log(
                `Removing child ${child.numero} (ID: ${child.id}) from command ${cmd.numero}`
              );
            }
            return shouldKeep;
          });
          const childAfter = newChildren.length;
          if (childBefore !== childAfter) {
            console.log(
              `Command ${cmd.numero}: ${childBefore} -> ${childAfter} children`
            );
          }
          return {
            ...cmd,
            children: newChildren,
          };
        }
        return cmd;
      });
      console.log("After removing velo, updated commands:", updated);
      return updated;
    });
  };

  const moveScheduleBlock = (
    blockId: string,
    newMonteur: string,
    newStartHour: number
  ) => {
    console.log("Moving block:", { blockId, newMonteur, newStartHour });

    setScheduleBlocks((prev) => {
      // Vérifier qu'il n'y a qu'un seul bloc avec cet ID
      const blockCount = prev.filter((b) => b.id === blockId).length;
      console.log(`Found ${blockCount} blocks with ID ${blockId}`);

      // Filtrer les doublons si ils existent (ne garder que le premier)
      const uniqueBlocks = prev.reduce((acc: ScheduleBlock[], block) => {
        const existingIndex = acc.findIndex((b) => b.id === block.id);
        if (existingIndex === -1) {
          acc.push(block);
        }
        return acc;
      }, []);

      if (uniqueBlocks.length !== prev.length) {
        console.warn(
          `Removed ${prev.length - uniqueBlocks.length} duplicate blocks`
        );
      }

      const updated = uniqueBlocks.map((block) => {
        if (block.id === blockId) {
          console.log(
            "Updating block:",
            block.id,
            "from",
            block.monteur,
            block.startHour,
            "to",
            newMonteur,
            newStartHour
          );
          return { ...block, monteur: newMonteur, startHour: newStartHour };
        }
        return block;
      });
      console.log("Updated schedule after move:", updated);
      return updated;
    });
  };

  const deleteScheduleBlock = () => {
    if (selectedBlockId) {
      setScheduleBlocks(
        scheduleBlocks.filter((block) => block.id !== selectedBlockId)
      );
      setShowDetails(false);
      setSelectedBlockId(null);
    }
  };

  const saveScheduleBlock = () => {
    // Pour l'instant, juste fermer le panneau
    // Dans une vraie application, on sauvegarderait les modifications
    setShowDetails(false);
  };

  const updateBlockDuration = (newDuration: number) => {
    if (selectedBlockId) {
      setScheduleBlocks((prev) =>
        prev.map((block) => {
          if (block.id === selectedBlockId) {
            // Mettre à jour aussi selectedItem avec les nouvelles heures
            const startHour = block.startHour;
            const endHour = startHour + newDuration;

            // Formater la durée pour l'affichage (1.5h -> 1h30, 2h -> 2h)
            const formatDuration = (duration: number): string => {
              const hours = Math.floor(duration);
              const minutes = (duration - hours) * 60;
              if (minutes > 0) {
                return `${hours}h${minutes.toFixed(0).padStart(2, "0")}`;
              }
              return `${hours}h`;
            };

            // Formater les heures de début et fin (gérer les demi-heures)
            const formatHour = (hour: number): string => {
              const h = Math.floor(hour);
              const m = (hour - h) * 60;
              if (m > 0) {
                return `${h}:${m.toFixed(0).padStart(2, "0")}`;
              }
              return `${h}:00`;
            };

            setSelectedItem((prevItem) => ({
              ...prevItem,
              heures: `${formatDuration(newDuration)} (${formatHour(
                startHour
              )}-${formatHour(endHour)})`,
            }));

            return { ...block, duration: newDuration };
          }
          return block;
        })
      );
    }
  };

  const handleDropFromSchedule = (
    blockData: any,
    tab: "reception" | "urgences"
  ) => {
    console.log("Dropping from schedule:", { blockData, tab });

    setScheduleBlocks((prev) => {
      // Trouver le bloc dans le planning
      const block = prev.find((b) => b.id === blockData.blockId);
      console.log("Found block:", block);

      if (!block || !block.commande) {
        console.log("Block not found or has no commande");
        return prev; // Ne rien changer si le bloc n'existe pas
      }

      // Déterminer le statut en fonction de l'onglet
      const status = tab === "urgences" ? "urgent" : "en-cours";
      console.log("Status:", status);

      // Trouver ou créer la commande
      const commandNumero = `Commande ${extractCommandNumber(block.commande)}`;
      console.log("Looking for command:", commandNumero);

      // Créer le vélo
      const newVelo: Command = {
        id: `velo-${Date.now()}`,
        numero: block.commande,
        type: "velo",
        modele: block.modele,
        heures: `${block.duration}h`,
        status: status,
      };
      console.log("New velo:", newVelo);

      // Mettre à jour les commandes
      setCommands((prevCommands) => {
        const existingCommandIndex = prevCommands.findIndex(
          (cmd) => cmd.numero === commandNumero
        );
        console.log("Existing command index:", existingCommandIndex);

        if (existingCommandIndex >= 0) {
          // Ajouter le vélo à la commande existante
          const updatedCommands = [...prevCommands];
          updatedCommands[existingCommandIndex] = {
            ...updatedCommands[existingCommandIndex],
            status: status, // Mettre à jour le statut de la commande aussi
            children: [
              ...(updatedCommands[existingCommandIndex].children || []),
              newVelo,
            ],
          };
          console.log("Updated commands (existing):", updatedCommands);
          return updatedCommands;
        } else {
          // Créer une nouvelle commande
          const newCommand: Command = {
            id: `cmd-${Date.now()}`,
            numero: commandNumero,
            type: "commande",
            isExpanded: true,
            dateCommande: new Date().toLocaleDateString("fr-FR"),
            deadline: new Date(
              Date.now() + 2 * 24 * 60 * 60 * 1000
            ).toLocaleDateString("fr-FR"),
            modele: block.modele,
            heures: `${block.duration}h`,
            status: status,
            children: [newVelo],
          };
          console.log("New command:", newCommand);
          return [...prevCommands, newCommand];
        }
      });

      // Retirer le bloc du planning (retourner le tableau sans ce bloc)
      console.log("Removing block from schedule");
      return prev.filter((b) => b.id !== blockData.blockId);
    });
  };

  const toggleCommandExpand = (id: string) => {
    setCommands(
      commands.map((cmd) =>
        cmd.id === id ? { ...cmd, isExpanded: !cmd.isExpanded } : cmd
      )
    );
  };

  const handleDeleteCommand = (commandId: string, commandNumero: string) => {
    setCommandToDelete({ id: commandId, numero: commandNumero });
    setShowDeleteModal(true);
  };

  const confirmDeleteCommand = () => {
    if (commandToDelete) {
      setCommands(commands.filter((cmd) => cmd.id !== commandToDelete.id));
      setCommandToDelete(null);
      setShowDeleteModal(false);
    }
  };

  const handleDeleteVelo = (veloId: string, veloNumero: string) => {
    setCommandToDelete({ id: veloId, numero: veloNumero });
    setShowDeleteModal(true);
  };

  const confirmDeleteVelo = () => {
    if (commandToDelete) {
      // Supprimer le vélo de la commande parent
      setCommands(
        commands.map((cmd) => {
          if (cmd.children && cmd.children.length > 0) {
            const updatedChildren = cmd.children.filter(
              (child) => child.id !== commandToDelete.id
            );
            return {
              ...cmd,
              children: updatedChildren,
            };
          }
          return cmd;
        })
      );
      setCommandToDelete(null);
      setShowDeleteModal(false);
    }
  };

  const confirmDelete = () => {
    // Vérifier si c'est un vélo ou une commande
    const isVelo = commands.some(
      (cmd) =>
        cmd.children &&
        cmd.children.some((child) => child.id === commandToDelete?.id)
    );

    if (isVelo) {
      confirmDeleteVelo();
    } else {
      confirmDeleteCommand();
    }
  };

  const formatDate = (date: Date) => {
    const days = [
      "DIMANCHE",
      "LUNDI",
      "MARDI",
      "MERCREDI",
      "JEUDI",
      "VENDREDI",
      "SAMEDI",
    ];
    const months = [
      "Janv.",
      "Fév.",
      "Mars",
      "Avr.",
      "Mai",
      "Juin",
      "Juil.",
      "Août",
      "Sept.",
      "Oct.",
      "Nov.",
      "Déc.",
    ];
    const day = days[date.getDay()];
    const dateStr = date.getDate();
    const month = months[date.getMonth()];
    return { day, dateStr, month };
  };

  // Fonction pour formater une date en ISO sans problème de fuseau horaire
  const formatDateToISO = (date: Date): string => {
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, "0");
    const day = String(date.getDate()).padStart(2, "0");
    return `${year}-${month}-${day}`;
  };

  const getWeekRange = (date: Date) => {
    const dayOfWeek = date.getDay(); // 0 = dimanche, 1 = lundi, etc.
    const daysFromMonday = dayOfWeek === 0 ? 6 : dayOfWeek - 1; // Si dimanche, c'est 6 jours depuis lundi

    // Trouver le lundi de la semaine
    const monday = new Date(date);
    monday.setDate(date.getDate() - daysFromMonday);

    // Trouver le vendredi de la semaine
    const friday = new Date(monday);
    friday.setDate(monday.getDate() + 4);

    return { monday, friday };
  };

  const navigateDate = (direction: "prev" | "next") => {
    const newDate = new Date(selectedDate);
    if (viewMode === "day") {
      newDate.setDate(newDate.getDate() + (direction === "next" ? 1 : -1));
    } else {
      newDate.setDate(newDate.getDate() + (direction === "next" ? 7 : -7));
    }
    setSelectedDate(newDate);
  };

  const dateInfo = formatDate(selectedDate);
  const weekRange = getWeekRange(selectedDate);

  return (
    <DndProvider backend={MultiBackend} options={HTML5toTouch}>
      <div className="min-h-screen bg-slate-100 flex flex-col">
        {/* Main Content */}
        <div className="flex flex-1 overflow-hidden">
          <div className="flex-1 flex flex-col">
            {/* Date Navigation */}
            <div className="bg-white m-4 rounded-lg shadow border border-slate-200 p-5">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-4">
                  {viewMode === "day" ? (
                    <>
                      <div className="bg-blue-600 text-white rounded-lg p-3 w-16 flex flex-col items-center justify-center">
                        <div className="text-2xl font-bold">
                          {dateInfo.dateStr}
                        </div>
                        <div className="text-xs">{dateInfo.month}</div>
                      </div>
                      <div>
                        <h2 className="text-2xl font-bold text-slate-800">
                          {dateInfo.day}
                        </h2>
                        <p className="text-sm text-slate-500">
                          Planning de la journée
                        </p>
                      </div>
                    </>
                  ) : (
                    <>
                      <div className="bg-blue-600 text-white rounded-lg p-4">
                        <div className="text-xl font-bold">
                          {formatDate(weekRange.monday).dateStr} -{" "}
                          {formatDate(weekRange.friday).dateStr}
                        </div>
                        <div className="text-sm">
                          {formatDate(weekRange.monday).month}
                        </div>
                      </div>
                      <div>
                        <h2 className="text-2xl font-bold text-slate-800">
                          PLANNING DE LA SEMAINE
                        </h2>
                        <p className="text-sm text-slate-500">
                          Lundi {formatDate(weekRange.monday).dateStr} -
                          Vendredi {formatDate(weekRange.friday).dateStr}
                        </p>
                      </div>
                    </>
                  )}
                </div>

                <div className="flex items-center gap-3">
                  <div className="flex rounded-lg bg-slate-100 p-1">
                    <button
                      className={`px-6 py-2 rounded text-sm font-medium transition-all ${
                        viewMode === "day"
                          ? "bg-white text-blue-600 shadow-sm"
                          : "text-slate-600 hover:text-slate-900"
                      }`}
                      onClick={() => setViewMode("day")}
                    >
                      JOUR
                    </button>
                    <button
                      className={`px-6 py-2 rounded text-sm font-medium transition-all ${
                        viewMode === "week"
                          ? "bg-white text-blue-600 shadow-sm"
                          : "text-slate-600 hover:text-slate-900"
                      }`}
                      onClick={() => setViewMode("week")}
                    >
                      SEMAINE
                    </button>
                  </div>

                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => navigateDate("prev")}
                      className="w-10 h-10 flex items-center justify-center bg-blue-600 text-white rounded hover:bg-blue-700 transition-colors"
                    >
                      <ChevronLeft className="w-5 h-5" />
                    </button>
                    <button
                      onClick={() => navigateDate("next")}
                      className="w-10 h-10 flex items-center justify-center bg-blue-600 text-white rounded hover:bg-blue-700 transition-colors"
                    >
                      <ChevronRight className="w-5 h-5" />
                    </button>
                  </div>
                </div>
              </div>
            </div>

            {/* Schedule Grid */}
            <div className="overflow-auto mx-4 mb-2">
              {viewMode === "day" ? (
                <ScheduleGrid
                  scheduleBlocks={scheduleBlocks}
                  addScheduleBlock={addScheduleBlock}
                  moveScheduleBlock={moveScheduleBlock}
                  selectedDate={selectedDate}
                  onSelectItem={(item, blockId) => {
                    setSelectedItem(item);
                    setSelectedBlockId(blockId);
                    setShowDetails(true);
                  }}
                />
              ) : (
                <WeekView
                  selectedDate={selectedDate}
                  scheduleBlocks={scheduleBlocks}
                  addScheduleBlock={addScheduleBlock}
                  moveScheduleBlock={moveScheduleBlock}
                  onSelectItem={(item, blockId) => {
                    setSelectedItem(item);
                    setSelectedBlockId(blockId);
                    setShowDetails(true);
                  }}
                />
              )}
            </div>

            {/* Command List */}
            <div className="mx-4 mt-2 mb-4">
              <CommandList
                commands={commands}
                onToggleExpand={toggleCommandExpand}
                onDropFromSchedule={handleDropFromSchedule}
                onDeleteCommand={handleDeleteCommand}
                onDeleteVelo={handleDeleteVelo}
              />
            </div>
          </div>

          {/* Details Sidebar */}
          {showDetails && (
            <DetailsSidebar
              selectedItem={selectedItem}
              onClose={() => setShowDetails(false)}
              onDelete={() => setShowDeleteModal(true)}
              onSave={saveScheduleBlock}
              onUpdateDuration={updateBlockDuration}
            />
          )}
        </div>

        {/* Delete Confirmation Modal */}
        <ConfirmModal
          isOpen={showDeleteModal}
          title="Confirmer la suppression"
          message={
            commandToDelete
              ? `Êtes-vous sûr de vouloir supprimer ${commandToDelete.numero} ?`
              : `Êtes-vous sûr de vouloir supprimer ${
                  selectedItem?.commande || "cet élément"
                } ?`
          }
          onConfirm={confirmDelete}
          onCancel={() => {
            setShowDeleteModal(false);
            setCommandToDelete(null);
          }}
        />
      </div>
    </DndProvider>
  );
}
