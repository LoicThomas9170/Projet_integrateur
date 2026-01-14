import { useState, useMemo } from "react";
import {
  ChevronLeft,
  Calendar as CalendarIcon,
  BarChart3,
  User,
} from "lucide-react";
import {
  PieChart,
  Pie,
  Cell,
  ResponsiveContainer,
  Legend,
  Tooltip,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
} from "recharts";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "./components/ui/popover";
import { CustomCalendar } from "./components/CustomCalendar";
import { format } from "date-fns";
import { fr } from "date-fns/locale";
import React from "react";

type PeriodType = "jour" | "semaine" | "mois" | "annee" | "custom";
type MonteurName = "Marc" | "Sarah" | "Luc" | "Tous";
type BikeModel = "Adventure" | "Explorer" | "City";

interface MonteurData {
  name: MonteurName;
  velosMontes: number;
  tempsParVelo: number;
  piecesEndommagees: number;
  avatar: string;
  color: string;
}

interface ModelData {
  model: BikeModel;
  quantity: number;
}

const COLORS = ["#CD8A56", "#B87843", "#A66B3A"];

const monteurs = [
  {
    name: "Marc" as MonteurName,
    avatar: "👷",
    color: "from-blue-500 to-cyan-500",
  },
  {
    name: "Sarah" as MonteurName,
    avatar: "👷",
    color: "from-purple-500 to-pink-500",
  },
  {
    name: "Luc" as MonteurName,
    avatar: "👷",
    color: "from-orange-500 to-red-500",
  },
];

export default function Dashboard() {
  const [period, setPeriod] = useState<PeriodType>("jour");
  const [selectedMonteur, setSelectedMonteur] = useState<MonteurName>("Tous");
  const [selectedModel, setSelectedModel] = useState<BikeModel | "Tous">(
    "Tous"
  );
  const [selectedKpiModel, setSelectedKpiModel] = useState<BikeModel | "Tous">(
    "Tous"
  );
  const [dateRange, setDateRange] = useState<{
    from: Date | undefined;
    to: Date | undefined;
  }>({
    from: undefined,
    to: undefined,
  });

  // Mock data - would come from API in real app
  const allData: Record<PeriodType, MonteurData[]> = {
    jour: [
      {
        name: "Marc",
        velosMontes: 5,
        tempsParVelo: 45,
        piecesEndommagees: 1,
        avatar: "👷",
        color: "from-blue-500 to-cyan-500",
      },
      {
        name: "Sarah",
        velosMontes: 7,
        tempsParVelo: 38,
        piecesEndommagees: 0,
        avatar: "👷",
        color: "from-purple-500 to-pink-500",
      },
      {
        name: "Luc",
        velosMontes: 6,
        tempsParVelo: 42,
        piecesEndommagees: 2,
        avatar: "👷",
        color: "from-orange-500 to-red-500",
      },
    ],
    semaine: [
      {
        name: "Marc",
        velosMontes: 28,
        tempsParVelo: 43,
        piecesEndommagees: 3,
        avatar: "👷",
        color: "from-blue-500 to-cyan-500",
      },
      {
        name: "Sarah",
        velosMontes: 35,
        tempsParVelo: 40,
        piecesEndommagees: 2,
        avatar: "👷",
        color: "from-purple-500 to-pink-500",
      },
      {
        name: "Luc",
        velosMontes: 30,
        tempsParVelo: 41,
        piecesEndommagees: 5,
        avatar: "👷",
        color: "from-orange-500 to-red-500",
      },
    ],
    mois: [
      {
        name: "Marc",
        velosMontes: 120,
        tempsParVelo: 44,
        piecesEndommagees: 12,
        avatar: "👷",
        color: "from-blue-500 to-cyan-500",
      },
      {
        name: "Sarah",
        velosMontes: 145,
        tempsParVelo: 39,
        piecesEndommagees: 8,
        avatar: "👷",
        color: "from-purple-500 to-pink-500",
      },
      {
        name: "Luc",
        velosMontes: 128,
        tempsParVelo: 42,
        piecesEndommagees: 15,
        avatar: "👷",
        color: "from-orange-500 to-red-500",
      },
    ],
    annee: [
      {
        name: "Marc",
        velosMontes: 1440,
        tempsParVelo: 43,
        piecesEndommagees: 145,
        avatar: "👷",
        color: "from-blue-500 to-cyan-500",
      },
      {
        name: "Sarah",
        velosMontes: 1740,
        tempsParVelo: 40,
        piecesEndommagees: 95,
        avatar: "👷",
        color: "from-purple-500 to-pink-500",
      },
      {
        name: "Luc",
        velosMontes: 1536,
        tempsParVelo: 41,
        piecesEndommagees: 180,
        avatar: "👷",
        color: "from-orange-500 to-red-500",
      },
    ],
    custom: [
      {
        name: "Marc",
        velosMontes: 45,
        tempsParVelo: 44,
        piecesEndommagees: 5,
        avatar: "👷",
        color: "from-blue-500 to-cyan-500",
      },
      {
        name: "Sarah",
        velosMontes: 52,
        tempsParVelo: 39,
        piecesEndommagees: 3,
        avatar: "👷",
        color: "from-purple-500 to-pink-500",
      },
      {
        name: "Luc",
        velosMontes: 48,
        tempsParVelo: 42,
        piecesEndommagees: 7,
        avatar: "👷",
        color: "from-orange-500 to-red-500",
      },
    ],
  };

  const modelData: Record<PeriodType, ModelData[]> = {
    jour: [
      { model: "Adventure", quantity: 6 },
      { model: "Explorer", quantity: 7 },
      { model: "City", quantity: 5 },
    ],
    semaine: [
      { model: "Adventure", quantity: 28 },
      { model: "Explorer", quantity: 35 },
      { model: "City", quantity: 30 },
    ],
    mois: [
      { model: "Adventure", quantity: 120 },
      { model: "Explorer", quantity: 155 },
      { model: "City", quantity: 118 },
    ],
    annee: [
      { model: "Adventure", quantity: 1450 },
      { model: "Explorer", quantity: 1820 },
      { model: "City", quantity: 1446 },
    ],
    custom: [
      { model: "Adventure", quantity: 45 },
      { model: "Explorer", quantity: 55 },
      { model: "City", quantity: 45 },
    ],
  };

  // Données mensuelles pour le graphique en barres empilées par période et monteur
  const allMonthlyData: Record<
    PeriodType,
    Record<MonteurName, typeof monthlyStackedData>
  > = {
    jour: {
      Tous: [{ month: "Aujourd'hui", Adventure: 6, Explorer: 7, City: 5 }],
      Marc: [{ month: "Aujourd'hui", Adventure: 2, Explorer: 2, City: 1 }],
      Sarah: [{ month: "Aujourd'hui", Adventure: 3, Explorer: 2, City: 2 }],
      Luc: [{ month: "Aujourd'hui", Adventure: 1, Explorer: 3, City: 2 }],
    },
    semaine: {
      Tous: [
        { month: "Lun", Adventure: 5, Explorer: 7, City: 6 },
        { month: "Mar", Adventure: 6, Explorer: 6, City: 7 },
        { month: "Mer", Adventure: 7, Explorer: 8, City: 5 },
        { month: "Jeu", Adventure: 5, Explorer: 6, City: 6 },
        { month: "Ven", Adventure: 8, Explorer: 7, City: 6 },
      ],
      Marc: [
        { month: "Lun", Adventure: 2, Explorer: 2, City: 2 },
        { month: "Mar", Adventure: 2, Explorer: 2, City: 2 },
        { month: "Mer", Adventure: 2, Explorer: 3, City: 1 },
        { month: "Jeu", Adventure: 1, Explorer: 2, City: 2 },
        { month: "Ven", Adventure: 3, Explorer: 2, City: 2 },
      ],
      Sarah: [
        { month: "Lun", Adventure: 2, Explorer: 3, City: 2 },
        { month: "Mar", Adventure: 2, Explorer: 2, City: 3 },
        { month: "Mer", Adventure: 3, Explorer: 3, City: 2 },
        { month: "Jeu", Adventure: 2, Explorer: 2, City: 2 },
        { month: "Ven", Adventure: 3, Explorer: 3, City: 2 },
      ],
      Luc: [
        { month: "Lun", Adventure: 1, Explorer: 2, City: 2 },
        { month: "Mar", Adventure: 2, Explorer: 2, City: 2 },
        { month: "Mer", Adventure: 2, Explorer: 2, City: 2 },
        { month: "Jeu", Adventure: 2, Explorer: 2, City: 2 },
        { month: "Ven", Adventure: 2, Explorer: 2, City: 2 },
      ],
    },
    mois: {
      Tous: [
        { month: "Sem 1", Adventure: 28, Explorer: 35, City: 30 },
        { month: "Sem 2", Adventure: 32, Explorer: 38, City: 28 },
        { month: "Sem 3", Adventure: 30, Explorer: 40, City: 32 },
        { month: "Sem 4", Adventure: 30, Explorer: 42, City: 28 },
      ],
      Marc: [
        { month: "Sem 1", Adventure: 9, Explorer: 11, City: 10 },
        { month: "Sem 2", Adventure: 10, Explorer: 12, City: 9 },
        { month: "Sem 3", Adventure: 10, Explorer: 13, City: 10 },
        { month: "Sem 4", Adventure: 10, Explorer: 14, City: 9 },
      ],
      Sarah: [
        { month: "Sem 1", Adventure: 11, Explorer: 13, City: 11 },
        { month: "Sem 2", Adventure: 12, Explorer: 14, City: 10 },
        { month: "Sem 3", Adventure: 11, Explorer: 15, City: 12 },
        { month: "Sem 4", Adventure: 11, Explorer: 16, City: 10 },
      ],
      Luc: [
        { month: "Sem 1", Adventure: 8, Explorer: 11, City: 9 },
        { month: "Sem 2", Adventure: 10, Explorer: 12, City: 9 },
        { month: "Sem 3", Adventure: 9, Explorer: 12, City: 10 },
        { month: "Sem 4", Adventure: 9, Explorer: 12, City: 9 },
      ],
    },
    annee: {
      Tous: [
        { month: "Jan", Adventure: 120, Explorer: 155, City: 118 },
        { month: "Fév", Adventure: 110, Explorer: 145, City: 125 },
        { month: "Mar", Adventure: 135, Explorer: 160, City: 115 },
        { month: "Avr", Adventure: 125, Explorer: 150, City: 120 },
        { month: "Mai", Adventure: 140, Explorer: 170, City: 130 },
        { month: "Juin", Adventure: 130, Explorer: 160, City: 125 },
        { month: "Juil", Adventure: 145, Explorer: 175, City: 135 },
        { month: "Août", Adventure: 115, Explorer: 140, City: 110 },
        { month: "Sep", Adventure: 135, Explorer: 165, City: 128 },
        { month: "Oct", Adventure: 125, Explorer: 155, City: 120 },
        { month: "Nov", Adventure: 140, Explorer: 170, City: 132 },
        { month: "Déc", Adventure: 130, Explorer: 175, City: 128 },
      ],
      Marc: [
        { month: "Jan", Adventure: 38, Explorer: 50, City: 38 },
        { month: "Fév", Adventure: 35, Explorer: 47, City: 40 },
        { month: "Mar", Adventure: 43, Explorer: 52, City: 37 },
        { month: "Avr", Adventure: 40, Explorer: 48, City: 39 },
        { month: "Mai", Adventure: 45, Explorer: 55, City: 42 },
        { month: "Juin", Adventure: 42, Explorer: 52, City: 40 },
        { month: "Juil", Adventure: 47, Explorer: 57, City: 44 },
        { month: "Août", Adventure: 37, Explorer: 45, City: 36 },
        { month: "Sep", Adventure: 43, Explorer: 53, City: 41 },
        { month: "Oct", Adventure: 40, Explorer: 50, City: 39 },
        { month: "Nov", Adventure: 45, Explorer: 55, City: 43 },
        { month: "Déc", Adventure: 42, Explorer: 57, City: 41 },
      ],
      Sarah: [
        { month: "Jan", Adventure: 42, Explorer: 55, City: 42 },
        { month: "Fév", Adventure: 38, Explorer: 52, City: 45 },
        { month: "Mar", Adventure: 48, Explorer: 57, City: 41 },
        { month: "Avr", Adventure: 44, Explorer: 53, City: 43 },
        { month: "Mai", Adventure: 49, Explorer: 60, City: 46 },
        { month: "Juin", Adventure: 46, Explorer: 57, City: 44 },
        { month: "Juil", Adventure: 51, Explorer: 62, City: 48 },
        { month: "Août", Adventure: 40, Explorer: 50, City: 39 },
        { month: "Sep", Adventure: 48, Explorer: 58, City: 46 },
        { month: "Oct", Adventure: 44, Explorer: 55, City: 43 },
        { month: "Nov", Adventure: 49, Explorer: 60, City: 47 },
        { month: "Déc", Adventure: 46, Explorer: 62, City: 46 },
      ],
      Luc: [
        { month: "Jan", Adventure: 40, Explorer: 50, City: 38 },
        { month: "Fév", Adventure: 37, Explorer: 46, City: 40 },
        { month: "Mar", Adventure: 44, Explorer: 51, City: 37 },
        { month: "Avr", Adventure: 41, Explorer: 49, City: 38 },
        { month: "Mai", Adventure: 46, Explorer: 55, City: 42 },
        { month: "Juin", Adventure: 42, Explorer: 51, City: 41 },
        { month: "Juil", Adventure: 47, Explorer: 56, City: 43 },
        { month: "Août", Adventure: 38, Explorer: 45, City: 35 },
        { month: "Sep", Adventure: 44, Explorer: 54, City: 41 },
        { month: "Oct", Adventure: 41, Explorer: 50, City: 38 },
        { month: "Nov", Adventure: 46, Explorer: 55, City: 42 },
        { month: "Déc", Adventure: 42, Explorer: 56, City: 41 },
      ],
    },
    custom: {
      Tous: [
        { month: "Sem 1", Adventure: 11, Explorer: 14, City: 12 },
        { month: "Sem 2", Adventure: 12, Explorer: 15, City: 11 },
        { month: "Sem 3", Adventure: 11, Explorer: 13, City: 12 },
        { month: "Sem 4", Adventure: 11, Explorer: 13, City: 10 },
      ],
      Marc: [
        { month: "Sem 1", Adventure: 4, Explorer: 5, City: 4 },
        { month: "Sem 2", Adventure: 4, Explorer: 5, City: 4 },
        { month: "Sem 3", Adventure: 3, Explorer: 4, City: 4 },
        { month: "Sem 4", Adventure: 4, Explorer: 4, City: 3 },
      ],
      Sarah: [
        { month: "Sem 1", Adventure: 4, Explorer: 5, City: 4 },
        { month: "Sem 2", Adventure: 5, Explorer: 6, City: 4 },
        { month: "Sem 3", Adventure: 4, Explorer: 5, City: 4 },
        { month: "Sem 4", Adventure: 4, Explorer: 5, City: 4 },
      ],
      Luc: [
        { month: "Sem 1", Adventure: 3, Explorer: 4, City: 4 },
        { month: "Sem 2", Adventure: 3, Explorer: 4, City: 3 },
        { month: "Sem 3", Adventure: 4, Explorer: 4, City: 4 },
        { month: "Sem 4", Adventure: 3, Explorer: 4, City: 3 },
      ],
    },
  };

  const currentData = useMemo(() => {
    const data = allData[period];
    if (selectedMonteur === "Tous") {
      return data;
    }
    return data.filter((m) => m.name === selectedMonteur);
  }, [period, selectedMonteur]);

  const monthlyStackedData = useMemo(() => {
    return allMonthlyData[period][selectedMonteur];
  }, [period, selectedMonteur]);

  // Calcul dynamique de la graduation par intervalles de 25
  const chartYAxisConfig = useMemo(() => {
    const maxValue = Math.max(
      ...monthlyStackedData.map(
        (d) => (d.Adventure || 0) + (d.Explorer || 0) + (d.City || 0)
      )
    );
    const maxTick = Math.ceil(maxValue / 25) * 25;
    const ticks = [];
    for (let i = 0; i <= maxTick; i += 25) {
      ticks.push(i);
    }
    return { domain: [0, maxTick], ticks };
  }, [monthlyStackedData]);

  const velosPieData = useMemo(() => {
    return currentData.map((m) => ({
      name: m.name,
      value: m.velosMontes,
    }));
  }, [currentData]);

  const piecesPieData = useMemo(() => {
    return currentData.map((m) => ({
      name: m.name,
      value: m.piecesEndommagees,
    }));
  }, [currentData]);

  const totalVelos = useMemo(() => {
    if (selectedKpiModel === "Tous") {
      return currentData.reduce((sum, m) => sum + m.velosMontes, 0);
    } else {
      // Calculer le total pour le modèle sélectionné
      return monthlyStackedData.reduce(
        (sum, d) => sum + (d[selectedKpiModel] || 0),
        0
      );
    }
  }, [currentData, selectedKpiModel, monthlyStackedData]);

  const totalPieces = currentData.reduce(
    (sum, m) => sum + m.piecesEndommagees,
    0
  );
  const avgTempsParVelo =
    currentData.length > 0
      ? Math.round(
          currentData.reduce((sum, m) => sum + m.tempsParVelo, 0) /
            currentData.length
        )
      : 0;

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Main Content */}
      <div className="p-6">
        {/* Filters */}
        <div className="bg-white rounded-lg border border-gray-200 p-6 mb-6">
          {/* Period and Monteur Filters on same line */}
          <div className="flex items-center justify-between">
            {/* Monteur Filter */}
            <div className="flex gap-3">
              {(["Tous", "Marc", "Sarah", "Luc"] as MonteurName[]).map(
                (monteur) => (
                  <button
                    key={monteur}
                    onClick={() => setSelectedMonteur(monteur)}
                    className={`px-4 py-2 rounded-lg border transition-all ${
                      selectedMonteur === monteur
                        ? "bg-slate-800 text-white border-slate-800"
                        : "bg-white text-gray-700 border-gray-300 hover:border-slate-800 hover:text-slate-800"
                    }`}
                  >
                    <User className="w-4 h-4 inline mr-2" />
                    {monteur}
                  </button>
                )
              )}
            </div>

            {/* Period Buttons */}
            <div className="flex gap-3">
              {(["jour", "semaine", "mois", "annee"] as PeriodType[]).map(
                (p) => (
                  <button
                    key={p}
                    onClick={() => setPeriod(p)}
                    className={`px-6 py-2 rounded-lg border transition-all ${
                      period === p
                        ? "bg-blue-600 text-white border-blue-600"
                        : "bg-white text-gray-700 border-gray-300 hover:border-blue-600 hover:text-blue-600"
                    }`}
                  >
                    {p.charAt(0).toUpperCase() + p.slice(1)}
                  </button>
                )
              )}
              <Popover>
                <PopoverTrigger
                  className={`px-4 py-2 rounded-lg border transition-all ${
                    period === "custom"
                      ? "bg-blue-600 text-white border-blue-600"
                      : "bg-white text-gray-700 border-gray-300 hover:border-blue-600 hover:text-blue-600"
                  }`}
                >
                  <CalendarIcon className="w-5 h-5" />
                </PopoverTrigger>
                <PopoverContent className="w-auto p-0" align="end">
                  <div className="p-4">
                    <div className="text-sm font-medium text-slate-700 mb-3">
                      Sélectionner une période
                    </div>
                    <CustomCalendar
                      mode="range"
                      selected={
                        dateRange.from || dateRange.to
                          ? { from: dateRange.from, to: dateRange.to }
                          : undefined
                      }
                      onSelect={(range) => {
                        if (range?.from) {
                          setDateRange({ from: range.from, to: range.to });
                          if (range.from && range.to) {
                            setPeriod("custom");
                          }
                        } else {
                          setDateRange({ from: undefined, to: undefined });
                        }
                      }}
                      locale={fr}
                      numberOfMonths={2}
                    />
                    {dateRange.from && dateRange.to && (
                      <div className="mt-3 p-3 bg-blue-50 rounded-lg text-sm text-slate-700">
                        <div className="font-medium">
                          Période sélectionnée :
                        </div>
                        <div className="mt-1">
                          Du{" "}
                          {format(dateRange.from, "dd MMMM yyyy", {
                            locale: fr,
                          })}{" "}
                          au{" "}
                          {format(dateRange.to, "dd MMMM yyyy", { locale: fr })}
                        </div>
                      </div>
                    )}
                  </div>
                </PopoverContent>
              </Popover>
            </div>
          </div>
        </div>

        {/* Main Dashboard */}
        <div className="grid grid-cols-1 gap-6 mb-6">
          {/* Table */}
          <div className="bg-white rounded-lg shadow border border-slate-200 overflow-hidden">
            <div className="overflow-auto">
              <table
                className="w-full border-collapse"
                style={{ overflow: "visible" }}
              >
                <thead>
                  <tr>
                    <th className="bg-slate-50 p-4 sticky left-0 z-20 min-w-[140px] border-b-2 border-r border-slate-300">
                      <div className="flex items-center gap-2 text-sm font-semibold text-slate-700">
                        <User className="w-4 h-4" />
                        MONTEUR
                      </div>
                    </th>
                    <th
                      className="bg-slate-50 min-w-[180px] border-b-2 border-r border-slate-300"
                      style={{ padding: "12px 0px" }}
                    >
                      <div
                        className="text-center font-bold text-[14px]"
                        style={{ color: "oklch(0.21 0.034 264.665)" }}
                      >
                        VÉLOS MONTÉS
                      </div>
                    </th>
                    <th
                      className="bg-slate-50 min-w-[180px] border-b-2 border-r border-slate-300"
                      style={{ padding: "12px 0px" }}
                    >
                      <div
                        className="text-center font-bold text-[14px]"
                        style={{ color: "oklch(0.21 0.034 264.665)" }}
                      >
                        TEMPS MOYEN PAR VÉLO (MIN)
                      </div>
                    </th>
                    <th
                      className="bg-slate-50 min-w-[180px] border-b-2 border-r border-slate-300"
                      style={{ padding: "12px 0px" }}
                    >
                      <div
                        className="text-center font-bold text-[14px]"
                        style={{ color: "oklch(0.21 0.034 264.665)" }}
                      >
                        PIÈCES ENDOMMAGÉES
                      </div>
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {currentData.map((monteur, index) => (
                    <tr
                      key={monteur.name}
                      className="hover:bg-slate-50/50 transition-colors"
                      style={{ overflow: "visible" }}
                    >
                      <td className="bg-white sticky left-0 z-10 p-0 border-r-2 border-slate-200">
                        <div className="flex flex-col items-center justify-center h-28 gap-2 p-3">
                          <div className="w-12 h-12 rounded bg-slate-600 flex items-center justify-center text-xl">
                            {monteur.avatar}
                          </div>
                          <div className="font-semibold text-sm text-slate-700">
                            {monteur.name.toUpperCase()}
                          </div>
                        </div>
                      </td>
                      <td className="bg-white p-0 relative h-28 border-r border-b border-slate-100 overflow-visible">
                        <div className="flex items-center justify-center h-full">
                          <span className="font-bold text-xl text-blue-600">
                            {monteur.velosMontes}
                          </span>
                        </div>
                      </td>
                      <td className="bg-white p-0 relative h-28 border-r border-b border-slate-100 overflow-visible">
                        <div className="flex items-center justify-center h-full">
                          <span className="text-lg text-slate-700">
                            {monteur.tempsParVelo}
                          </span>
                        </div>
                      </td>
                      <td className="bg-white p-0 relative h-28 border-r border-b border-slate-100 overflow-visible">
                        <div className="flex items-center justify-center h-full">
                          <span className="text-lg text-slate-700">
                            {monteur.piecesEndommagees}
                          </span>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        {/* Charts Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Left column - KPI Cards */}
          <div className="flex flex-col gap-4 h-full">
            {/* Total Vélos Montés KPI */}
            <div className="bg-white rounded-lg border border-gray-200 p-4 flex-1 flex flex-col">
              <h3 className="text-xs font-semibold text-slate-600 mb-3">
                Total vélos montés
              </h3>
              <div className="flex gap-2 mb-3">
                {(
                  ["Tous", "Adventure", "Explorer", "City"] as (
                    | BikeModel
                    | "Tous"
                  )[]
                ).map((model) => (
                  <button
                    key={model}
                    onClick={() => setSelectedKpiModel(model)}
                    className={`px-3 py-1 rounded-md border text-sm transition-all ${
                      selectedKpiModel === model
                        ? "bg-blue-600 text-white border-blue-600"
                        : "bg-white text-gray-700 border-gray-300 hover:border-blue-600 hover:text-blue-600"
                    }`}
                  >
                    {model}
                  </button>
                ))}
              </div>
              <div className="flex items-center justify-center flex-1">
                <div className="text-center">
                  <div className="text-5xl font-bold text-blue-600">
                    {totalVelos}
                  </div>
                  <div className="text-sm text-slate-500 mt-2">
                    Vélos produits
                  </div>
                </div>
              </div>
            </div>

            {/* Total Pièces Endommagées KPI */}
            <div className="bg-white rounded-lg border border-gray-200 p-4 flex-1 flex flex-col justify-center">
              <h3 className="text-xs font-semibold text-slate-600 mb-3">
                Pièces endommagées
              </h3>
              <div className="flex items-center justify-center flex-1">
                <div className="text-center">
                  <div className="text-5xl font-bold text-red-600">
                    {totalPieces}
                  </div>
                  <div className="text-sm text-slate-500 mt-2">
                    Pièces endommagées
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Vélos par modèle (Barres empilées) - 2 columns wide */}
          <div className="bg-white rounded-lg border border-gray-200 p-6 lg:col-span-2">
            <div className="flex justify-between items-center mb-6">
              <h3 className="font-bold text-slate-800">
                Vélos produits par mois et modèle
              </h3>
              <div className="flex gap-2">
                {(
                  ["Tous", "Adventure", "Explorer", "City"] as (
                    | BikeModel
                    | "Tous"
                  )[]
                ).map((model) => (
                  <button
                    key={model}
                    onClick={() => setSelectedModel(model)}
                    className={`px-3 py-1 rounded-md border text-sm transition-all ${
                      selectedModel === model
                        ? "bg-blue-600 text-white border-blue-600"
                        : "bg-white text-gray-700 border-gray-300 hover:border-blue-600 hover:text-blue-600"
                    }`}
                  >
                    {model}
                  </button>
                ))}
              </div>
            </div>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={monthlyStackedData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="month" />
                <YAxis {...chartYAxisConfig} />
                <Tooltip />
                <Legend />
                {(selectedModel === "Tous" ||
                  selectedModel === "Adventure") && (
                  <Bar
                    dataKey="Adventure"
                    stackId="stack"
                    fill="#1E3A8A"
                    name="Adventure"
                  />
                )}
                {(selectedModel === "Tous" || selectedModel === "Explorer") && (
                  <Bar
                    dataKey="Explorer"
                    stackId="stack"
                    fill="#06B6D4"
                    name="Explorer"
                  />
                )}
                {(selectedModel === "Tous" || selectedModel === "City") && (
                  <Bar
                    dataKey="City"
                    stackId="stack"
                    fill="#BFDBFE"
                    name="City"
                  />
                )}
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </div>
  );
}
