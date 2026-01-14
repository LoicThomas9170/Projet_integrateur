import React, { useState } from "react";
import {
  Calendar,
  ChevronLeft,
  ChevronRight,
  User,
  X,
  Clock,
  MapPin,
  Wrench,
  Bike,
  Coffee,
  Package,
  CheckCircle2,
} from "lucide-react";
import { MessageSquare } from "lucide-react";

interface Task {
  id: string;
  monteur: string;
  velo: string;
  startTime: number;
  duration: number;
  color: string;
  status: "Terminé" | "Frozen" | "En cours" | "À réaliser";
  dateCommande: string;
  commentaires: string;
  deadline: string;
  modele: string;
  duree: string;
  rapide?: boolean;
  date: Date; // Date à laquelle la tâche est planifiée
}

export default function Consultation_planning() {
  const [selectedDate, setSelectedDate] = useState(new Date(2025, 0, 17)); // 17 janvier 2025
  const [viewMode, setViewMode] = useState<"JOUR" | "SEMAINE">("JOUR");
  const [selectedTask, setSelectedTask] = useState<Task | null>(null);

  const tasks: Task[] = [
    {
      id: "1",
      monteur: "MARC",
      velo: "Vélo 7.1",
      startTime: 7,
      duration: 2,
      color: "bg-[#6366F1]",
      status: "À réaliser",
      dateCommande: "16/01/2025",
      commentaires: "MODIFIER POUR...",
      deadline: "18/01",
      modele: 'Adventure 28"',
      duree: "2h",
      rapide: false,
      date: new Date(2025, 0, 17), // 17 janvier 2025
    },
    {
      id: "2",
      monteur: "MARC",
      velo: "Vélo 6.5",
      startTime: 9,
      duration: 2,
      color: "bg-gray-400",
      status: "À réaliser",
      dateCommande: "16/01/2025",
      commentaires: "",
      deadline: "18/01",
      modele: 'Explorer 26"',
      duree: "2h",
      date: new Date(2025, 0, 17), // 17 janvier 2025
    },
    {
      id: "3",
      monteur: "MARC",
      velo: "Pause",
      startTime: 12,
      duration: 1,
      color: "bg-[#F59E0B]",
      status: "En cours",
      dateCommande: "16/01/2025",
      commentaires: "",
      deadline: "18/01",
      modele: "Urban Classic",
      duree: "1h",
      rapide: true,
      date: new Date(2025, 0, 17), // 17 janvier 2025
    },
  ];

  const hours = Array.from({ length: 12 }, (_, i) => i + 7);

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
    return days[date.getDay()];
  };

  const goToPreviousDay = () => {
    const newDate = new Date(selectedDate);
    newDate.setDate(newDate.getDate() - 1);
    setSelectedDate(newDate);
  };

  const goToNextDay = () => {
    const newDate = new Date(selectedDate);
    newDate.setDate(newDate.getDate() + 1);
    setSelectedDate(newDate);
  };

  const getTaskPosition = (startTime: number, duration: number) => {
    const startHour = 7;
    const hourWidth = 100 / 12;
    const left = (startTime - startHour) * hourWidth;
    const width = duration * hourWidth;
    return { left: `${left}%`, width: `${width}%` };
  };

  const getStatusBadge = (status: string) => {
    const badges: Record<string, string> = {
      Terminé: "bg-green-500",
      Frozen: "bg-gray-400",
      "En cours": "bg-blue-500",
      "À réaliser": "bg-gray-700",
    };
    return badges[status] || "bg-gray-500";
  };

  // Convertir les classes Tailwind en couleurs hexadécimales
  const getColorFromClass = (colorClass: string): string => {
    if (colorClass.includes("#")) {
      // Extrait la couleur hex de bg-[#6366F1]
      return colorClass.replace("bg-[", "").replace("]", "");
    }
    // Mapping des couleurs Tailwind
    const colorMap: Record<string, string> = {
      "bg-gray-400": "#9ca3af",
      "bg-gray-700": "#374151",
      "bg-blue-500": "#3b82f6",
      "bg-green-500": "#22c55e",
      "bg-[#F59E0B]": "#F59E0B",
      "bg-[#6366F1]": "#6366F1",
    };
    return colorMap[colorClass] || "#6b7280";
  };

  // Filtrer les tâches pour la date sélectionnée
  const tasksForSelectedDate = tasks.filter((task) => {
    return task.date.toDateString() === selectedDate.toDateString();
  });

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Date Header - Bloc séparé */}
      <div className="bg-white m-4 rounded-lg shadow border border-slate-200 p-5">
        <div className="flex items-center justify-between">
          {/* Partie gauche - Date */}
          <div className="flex items-center gap-4">
            {/* Bloc date bleu */}
            <div className="bg-blue-600 text-white rounded-lg p-3 w-16 flex flex-col items-center justify-center">
              <div className="text-2xl font-bold">{selectedDate.getDate()}</div>
              <div className="text-xs">
                {selectedDate.toLocaleDateString("fr-FR", { month: "short" })}
              </div>
            </div>
            {/* Texte */}
            <div>
              <h2 className="text-2xl font-bold text-slate-800">
                {formatDate(selectedDate)}
              </h2>
              <p className="text-sm text-slate-500">Planning de la journée</p>
            </div>
          </div>

          {/* Partie droite - Contrôles */}
          <div className="flex items-center gap-3">
            {/* Switch JOUR/SEMAINE */}
            <div className="flex rounded-lg bg-slate-100 p-1">
              <button
                onClick={() => setViewMode("JOUR")}
                className={`px-6 py-2 rounded text-sm font-medium transition-all ${
                  viewMode === "JOUR"
                    ? "bg-white text-blue-600 shadow-sm"
                    : "text-slate-600 hover:text-slate-900"
                }`}
              >
                JOUR
              </button>
              <button
                onClick={() => setViewMode("SEMAINE")}
                className={`px-6 py-2 rounded text-sm font-medium transition-all ${
                  viewMode === "SEMAINE"
                    ? "bg-white text-blue-600 shadow-sm"
                    : "text-slate-600 hover:text-slate-900"
                }`}
              >
                SEMAINE
              </button>
            </div>

            {/* Chevrons navigation */}
            <div className="flex items-center gap-2">
              <button
                className="w-10 h-10 flex items-center justify-center bg-blue-600 text-white rounded hover:bg-blue-700 transition-colors"
                onClick={goToPreviousDay}
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button
                className="w-10 h-10 flex items-center justify-center bg-blue-600 text-white rounded hover:bg-blue-700 transition-colors"
                onClick={goToNextDay}
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Planning Grid */}
      <div className="m-4">
        <div className="bg-white rounded-lg shadow border border-slate-200 overflow-hidden">
          {viewMode === "JOUR" ? (
            <div className="overflow-auto">
              <table
                className="w-full border-collapse"
                style={{ overflow: "visible" }}
              >
                {/* En-tête du tableau */}
                <thead>
                  <tr>
                    {/* Cellule "MONTEUR" */}
                    <th className="bg-slate-50 p-4 sticky left-0 z-20 min-w-[140px] border-b-2 border-r border-slate-300">
                      <div className="flex items-center gap-2 text-sm font-semibold text-slate-700">
                        <User className="w-4 h-4" />
                        MONTEUR
                      </div>
                    </th>

                    {/* Cellules heures (7h à 18h) */}
                    {hours.map((hour) => (
                      <th
                        key={hour}
                        className="bg-slate-50 min-w-[80px] border-b-2 border-r border-slate-300"
                        style={{ padding: "12px 0px" }}
                      >
                        <div
                          className="text-center font-bold text-[14px]"
                          style={{ color: "oklch(0.21 0.034 264.665)" }}
                        >
                          {hour}h
                        </div>
                      </th>
                    ))}
                  </tr>
                </thead>

                {/* Corps du tableau */}
                <tbody style={{ overflow: "visible" }}>
                  <tr
                    className="hover:bg-slate-50/50 transition-colors"
                    style={{ overflow: "visible" }}
                  >
                    {/* Cellule nom du monteur (sticky) */}
                    <td className="bg-white sticky left-0 z-10 p-0 border-r-2 border-slate-200">
                      <div className="flex flex-col items-center justify-center h-28 gap-2 p-3">
                        <div className="w-12 h-12 rounded bg-slate-600 flex items-center justify-center text-xl">
                          👷
                        </div>
                        <div className="font-semibold text-sm text-slate-700">
                          MARC
                        </div>
                      </div>
                    </td>

                    {/* Cellules heures (drop zones) */}
                    {hours.map((hour) => {
                      // Trouver la tâche qui commence à cette heure
                      const taskAtHour = tasksForSelectedDate.find(
                        (task) => task.startTime === hour
                      );

                      return (
                        <td
                          key={hour}
                          className="bg-white p-0 relative h-28 border-r border-b border-slate-100 overflow-visible"
                        >
                          {/* Bloc draggable (si présent) */}
                          {taskAtHour && (
                            <div
                              onClick={() => setSelectedTask(taskAtHour)}
                              className="absolute top-1 left-1 bottom-1 cursor-move rounded hover:opacity-90 transition-opacity overflow-hidden"
                              style={{
                                width: `calc(${
                                  taskAtHour.duration * 100
                                }% - 0.25rem)`,
                                zIndex: 50,
                                backgroundColor: getColorFromClass(
                                  taskAtHour.color
                                ),
                              }}
                            >
                              <div className="h-full flex items-center px-2 py-1">
                                <div className="flex-1 min-w-0">
                                  <div className="flex items-center gap-1 mb-0.5">
                                    {taskAtHour.velo === "Pause" ? (
                                      <Coffee className="w-4 h-4 text-white flex-shrink-0" />
                                    ) : (
                                      <Bike className="w-4 h-4 text-white flex-shrink-0" />
                                    )}
                                    <span className="text-sm font-bold text-white truncate">
                                      {taskAtHour.velo}
                                    </span>
                                  </div>
                                  <div className="text-xs text-white/90">
                                    {taskAtHour.startTime}:00 -{" "}
                                    {taskAtHour.startTime + taskAtHour.duration}
                                    :00
                                  </div>
                                </div>
                              </div>
                            </div>
                          )}
                        </td>
                      );
                    })}
                  </tr>
                </tbody>
              </table>
            </div>
          ) : (
            // Vue SEMAINE
            <div className="relative bg-gray-50">
              {/* Week Days Header */}
              <div className="flex items-stretch border-b border-gray-200 bg-white">
                <div className="w-24 border-r border-gray-200 flex items-center justify-center bg-gray-50">
                  <div className="text-xs font-semibold text-gray-500 uppercase">
                    Heures
                  </div>
                </div>
                <div className="w-20 border-r border-gray-200 flex items-center justify-center bg-gray-50">
                  <div className="text-xs font-semibold text-gray-500 uppercase">
                    Monteur
                  </div>
                </div>
                {["LUN", "MAR", "MER", "JEU", "VEN"].map((day, idx) => {
                  const dayDate = new Date(selectedDate);
                  const currentDay = selectedDate.getDay();
                  const monday = new Date(selectedDate);
                  monday.setDate(
                    selectedDate.getDate() -
                      (currentDay === 0 ? 6 : currentDay - 1)
                  );
                  const targetDate = new Date(monday);
                  targetDate.setDate(monday.getDate() + idx);

                  return (
                    <div
                      key={day}
                      className="flex-1 border-r border-gray-200 last:border-r-0 text-center py-3 bg-gray-50"
                    >
                      <div className="text-xs font-semibold text-gray-500">
                        {day}
                      </div>
                      <div className="text-lg font-bold text-gray-900">
                        {targetDate.getDate()}
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Hours and Grid */}
              <div className="flex">
                {/* Hours Column */}
                <div className="w-24 border-r border-gray-200 bg-gray-50">
                  {hours.map((hour) => (
                    <div
                      key={hour}
                      className="h-12 border-b border-gray-100 flex items-center justify-center text-xs text-gray-900 font-bold"
                    >
                      {hour}h
                    </div>
                  ))}
                </div>

                {/* Monteur Column */}
                <div className="w-20 border-r border-gray-200 bg-gray-50">
                  <div className="h-full flex items-center justify-center py-4">
                    <div className="flex flex-col items-center gap-1">
                      <div className="w-8 h-8 bg-gray-700 rounded-md flex items-center justify-center text-lg">
                        👷
                      </div>
                      <span className="text-xs font-semibold text-gray-700">
                        MARC
                      </span>
                    </div>
                  </div>
                </div>

                {/* Week Grid */}
                <div className="flex-1 flex relative bg-white">
                  {["LUN", "MAR", "MER", "JEU", "VEN"].map((day, dayIdx) => {
                    const currentDay = selectedDate.getDay();
                    const monday = new Date(selectedDate);
                    monday.setDate(
                      selectedDate.getDate() -
                        (currentDay === 0 ? 6 : currentDay - 1)
                    );
                    const targetDate = new Date(monday);
                    targetDate.setDate(monday.getDate() + dayIdx);

                    const dayTasks = tasks.filter((task) => {
                      return (
                        task.date.toDateString() === targetDate.toDateString()
                      );
                    });

                    return (
                      <div
                        key={day}
                        className="flex-1 border-r border-gray-200 last:border-r-0 relative"
                      >
                        {/* Hour cells background */}
                        {hours.map((hour) => (
                          <div
                            key={hour}
                            className="h-12 border-b border-gray-100"
                          ></div>
                        ))}

                        {/* Tasks for this day */}
                        <div className="absolute inset-0 px-1">
                          {dayTasks.map((task) => {
                            const startHour = 7;
                            const cellHeight = 48; // 12 * 4px
                            const top =
                              (task.startTime - startHour) * cellHeight;
                            const height = task.duration * cellHeight;
                            const isPause = task.velo === "Pause";

                            return (
                              <div
                                key={task.id}
                                onClick={() => setSelectedTask(task)}
                                style={{
                                  top: `${top}px`,
                                  height: `${height}px`,
                                }}
                                className={`absolute left-1 right-1 ${task.color} rounded-md cursor-pointer hover:opacity-90 transition-opacity px-2 py-1 flex flex-col text-white text-xs shadow-sm`}
                              >
                                <div className="flex items-center gap-1">
                                  {isPause ? (
                                    <Coffee className="w-3 h-3" />
                                  ) : (
                                    <Bike className="w-3 h-3" />
                                  )}
                                  <span className="font-semibold truncate">
                                    {task.velo}
                                  </span>
                                </div>
                                <span className="text-[10px] opacity-90">
                                  {task.startTime}h-
                                  {task.startTime + task.duration}h
                                </span>
                              </div>
                            );
                          })}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Side Panel */}
      {selectedTask && (
        <div className="fixed top-[65px] bottom-0 right-0 w-[480px] bg-slate-50 shadow-lg border-l border-slate-200 flex flex-col z-50">
          {/* Panel Header */}
          <div
            className={`${selectedTask.color} text-white p-3 relative overflow-hidden`}
          >
            {/* Première ligne: Monteur + bouton fermer */}
            <div className="relative flex items-center justify-between mb-2">
              {/* Section gauche - Info monteur */}
              <div className="flex items-center gap-2">
                <div className="w-9 h-9 bg-white/20 backdrop-blur-sm rounded-xl flex items-center justify-center shadow-lg">
                  <span className="text-lg">👷</span>
                </div>
                <div>
                  <div className="text-xs opacity-90">Monteur</div>
                  <div className="font-bold text-sm">
                    {selectedTask.monteur}
                  </div>
                </div>
              </div>

              {/* Bouton fermer (X) */}
              <button
                onClick={() => setSelectedTask(null)}
                className="w-7 h-7 bg-white/20 backdrop-blur-sm rounded-lg flex items-center justify-center hover:bg-white/30 transition-all"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Deuxième ligne: Badge commande/pause */}
            <div className="relative flex items-center gap-2 bg-white/20 backdrop-blur-sm rounded-lg p-2">
              {selectedTask.velo === "Pause" ? (
                <Coffee className="w-4 h-4" />
              ) : (
                <Bike className="w-4 h-4" />
              )}
              <span className="font-bold">{selectedTask.velo}</span>
            </div>
          </div>

          {/* Panel Content */}
          <div className="flex-1 overflow-y-auto p-3 flex flex-col gap-2">
            {selectedTask.velo === "Pause" ? (
              /* Affichage simplifié pour la Pause - seulement la durée */
              <div className="bg-white rounded-xl p-3 shadow-sm">
                <label className="flex items-center gap-1 text-[13px] font-medium text-slate-700 mb-2">
                  <Clock className="w-3 h-3 text-indigo-600" />
                  Durée (heures)
                </label>
                <div className="bg-slate-50 rounded-lg p-2 text-[15px] text-slate-800">
                  {selectedTask.duration}
                </div>
              </div>
            ) : (
              /* Affichage complet pour les vélos */
              <>
                {/* Grid 1: Date de commande + Modèle */}
                <div className="grid grid-cols-2 gap-2">
                  {/* Date de commande */}
                  <div className="bg-white rounded-xl p-3 shadow-sm">
                    <label className="flex items-center gap-1 text-[13px] font-medium text-slate-700 mb-2">
                      <Calendar className="w-3 h-3 text-blue-600" />
                      Date de commande
                    </label>
                    <div className="bg-slate-50 rounded-lg p-2 text-[15px] text-slate-800">
                      {selectedTask.dateCommande}
                    </div>
                  </div>

                  {/* Modèle */}
                  <div className="bg-white rounded-xl p-3 shadow-sm">
                    <label className="text-[13px] font-medium text-slate-700 mb-2 block">
                      Modèle
                    </label>
                    <div className="bg-slate-50 rounded-lg p-2 text-[15px] text-slate-800">
                      {selectedTask.modele}
                    </div>
                  </div>
                </div>

                {/* Commentaire */}
                <div className="bg-white rounded-xl p-3 shadow-sm">
                  <label className="flex items-center gap-1 text-[13px] font-medium text-slate-700 mb-2">
                    <MessageSquare className="w-3 h-3 text-slate-600" />
                    Commentaire
                  </label>
                  <div className="bg-slate-50 rounded-lg p-2 text-[15px] text-slate-800 min-h-[60px]">
                    {selectedTask.commentaires || "Aucun commentaire"}
                  </div>
                </div>

                {/* Grid 2: Deadline + Durée */}
                <div className="grid grid-cols-2 gap-2">
                  {/* Deadline */}
                  <div className="bg-white rounded-xl p-3 shadow-sm">
                    <label className="flex items-center gap-1 text-[13px] font-medium text-slate-700 mb-2">
                      <Clock className="w-3 h-3 text-red-600" />
                      Deadline
                    </label>
                    <div className="bg-slate-50 rounded-lg p-2 text-[15px] text-slate-800">
                      {selectedTask.deadline} 18:00
                    </div>
                  </div>

                  {/* Durée */}
                  <div className="bg-white rounded-xl p-3 shadow-sm">
                    <label className="flex items-center gap-1 text-[13px] font-medium text-slate-700 mb-2">
                      <Clock className="w-3 h-3 text-indigo-600" />
                      Durée (heures)
                    </label>
                    <div className="bg-slate-50 rounded-lg p-2 text-[15px] text-slate-800">
                      {selectedTask.duration}
                    </div>
                  </div>
                </div>

                {/* Planifié pour */}
                <div className="bg-white rounded-xl p-3 shadow-sm">
                  <div className="text-[13px] text-slate-600 mb-1">
                    Planifié pour:
                  </div>
                  <div className="text-[15px] font-medium text-blue-600">
                    {selectedTask.duree} ({selectedTask.startTime}:00-
                    {selectedTask.startTime + selectedTask.duration}:00)
                  </div>
                </div>

                {/* Statut */}
                <div className="bg-white rounded-xl p-3 shadow-sm">
                  <label className="flex items-center gap-1 text-[13px] font-medium text-slate-700 mb-2">
                    <CheckCircle2 className="w-3 h-3 text-teal-600" />
                    Statut
                  </label>
                  <div>
                    <button className="bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2 rounded-lg text-[15px] font-medium transition-colors">
                      {selectedTask.status}
                    </button>
                  </div>
                </div>

                {/* Bouton d'action */}
                <div className="pt-10 space-y-2">
                  <button className="w-full bg-blue-600 hover:bg-blue-700 text-white py-3.5 px-4 rounded-lg font-semibold transition-colors flex items-center justify-center gap-2 text-[15px]">
                    Démarrer
                  </button>
                </div>
              </>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
