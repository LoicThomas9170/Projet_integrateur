import React from "react";

interface MenuItem {
  id: number;
  label: string;
  path: string; // <-- On ajoute le chemin ici
}

interface MainMenuProps {
  onMenuItemClick?: (path: string) => void; // <-- On passe maintenant le path
}

export function MainMenu({ onMenuItemClick }: MainMenuProps) {
  const menuItems: MenuItem[] = [
    { id: 1, label: "Gestion planning", path: "/Gestion_planning" },
    { id: 2, label: "Consultation planning", path: "/Consultation_planning" },
    { id: 3, label: "Dashboard", path: "/Dashboard" },
    {
      id: 4,
      label: "Gestion des Stocks et Commandes",
      path: "/Gestion_stocks",
    },
    { id: 5, label: "Connexion", path: "/Connexion" },
    { id: 6, label: "Configuration & Devis", path: "/Configuration" },
    {
      id: 7,
      label: "Premier écran production",
      path: "/Premier_ecran_production",
    },
  ];

  return (
    <div className="w-full px-6 py-8">
      <div className="bg-white border-2 border-purple-500 rounded-3xl px-16 py-12">
        <ul className="space-y-8">
          {menuItems.map((item) => (
            <li key={item.id}>
              <button
                onClick={() => onMenuItemClick?.(item.path)} // On envoie le path au clic
                className="text-left w-full hover:text-purple-600 transition-colors text-4xl font-bold"
              >
                <span className="text-purple-500">{item.id}.</span>
                <span className="ml-3">{item.label}</span>
              </button>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
