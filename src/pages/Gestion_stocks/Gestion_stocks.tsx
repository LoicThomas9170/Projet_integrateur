import React, { useState } from "react";
import { ChevronLeft, Package, Search, Save, Pencil } from "lucide-react";

interface StockItem {
  id: string;
  name: string;
  stock: number;
  minStock: string;
  maxStock: string;
  autoOrder: string;
  autoOrderDate: string;
  manualOrder: string;
}

export default function Gestion_stocks() {
  const [searchQuery, setSearchQuery] = useState("");
  const [editableAutoOrder, setEditableAutoOrder] = useState<{
    [key: string]: boolean;
  }>({});
  const [stockItems, setStockItems] = useState<StockItem[]>([
    {
      id: "1",
      name: "Guidon Adventure Rouge",
      stock: 75,
      minStock: "50",
      maxStock: "100",
      autoOrder: "",
      autoOrderDate: "",
      manualOrder: "",
    },
    {
      id: "2",
      name: 'Cadre Adventure 28"',
      stock: 65,
      minStock: "40",
      maxStock: "80",
      autoOrder: "",
      autoOrderDate: "",
      manualOrder: "",
    },
    {
      id: "3",
      name: "Selle Explorer",
      stock: 45,
      minStock: "45",
      maxStock: "90",
      autoOrder: "",
      autoOrderDate: "",
      manualOrder: "",
    },
    {
      id: "4",
      name: 'Roue 26"',
      stock: 25,
      minStock: "30",
      maxStock: "70",
      autoOrder: "",
      autoOrderDate: "",
      manualOrder: "",
    },
  ]);

  const getStockColor = (stock: number, minStock: string, maxStock: string) => {
    const min = parseInt(minStock) || 0;
    const max = parseInt(maxStock) || 0;

    if (!minStock || !maxStock) {
      return "bg-gray-100";
    }

    // Rouge : en-dessous du min ou au-dessus du max
    if (stock < min || stock > max) {
      return "bg-red-100";
    }

    // Orange : égal au min ou au max
    if (stock === min || stock === max) {
      return "bg-orange-100";
    }

    // Vert : entre min et max
    return "bg-green-100";
  };

  const handleInputChange = (
    id: string,
    field: keyof StockItem,
    value: string
  ) => {
    setStockItems((items) =>
      items.map((item) => {
        if (item.id === id) {
          if (field === "stock") {
            return { ...item, [field]: parseInt(value) || 0 };
          }
          return { ...item, [field]: value };
        }
        return item;
      })
    );
  };

  const toggleAutoOrderEdit = (id: string) => {
    setEditableAutoOrder((prev) => ({
      ...prev,
      [id]: !prev[id],
    }));
  };

  const filteredItems =
    searchQuery.length >= 3
      ? stockItems.filter((item) =>
          item.name.toLowerCase().includes(searchQuery.toLowerCase())
        )
      : stockItems;

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Main Content */}
      <div className="p-6">
        <div className="bg-white rounded-lg border border-gray-300 shadow-sm overflow-hidden">
          {/* Search Bar */}
          <div className="p-4 border-b border-gray-300">
            <div className="flex items-center gap-3">
              <div className="relative flex-1 max-w-xs">
                <input
                  type="text"
                  placeholder="Rechercher..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full px-4 py-2 pr-10 border-2 border-gray-900 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
                <Search className="absolute right-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-600" />
              </div>
            </div>
          </div>

          {/* Table */}
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b-2 border-gray-900">
                  <th className="px-4 py-3 text-left bg-white">NomPièce</th>
                  <th className="px-4 py-3 text-center bg-white">Stock</th>
                  <th className="px-4 py-3 text-center bg-white">Min/Max</th>
                  <th className="px-4 py-3 text-center bg-white">
                    Commande
                    <br />
                    automatique
                  </th>
                  <th className="px-4 py-3 text-center bg-white">
                    Date comm.
                    <br />
                    auto
                  </th>
                  <th className="px-4 py-3 text-center bg-white">
                    Commande
                    <br />
                    manuelle
                  </th>
                </tr>
              </thead>
              <tbody>
                {filteredItems.map((item, index) => (
                  <tr
                    key={item.id}
                    className={`border-b-2 border-gray-900 ${
                      index % 2 === 0 ? "bg-white" : "bg-gray-50"
                    }`}
                  >
                    <td className="px-4 py-4">
                      <div className="font-bold">{item.name}</div>
                    </td>
                    <td className="px-4 py-4">
                      <div className="flex justify-center">
                        <input
                          type="number"
                          value={item.stock}
                          onChange={(e) =>
                            handleInputChange(item.id, "stock", e.target.value)
                          }
                          className={`w-20 px-2 py-2 border border-gray-400 rounded text-center ${getStockColor(
                            item.stock,
                            item.minStock,
                            item.maxStock
                          )}`}
                        />
                      </div>
                    </td>
                    <td className="px-4 py-4">
                      <div className="flex flex-col gap-1 items-center">
                        <input
                          type="text"
                          value={item.minStock}
                          onChange={(e) =>
                            handleInputChange(
                              item.id,
                              "minStock",
                              e.target.value
                            )
                          }
                          className="w-20 px-2 py-1 border border-gray-400 rounded text-center text-sm"
                        />
                        <input
                          type="text"
                          value={item.maxStock}
                          onChange={(e) =>
                            handleInputChange(
                              item.id,
                              "maxStock",
                              e.target.value
                            )
                          }
                          className="w-20 px-2 py-1 border border-gray-400 rounded text-center text-sm"
                        />
                      </div>
                    </td>
                    <td className="px-4 py-4">
                      <div className="flex justify-center gap-2 items-center">
                        <input
                          type="text"
                          value={item.autoOrder}
                          onChange={(e) =>
                            handleInputChange(
                              item.id,
                              "autoOrder",
                              e.target.value
                            )
                          }
                          disabled={!editableAutoOrder[item.id]}
                          className={`w-24 px-2 py-2 border border-gray-400 rounded text-center ${
                            editableAutoOrder[item.id]
                              ? "bg-white"
                              : "bg-gray-200 cursor-not-allowed"
                          }`}
                        />
                        <button
                          onClick={() => toggleAutoOrderEdit(item.id)}
                          className="p-1 hover:bg-gray-200 rounded transition-colors"
                        >
                          <Pencil className="w-4 h-4 text-gray-600" />
                        </button>
                      </div>
                    </td>
                    <td className="px-4 py-4">
                      <div className="flex justify-center">
                        <input
                          type="text"
                          value={item.autoOrderDate}
                          onChange={(e) =>
                            handleInputChange(
                              item.id,
                              "autoOrderDate",
                              e.target.value
                            )
                          }
                          className="w-28 px-2 py-2 border border-gray-400 rounded text-center"
                        />
                      </div>
                    </td>
                    <td className="px-4 py-4">
                      <div className="flex justify-center">
                        <input
                          type="text"
                          value={item.manualOrder}
                          onChange={(e) =>
                            handleInputChange(
                              item.id,
                              "manualOrder",
                              e.target.value
                            )
                          }
                          className="w-28 px-2 py-2 border border-gray-400 rounded text-center"
                        />
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Save Button */}
          <div className="p-4 flex justify-end border-t border-gray-300">
            <button className="flex items-center gap-2 px-6 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 transition-colors">
              <Save className="w-4 h-4" />
              Enregistrer
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
