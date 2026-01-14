import React from "react";

import { Routes, Route, useNavigate } from "react-router-dom";
import { useLocation } from "react-router-dom";

import { Header } from "./components/Header";
import { MainMenu } from "./components/MainMenu";

import Gestion_planning from "./pages/Gestion_planning/Gestion_planning";
import Consultation_planning from "./pages/Consultation_planning/Consultation_planning";
import Dashboard from "./pages/Dashboard/Dashboard";
import Gestion_stocks from "./pages/Gestion_stocks/Gestion_stocks";
import Connexion from "./pages/Connexion/Connexion";
import Configuration from "./pages/Configuration/Configuration";
import Premier_ecran_production from "./pages/Premier_ecran_production/Premier_ecran_production";

//import Dashboard from "./pages/Dashboard/Dashboard"; // Une fois que vous l'aurez ajouté

export default function App() {
  const location = useLocation();
  const navigate = useNavigate();

  // Petit dictionnaire pour les titres
  const titles: Record<string, string> = {
    "/": "Menu Principal",
    "/Gestion_planning": "Gestion Planning",
    "/Consultation_planning": "Consultation planning",
    "/Dashboard": "Dashboard",
    "/Gestion_stocks": "Gestion des Stocks et Commandes",
    "/Connexion": "Connexion",
    "/Configuration": "Configuration & Devis",
    "/Premier_ecran_production": "Consultation Planning > Montage",
  };

  // 2. Utilisation d'une détection plus souple
  // On nettoie le pathname (enlève le slash de fin s'il existe)
  const cleanPath =
    location.pathname.endsWith("/") && location.pathname !== "/"
      ? location.pathname.slice(0, -1)
      : location.pathname;

  const currentTitle = titles[cleanPath] || "Application Usine";

  return (
    <div className="min-h-screen bg-gray-50">
      <Header title={currentTitle} />

      <main>
        <Routes>
          {/* Page d'accueil : on affiche seulement le Menu */}
          <Route
            path="/"
            element={<MainMenu onMenuItemClick={(path) => navigate(path)} />}
          />

          {/* Les autres pages */}
          <Route path="/Gestion_planning" element={<Gestion_planning />} />
          <Route
            path="/Consultation_planning"
            element={<Consultation_planning />}
          />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/Gestion_stocks" element={<Gestion_stocks />} />
          <Route path="/Connexion" element={<Connexion />} />
          <Route path="/Configuration" element={<Configuration />} />
          <Route
            path="/Premier_ecran_production"
            element={<Premier_ecran_production />}
          />
        </Routes>
      </main>
    </div>
  );
}
