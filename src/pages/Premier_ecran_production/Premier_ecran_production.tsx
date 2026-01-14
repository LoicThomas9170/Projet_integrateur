import { ArrowLeft, ChevronLeft, ChevronRight, Calendar } from "lucide-react";
import { BikePartRow } from "./components/BikePartRow";
import React from "react";

export default function App() {
  const bikeParts = [
    {
      id: 1,
      image:
        "https://images.unsplash.com/photo-1595726504173-29ed8ce3bce0?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxiaWN5Y2xlJTIwd2hlZWwlMjBzaW5nbGV8ZW58MXx8fHwxNzY2NjYzNzc5fDA&ixlib=rb-4.1.0&q=80&w=1080",
      label: "ROUE",
      details: 'Adventure 28"',
      location: "A11",
      quantity: 2,
    },
    {
      id: 2,
      image:
        "https://images.unsplash.com/photo-1710176066105-32d66152111a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxiaWN5Y2xlJTIwaGFuZGxlYmFyJTIwaXNvbGF0ZWR8ZW58MXx8fHwxNzY2NjYzNzgwfDA&ixlib=rb-4.1.0&q=80&w=1080",
      label: "GUIDON",
      details: "Adventure Rouge",
      location: "B12",
      quantity: 1,
    },
    {
      id: 3,
      image:
        "https://images.unsplash.com/photo-1664811047243-bad6074d1901?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxiaWtlJTIwc2FkZGxlJTIwaXNvbGF0ZWR8ZW58MXx8fHwxNzY2NjYzNzgwfDA&ixlib=rb-4.1.0&q=80&w=1080",
      label: "CADRE",
      details: 'Adventure Rouge 28"',
      location: "B08",
      quantity: 1,
    },
  ];

  return (
    <div className="h-screen bg-gray-50 flex flex-col">
      {/* Main Content */}
      <main className="flex-1 px-6 py-4 overflow-hidden">
        <div className="bg-white rounded-3xl shadow-sm border border-slate-200 h-full flex flex-col overflow-hidden">
          {/* Title Bar */}
          <div className="bg-white border-b-2 border-slate-300 px-12 py-5">
            <h1 className="text-4xl">Montage du vélo – Étape 1</h1>
            <p className="text-gray-600 mt-1 text-lg">
              Commande #7 · Vélo 7.1 · Modèle Adventure 28"
            </p>
          </div>

          {/* Content Area */}
          <div className="flex-1 p-10 overflow-hidden flex flex-col">
            <div className="flex gap-10 flex-1 overflow-hidden">
              {/* Left side - Parts list */}
              <div className="flex-1 overflow-y-auto pr-4 custom-scrollbar">
                {bikeParts.map((part) => (
                  <BikePartRow
                    key={part.id}
                    image={part.image}
                    label={part.label}
                    details={part.details}
                    location={part.location}
                    quantity={part.quantity}
                  />
                ))}
              </div>

              {/* Right side - Freez button */}
              <div className="flex items-center justify-center flex-shrink-0">
                <button
                  onClick={() => {}}
                  className="w-56 h-56 rounded-full border-2 border-blue-600 bg-gradient-to-br from-blue-50 to-white hover:from-blue-100 hover:to-blue-50 transition-all shadow-lg hover:shadow-xl flex items-center justify-center uppercase text-3xl tracking-widest text-blue-600"
                >
                  FREEZ
                </button>
              </div>
            </div>

            {/* Bottom Navigation */}
            <div className="flex justify-end gap-4 mt-6 pt-5 border-t border-slate-200">
              <button className="px-10 py-3.5 border-2 border-gray-900 rounded-lg hover:bg-gray-100 transition-colors uppercase flex items-center gap-2 text-lg">
                <ChevronLeft className="w-5 h-5" />
                Retour
              </button>
              <button className="px-10 py-3.5 bg-gray-900 text-white border-2 border-gray-900 rounded-lg hover:bg-gray-800 transition-colors uppercase flex items-center gap-2 text-lg">
                Suivant
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
