import { useState } from "react";
import {
  ChevronLeft,
  Bike,
  ShoppingCart,
  Trash2,
  Pencil,
  Search,
  Save,
  User,
} from "lucide-react";
import { ImageWithFallback } from "./components/figma/ImageWithFallback";
import React from "react";

interface Option {
  id: string;
  label: string;
  price: number;
  subOptions?: { value: string; label: string; extraPrice?: number }[];
}

interface CartItem {
  id: string;
  model: "City" | "Explorer" | "Adventure";
  color: "Noir" | "Bleu" | "Rouge";
  size: '26"' | '28"';
  saddle: string;
  options: string[];
  optionVariants: Record<string, string>;
  quantity: number;
  priceHTVA: number;
  priceTVAC: number;
}

const options: Option[] = [
  {
    id: "fenders",
    label: "Garde-boues",
    price: 45,
    subOptions: [
      { value: "standard", label: "Standard" },
      { value: "large", label: "Larges", extraPrice: 15 },
      { value: "reinforced", label: "Renforcé", extraPrice: 25 },
    ],
  },
  {
    id: "baggage",
    label: "Porte-bagages",
    price: 85,
    subOptions: [
      { value: "standard", label: "Standard" },
      { value: "reinforced", label: "Renforcé", extraPrice: 20 },
    ],
  },
  { id: "light", label: "Éclairage LED", price: 65 },
];

export default function Configuration() {
  const [selectedModel, setSelectedModel] = useState<
    "City" | "Explorer" | "Adventure"
  >("Adventure");
  const [selectedColor, setSelectedColor] = useState<"Noir" | "Bleu" | "Rouge">(
    "Bleu"
  );
  const [selectedSize, setSelectedSize] = useState<'26"' | '28"'>('26"');
  const [selectedSaddle, setSelectedSaddle] = useState("Confort");
  const [selectedOptions, setSelectedOptions] = useState<string[]>([]);
  const [optionVariants, setOptionVariants] = useState<Record<string, string>>(
    {}
  );
  const [showQuantityModal, setShowQuantityModal] = useState(false);
  const [showTechSheet, setShowTechSheet] = useState(false);
  const [showCartModal, setShowCartModal] = useState(false);
  const [selectedQuantity, setSelectedQuantity] = useState<number>(4);
  const [customQuantity, setCustomQuantity] = useState<string>("");
  const [cart, setCart] = useState<CartItem[]>([]);
  const [showQuoteScreen, setShowQuoteScreen] = useState(false);
  const [quoteNumber] = useState("SO001");

  // Client information states
  const [companyName, setCompanyName] = useState("");
  const [companyAddress, setCompanyAddress] = useState("");
  const [companyVAT, setCompanyVAT] = useState("");
  const [companyEmail, setCompanyEmail] = useState("");
  const [paymentConditions, setPaymentConditions] = useState("");
  const [showSuggestions, setShowSuggestions] = useState(false);

  // Fictive client database
  const clientDatabase = [
    {
      name: "Carrefour Belgium",
      address: "Rue de la Régence 45, 1000 Bruxelles",
      vat: "BE0456.012.345",
      email: "contact@carrefour.be",
      paymentConditions: "30 jours",
    },
    {
      name: "Delhaize Group",
      address: "Square Marie Curie 40, 1070 Bruxelles",
      vat: "BE0402.206.045",
      email: "info@delhaize.be",
      paymentConditions: "30 jours",
    },
    {
      name: "Colruyt Group",
      address: "Edingensesteenweg 196, 1500 Halle",
      vat: "BE0400.378.485",
      email: "contact@colruyt.be",
      paymentConditions: "30 jours",
    },
  ];

  const handleCompanyNameChange = (value: string) => {
    setCompanyName(value);
    if (value.length >= 3) {
      setShowSuggestions(true);
    } else {
      setShowSuggestions(false);
    }
  };

  const selectClient = (client: (typeof clientDatabase)[0]) => {
    setCompanyName(client.name);
    setCompanyAddress(client.address);
    setCompanyVAT(client.vat);
    setCompanyEmail(client.email);
    setPaymentConditions(client.paymentConditions);
    setShowSuggestions(false);
  };

  const filteredClients = clientDatabase.filter(
    (client) =>
      client.name.toLowerCase().includes(companyName.toLowerCase()) &&
      companyName.length >= 3
  );

  const basePrice = 949;
  const totalPrice =
    basePrice +
    selectedOptions.reduce((sum, optionId) => {
      const option = options.find((opt) => opt.id === optionId);
      return (
        sum +
        (option?.price || 0) +
        (option?.subOptions?.find(
          (subOpt) => subOpt.value === optionVariants[optionId]
        )?.extraPrice || 0)
      );
    }, 0);

  const priceHTVA = totalPrice;
  const tvaAmount = totalPrice * 0.21;
  const priceTVAC = totalPrice + tvaAmount;

  const toggleOption = (optionId: string) => {
    setSelectedOptions((prev) =>
      prev.includes(optionId)
        ? prev.filter((id) => id !== optionId)
        : [...prev, optionId]
    );
  };

  const quantityOptions = [3, 4, 5, 10, 15, 20];

  const calculateTotalForQuantity = (quantity: number) => {
    return (priceTVAC * quantity).toFixed(0);
  };

  const handleConfirmQuantity = (quantity?: number) => {
    const finalQuantity =
      quantity ||
      (customQuantity ? parseInt(customQuantity) : selectedQuantity);
    console.log(
      `Ajout au devis: ${finalQuantity} vélo(s) - Total: ${calculateTotalForQuantity(
        finalQuantity
      )} €`
    );
    setShowQuantityModal(false);
    setCustomQuantity("");
  };

  const addToCart = (quantity?: number) => {
    const finalQuantity =
      quantity ||
      (customQuantity ? parseInt(customQuantity) : selectedQuantity);
    const cartItem: CartItem = {
      id: `cart-${Date.now()}`,
      model: selectedModel,
      color: selectedColor,
      size: selectedSize,
      saddle: selectedSaddle,
      options: selectedOptions,
      optionVariants: optionVariants,
      quantity: finalQuantity,
      priceHTVA: priceHTVA,
      priceTVAC: priceTVAC,
    };
    setCart((prev) => [...prev, cartItem]);
    setShowQuantityModal(false);
    setCustomQuantity("");
  };

  const removeFromCart = (cartItemId: string) => {
    setCart((prev) => prev.filter((item) => item.id !== cartItemId));
  };

  const updateCartItemQuantity = (cartItemId: string, newQuantity: number) => {
    if (newQuantity < 1) return;
    setCart((prev) =>
      prev.map((item) =>
        item.id === cartItemId ? { ...item, quantity: newQuantity } : item
      )
    );
  };

  const handleAddToQuote = () => {
    console.log("Ajout au devis:", cart);
    setShowCartModal(false);
    setShowQuoteScreen(true);
  };

  if (showQuoteScreen) {
    return (
      <div className="min-h-screen bg-slate-50">
        {/* Header */}
        <div className="bg-white border-b border-gray-200 px-6 py-3 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <button
              onClick={() => setShowQuoteScreen(false)}
              className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
            >
              <ChevronLeft className="w-5 h-5 text-gray-600" />
            </button>
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 bg-blue-600 rounded-md flex items-center justify-center">
                <Bike className="w-5 h-5 text-white" />
              </div>
              <div>
                <div className="text-xs text-gray-500 uppercase tracking-wide">
                  Menu Principal
                </div>
                <div className="text-lg font-bold text-slate-800">
                  Menu principal {">"} Création de devis {quoteNumber}
                </div>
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

        {/* Main Content */}
        <div className="w-full p-6">
          <div className="bg-white rounded-lg shadow border border-slate-200 p-6">
            {/* Top Action Bar */}
            <div className="flex items-center gap-4 mb-6">
              <button
                onClick={() => setShowQuoteScreen(false)}
                className="px-6 py-2 bg-blue-600 text-white rounded font-semibold hover:bg-blue-700 transition-colors"
              >
                Modifier
              </button>
            </div>

            {/* Info Section */}
            <div className="border-t-4 border-black pt-6 mb-6">
              <div className="grid grid-cols-2 gap-6 mb-6">
                {/* Client Information */}
                <div className="space-y-3">
                  <div className="grid grid-cols-2 gap-3">
                    <div className="relative">
                      <div className="text-sm text-slate-600 mb-1">
                        Nom de l'entreprise :
                      </div>
                      <input
                        type="text"
                        placeholder="Nom de l'entreprise"
                        value={companyName}
                        onChange={(e) =>
                          handleCompanyNameChange(e.target.value)
                        }
                        onFocus={() =>
                          companyName.length >= 3 && setShowSuggestions(true)
                        }
                        className="w-full px-3 py-2 border-2 border-slate-200 rounded focus:border-blue-600 focus:outline-none"
                      />
                      {showSuggestions && filteredClients.length > 0 && (
                        <div className="absolute z-10 w-full mt-1 bg-white border-2 border-slate-200 rounded shadow-lg max-h-48 overflow-y-auto">
                          {filteredClients.map((client, index) => (
                            <div
                              key={index}
                              onClick={() => selectClient(client)}
                              className="px-3 py-2 hover:bg-blue-50 cursor-pointer border-b border-slate-100 last:border-b-0"
                            >
                              <div className="font-medium text-slate-800">
                                {client.name}
                              </div>
                              <div className="text-xs text-slate-500">
                                {client.address}
                              </div>
                            </div>
                          ))}
                        </div>
                      )}
                    </div>
                    <div>
                      <div className="text-sm text-slate-600 mb-1">
                        Adresse :
                      </div>
                      <input
                        type="text"
                        placeholder="Adresse"
                        value={companyAddress}
                        onChange={(e) => setCompanyAddress(e.target.value)}
                        className="w-full px-3 py-2 border-2 border-slate-200 rounded focus:border-blue-600 focus:outline-none"
                      />
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <div className="text-sm text-slate-600 mb-1">TVA :</div>
                      <input
                        type="text"
                        placeholder="Numéro de TVA"
                        value={companyVAT}
                        onChange={(e) => setCompanyVAT(e.target.value)}
                        className="w-full px-3 py-2 border-2 border-slate-200 rounded focus:border-blue-600 focus:outline-none"
                      />
                    </div>
                    <div>
                      <div className="text-sm text-slate-600 mb-1">
                        Adresse email :
                      </div>
                      <input
                        type="email"
                        placeholder="Email"
                        value={companyEmail}
                        onChange={(e) => setCompanyEmail(e.target.value)}
                        className="w-full px-3 py-2 border-2 border-slate-200 rounded focus:border-blue-600 focus:outline-none"
                      />
                    </div>
                  </div>
                </div>

                {/* Vendor and Expiration Date */}
                <div className="space-y-4">
                  <div className="flex items-center gap-2">
                    <User className="w-5 h-5 text-slate-600" />
                    <div>
                      <div className="text-sm text-slate-600">Vendeur</div>
                      <div className="font-medium text-slate-800">
                        Gabriel Godlewski
                      </div>
                    </div>
                  </div>
                  <div>
                    <div className="text-sm text-slate-600 mb-1">
                      Date d'expiration :
                    </div>
                    <input
                      type="date"
                      className="w-full px-4 py-2 border-2 border-slate-200 rounded focus:border-blue-600 focus:outline-none"
                    />
                  </div>
                </div>
              </div>

              <div className="mb-4">
                <div className="text-sm text-slate-600 mb-1">
                  Condition de paiement :
                </div>
                <input
                  type="text"
                  placeholder="Saisir les conditions de paiement"
                  value={paymentConditions}
                  onChange={(e) => setPaymentConditions(e.target.value)}
                  className="w-full px-4 py-2 border-2 border-slate-200 rounded focus:border-blue-600 focus:outline-none"
                />
              </div>
            </div>

            {/* Order Lines Table */}
            <div className="border-t-4 border-black pt-6 mb-6">
              <table className="w-full">
                <thead>
                  <tr className="border-b-2 border-slate-300">
                    <th className="text-left py-3 px-2 font-semibold text-slate-700">
                      REF
                    </th>
                    <th className="text-left py-3 px-2 font-semibold text-slate-700">
                      Article
                    </th>
                    <th className="text-left py-3 px-2 font-semibold text-slate-700">
                      Description
                    </th>
                    <th className="text-left py-3 px-2 font-semibold text-slate-700">
                      QT
                    </th>
                    <th className="text-left py-3 px-2 font-semibold text-slate-700">
                      Prix unité
                    </th>
                    <th className="text-left py-3 px-2 font-semibold text-slate-700">
                      Remise
                    </th>
                    <th className="text-left py-3 px-2 font-semibold text-slate-700">
                      TVA
                    </th>
                    <th className="text-left py-3 px-2 font-semibold text-slate-700">
                      Total HTVA
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {cart.map((item, index) => {
                    const description = `Vélo ${item.model} ${item.color} ${
                      item.size
                    } - Selle ${item.saddle}${
                      item.options.length > 0
                        ? " - " +
                          item.options
                            .map((opt) => {
                              const optionLabel =
                                options.find((o) => o.id === opt)?.label || opt;
                              return optionLabel;
                            })
                            .join(", ")
                        : ""
                    }`;

                    return (
                      <tr
                        key={item.id}
                        className="border-b border-slate-200 hover:bg-slate-50"
                      >
                        <td className="py-3 px-2 text-slate-700">
                          Vélo 7.{index + 1}
                        </td>
                        <td className="py-3 px-2 text-slate-700">
                          Vélo {item.model}
                        </td>
                        <td className="py-3 px-2 text-slate-700 text-sm">
                          {description}
                        </td>
                        <td className="py-3 px-2 text-slate-700">
                          {item.quantity}
                        </td>
                        <td className="py-3 px-2 text-slate-700">
                          {item.priceHTVA.toFixed(2)} €
                        </td>
                        <td className="py-3 px-2 text-slate-700">0%</td>
                        <td className="py-3 px-2 text-slate-700">21%</td>
                        <td className="py-3 px-2 text-slate-700 font-semibold">
                          {(item.priceHTVA * item.quantity).toFixed(2)} €
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>

            {/* Action Buttons */}
            <div className="flex justify-center gap-4 pt-6">
              <button
                onClick={() => setShowQuoteScreen(false)}
                className="px-8 py-3 bg-slate-400 text-white rounded font-semibold hover:bg-slate-500 transition-colors"
              >
                Annuler
              </button>
              <button className="px-8 py-3 bg-slate-400 text-white rounded font-semibold hover:bg-slate-500 transition-colors">
                Envoyer
              </button>
              <button className="px-8 py-3 bg-slate-600 text-white rounded font-semibold hover:bg-slate-700 transition-colors">
                Créer facture
              </button>
            </div>

            {/* Accept/Refuse Buttons */}
            <div className="flex justify-center gap-4 pt-4 border-t border-slate-200 mt-6">
              <button className="px-8 py-3 bg-green-600 text-white rounded font-semibold hover:bg-green-700 transition-colors">
                Accepter
              </button>
              <button className="px-8 py-3 bg-red-600 text-white rounded font-semibold hover:bg-red-700 transition-colors">
                Refuser
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Header */}
      <div className="bg-white border-b border-gray-200 px-6 py-3 flex items-center justify-between">
        <div className="flex items-center gap-4">
          <button className="p-2 hover:bg-gray-100 rounded-lg transition-colors">
            <ChevronLeft className="w-5 h-5 text-gray-600" />
          </button>
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 bg-blue-600 rounded-md flex items-center justify-center">
              <Bike className="w-5 h-5 text-white" />
            </div>
            <div>
              <div className="text-xs text-gray-500 uppercase tracking-wide">
                Menu Principal
              </div>
              <div className="text-lg font-bold text-slate-800">
                Catalogue {">"} Modèle {selectedModel}
              </div>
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

      {/* Main Content */}
      <div className="w-full p-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Left Side - Image & Price */}
          <div className="relative">
            {/* Shopping Cart Button - Top Left Corner */}
            <button
              onClick={() => setShowCartModal(true)}
              className="absolute -top-3 -left-3 z-10 bg-white p-3 rounded-full shadow-lg hover:shadow-xl transition-all border-2 border-gray-200 hover:border-gray-300"
            >
              <ShoppingCart className="w-6 h-6 text-gray-600" />
              {cart.length > 0 && (
                <span className="absolute -top-2 -right-2 bg-red-600 text-white text-xs font-bold w-6 h-6 rounded-full flex items-center justify-center">
                  {cart.length}
                </span>
              )}
            </button>

            <div className="bg-white rounded-lg shadow border border-slate-200 p-8 relative">
              {/* Bike Image */}
              <div className="flex items-center justify-center py-8">
                <ImageWithFallback
                  src="https://images.unsplash.com/photo-1736413988047-8086b6592096?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxlbGVjdHJpYyUyMGJpa2UlMjBibGFja3xlbnwxfHx8fDE3NjY5MTgyNzR8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                  alt="Vélo électrique City"
                  className="w-full h-auto max-w-md object-contain"
                />
              </div>

              {/* Price & Actions */}
              <div className="mt-6 border-t border-slate-200 pt-6">
                <div className="mb-4">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm text-slate-600">Prix HTVA</span>
                    <span className="text-lg font-semibold text-slate-700">
                      {priceHTVA.toFixed(2)} €
                    </span>
                  </div>
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-sm text-slate-600">TVA (21%)</span>
                    <span className="text-lg font-semibold text-slate-700">
                      {tvaAmount.toFixed(2)} €
                    </span>
                  </div>
                  <div className="border-t border-slate-200 pt-3">
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-slate-600 uppercase tracking-wide font-semibold">
                        Prix TVAC
                      </span>
                      <span className="text-4xl font-bold text-slate-800">
                        {priceTVAC.toFixed(2)} €
                      </span>
                    </div>
                  </div>
                </div>
                <div className="flex gap-3">
                  <button
                    className="flex-1 px-6 py-3 border-2 border-slate-300 rounded text-slate-700 font-semibold hover:bg-slate-50 transition-colors"
                    onClick={() => setShowTechSheet(true)}
                  >
                    VOIR FICHE TECHNIQUE
                  </button>
                  <button
                    className="flex-1 px-6 py-3 bg-slate-800 text-white rounded font-semibold hover:bg-slate-700 transition-colors"
                    onClick={() => setShowQuantityModal(true)}
                  >
                    AJOUTER AU PANIER
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Right Side - Configuration */}
          <div>
            <div className="bg-white rounded-lg shadow border border-slate-200 p-8 h-full flex flex-col">
              {/* Model */}
              <div className="mb-8">
                <div className="text-xs text-slate-600 uppercase tracking-wide mb-3">
                  Modèle
                </div>
                <select
                  value={selectedModel}
                  onChange={(e) =>
                    setSelectedModel(
                      e.target.value as "City" | "Explorer" | "Adventure"
                    )
                  }
                  className="w-full px-4 py-3 border-2 border-slate-200 rounded text-slate-700 font-medium hover:border-slate-300 focus:border-blue-600 focus:outline-none transition-colors"
                >
                  <option value="City">City</option>
                  <option value="Explorer">Explorer</option>
                  <option value="Adventure">Adventure</option>
                </select>
              </div>

              {/* Color Selection */}
              <div className="mb-8">
                <div className="text-xs text-slate-600 uppercase tracking-wide mb-3">
                  Couleur
                </div>
                <div className="flex gap-3">
                  <button
                    onClick={() => setSelectedColor("Noir")}
                    className={`flex-1 px-6 py-3 rounded border-2 transition-all ${
                      selectedColor === "Noir"
                        ? "border-slate-800 bg-slate-800 text-white font-semibold"
                        : "border-slate-200 text-slate-700 hover:border-slate-300"
                    }`}
                  >
                    Noir
                  </button>
                  <button
                    onClick={() => setSelectedColor("Bleu")}
                    className={`flex-1 px-6 py-3 rounded border-2 transition-all ${
                      selectedColor === "Bleu"
                        ? "border-blue-600 bg-blue-600 text-white font-semibold"
                        : "border-slate-200 text-slate-700 hover:border-slate-300"
                    }`}
                  >
                    Bleu
                  </button>
                  <button
                    onClick={() => setSelectedColor("Rouge")}
                    className={`flex-1 px-6 py-3 rounded border-2 transition-all ${
                      selectedColor === "Rouge"
                        ? "border-red-600 bg-red-600 text-white font-semibold"
                        : "border-slate-200 text-slate-700 hover:border-slate-300"
                    }`}
                  >
                    Rouge
                  </button>
                </div>
              </div>

              {/* Size Selection */}
              <div className="mb-8">
                <div className="text-xs text-slate-600 uppercase tracking-wide mb-3">
                  Taille
                </div>
                <div className="flex gap-3">
                  <button
                    onClick={() => setSelectedSize('26"')}
                    className={`flex-1 px-6 py-3 rounded border-2 transition-all ${
                      selectedSize === '26"'
                        ? "border-slate-800 bg-slate-800 text-white font-semibold"
                        : "border-slate-200 text-slate-700 hover:border-slate-300"
                    }`}
                  >
                    26"
                  </button>
                  <button
                    onClick={() => setSelectedSize('28"')}
                    className={`flex-1 px-6 py-3 rounded border-2 transition-all ${
                      selectedSize === '28"'
                        ? "border-slate-800 bg-slate-800 text-white font-semibold"
                        : "border-slate-200 text-slate-700 hover:border-slate-300"
                    }`}
                  >
                    28"
                  </button>
                </div>
              </div>

              {/* Saddle Selection */}
              <div className="mb-8">
                <div className="text-xs text-slate-600 uppercase tracking-wide mb-3">
                  Selle
                </div>
                <select
                  value={selectedSaddle}
                  onChange={(e) => setSelectedSaddle(e.target.value)}
                  className="w-full px-4 py-3 border-2 border-slate-200 rounded text-slate-700 font-medium hover:border-slate-300 focus:border-blue-600 focus:outline-none transition-colors"
                >
                  <option value="Confort">Confort</option>
                  <option value="Sport">Sport</option>
                  <option value="Classique">Classique</option>
                  <option value="Ergonomique">Ergonomique</option>
                </select>
              </div>

              {/* Options */}
              <div className="flex-1">
                <div className="text-xs text-slate-600 uppercase tracking-wide mb-3">
                  Options
                </div>
                <div className="space-y-3">
                  {options.map((option) => (
                    <div key={option.id} className="space-y-2">
                      <label className="flex items-center gap-3 p-3 rounded border-2 border-slate-200 hover:border-slate-300 cursor-pointer transition-colors">
                        <input
                          type="checkbox"
                          checked={selectedOptions.includes(option.id)}
                          onChange={() => {
                            toggleOption(option.id);
                            if (
                              !selectedOptions.includes(option.id) &&
                              option.subOptions
                            ) {
                              setOptionVariants((prev) => ({
                                ...prev,
                                [option.id]: option.subOptions![0].value,
                              }));
                            }
                          }}
                          className="w-5 h-5 rounded border-2 border-slate-300 text-blue-600 focus:ring-2 focus:ring-blue-500 focus:ring-offset-0 cursor-pointer"
                        />
                        <span className="flex-1 text-slate-700 font-medium">
                          {option.label}{" "}
                          <span className="text-slate-500">
                            (+{option.price}€)
                          </span>
                        </span>
                      </label>
                      {selectedOptions.includes(option.id) &&
                        option.subOptions && (
                          <div className="ml-11 mr-3">
                            <select
                              value={
                                optionVariants[option.id] ||
                                option.subOptions[0].value
                              }
                              onChange={(e) =>
                                setOptionVariants((prev) => ({
                                  ...prev,
                                  [option.id]: e.target.value,
                                }))
                              }
                              className="w-full px-4 py-2 border-2 border-slate-200 rounded text-slate-700 text-sm font-medium hover:border-slate-300 focus:border-blue-600 focus:outline-none transition-colors bg-white"
                            >
                              {option.subOptions.map((subOption) => (
                                <option
                                  key={subOption.value}
                                  value={subOption.value}
                                >
                                  {subOption.label}{" "}
                                  {subOption.extraPrice
                                    ? `(+${subOption.extraPrice}€)`
                                    : ""}
                                </option>
                              ))}
                            </select>
                          </div>
                        )}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Quantity Modal */}
      {showQuantityModal && (
        <div className="fixed inset-0 flex items-center justify-center z-50">
          <div className="bg-white p-8 rounded-xl shadow-2xl max-w-md w-full mx-4 relative">
            {/* Close Button */}
            <button
              onClick={() => {
                setShowQuantityModal(false);
                setCustomQuantity("");
                setSelectedQuantity(1);
              }}
              className="absolute top-4 right-4 text-slate-400 hover:text-slate-600 transition-colors"
            >
              <svg
                className="w-6 h-6"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M6 18L18 6M6 6l12 12"
                />
              </svg>
            </button>

            {/* Title */}
            <h2 className="text-2xl font-bold text-slate-800 mb-2">
              Ajouter au devis
            </h2>
            <p className="text-slate-600 mb-6">
              Combien de vélos de ce type souhaitez-vous ajouter au devis ?
            </p>

            {/* Quantity Options */}
            <div className="space-y-3 mb-6">
              {[1, 2, 3, 4, 5, 10, 15, 20].map((quantity) => (
                <button
                  key={quantity}
                  onClick={() => {
                    setSelectedQuantity(quantity);
                    setCustomQuantity("");
                    addToCart(quantity);
                  }}
                  className="w-full px-6 py-4 rounded-lg border-2 border-slate-200 hover:border-slate-400 transition-all flex items-center justify-between"
                >
                  <span className="text-slate-800 font-medium">
                    {quantity} vélo{quantity > 1 ? "s" : ""}
                  </span>
                  <span className="font-semibold text-slate-700">
                    {(priceHTVA * quantity).toFixed(0)} €{" "}
                    <span className="text-slate-500 text-sm">(HTVA)</span>
                  </span>
                </button>
              ))}
            </div>

            {/* Custom Quantity Input */}
            <div className="border-t border-slate-200 pt-6">
              <label className="text-sm text-slate-700 mb-2 block font-medium">
                Ou saisir une quantité personnalisée :
              </label>
              <div className="flex gap-3">
                <input
                  type="number"
                  value={customQuantity}
                  onChange={(e) => setCustomQuantity(e.target.value)}
                  className="flex-1 px-4 py-3 border-2 border-slate-200 rounded-lg text-slate-700 font-medium focus:border-blue-600 focus:outline-none transition-colors"
                  placeholder="Ex : 7, 96..."
                  min="1"
                />
                <button
                  onClick={() => {
                    if (customQuantity) {
                      addToCart(parseInt(customQuantity));
                    }
                  }}
                  disabled={!customQuantity || parseInt(customQuantity) < 1}
                  className="px-6 py-3 bg-slate-800 text-white rounded-lg font-semibold hover:bg-slate-700 transition-colors disabled:bg-slate-300 disabled:cursor-not-allowed"
                >
                  Ajouter
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Tech Sheet Modal */}
      {showTechSheet && (
        <div className="fixed inset-0 flex items-center justify-center z-50">
          <div className="bg-white p-8 rounded-xl shadow-2xl max-w-2xl w-full mx-4 relative">
            {/* Close Button */}
            <button
              onClick={() => {
                setShowTechSheet(false);
              }}
              className="absolute top-4 right-4 text-slate-400 hover:text-slate-600 transition-colors"
            >
              <svg
                className="w-6 h-6"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M6 18L18 6M6 6l12 12"
                />
              </svg>
            </button>

            {/* Title */}
            <h2 className="text-2xl font-bold text-slate-800 mb-2">
              Fiche Technique
            </h2>
            <p className="text-slate-600 mb-6">
              Modèle Adventure {selectedColor} - Taille {selectedSize}
            </p>

            {/* Tech Sheet Content */}
            <div className="max-h-[60vh] overflow-y-auto space-y-4">
              {/* Configuration sélectionnée */}
              <div className="bg-slate-50 p-4 rounded-lg mb-4">
                <h3 className="font-semibold text-slate-800 mb-3">
                  Configuration sélectionnée
                </h3>
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span className="text-slate-600">Couleur :</span>
                    <span className="font-medium text-slate-800">
                      {selectedColor}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-600">Taille des roues :</span>
                    <span className="font-medium text-slate-800">
                      {selectedSize}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-600">Taille du cadre :</span>
                    <span className="font-medium text-slate-800">
                      {selectedSize}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-600">Selle :</span>
                    <span className="font-medium text-slate-800">
                      Sportive ({selectedSaddle})
                    </span>
                  </div>
                  {selectedOptions.length > 0 && (
                    <div className="flex justify-between">
                      <span className="text-slate-600">Options :</span>
                      <span className="font-medium text-slate-800">
                        {selectedOptions.includes("fenders") &&
                          "Garde-boues" +
                            (optionVariants["fenders"]
                              ? ` (${optionVariants["fenders"]})`
                              : "") +
                            ", "}
                        {selectedOptions.includes("baggage") &&
                          "Porte-bagages" +
                            (optionVariants["baggage"]
                              ? ` (${optionVariants["baggage"]})`
                              : "") +
                            ", "}
                        {selectedOptions.includes("light") && "Éclairage LED"}
                      </span>
                    </div>
                  )}
                </div>
              </div>

              {/* Cadre */}
              <div className="border-b border-slate-200 pb-3">
                <h3 className="font-semibold text-slate-800 mb-2">Cadre</h3>
                <div className="grid grid-cols-2 gap-3 text-sm">
                  <div>
                    <span className="text-slate-600">Matériau :</span>
                    <span className="ml-2 font-medium text-slate-800">
                      Aluminium
                    </span>
                  </div>
                  <div>
                    <span className="text-slate-600">Taille :</span>
                    <span className="ml-2 font-medium text-slate-800">
                      Adaptée aux roues {selectedSize}
                    </span>
                  </div>
                  <div className="col-span-2">
                    <span className="text-slate-600">Spécificité :</span>
                    <span className="ml-2 font-medium text-slate-800">
                      Renforcé uniquement sur Adventure
                    </span>
                  </div>
                </div>
              </div>

              {/* Fourche */}
              <div className="border-b border-slate-200 pb-3">
                <h3 className="font-semibold text-slate-800 mb-2">Fourche</h3>
                <div className="text-sm">
                  <span className="text-slate-600">Type :</span>
                  <span className="ml-2 font-medium text-slate-800">
                    Fourche avant standard avec suspension possible (Explorer &
                    Adventure)
                  </span>
                </div>
              </div>

              {/* Roues */}
              <div className="border-b border-slate-200 pb-3">
                <h3 className="font-semibold text-slate-800 mb-2">Roues</h3>
                <div className="grid grid-cols-2 gap-3 text-sm">
                  <div>
                    <span className="text-slate-600">Jante :</span>
                    <span className="ml-2 font-medium text-slate-800">
                      {selectedSize}
                    </span>
                  </div>
                  <div>
                    <span className="text-slate-600">Matériau :</span>
                    <span className="ml-2 font-medium text-slate-800">
                      Aluminium double paroi
                    </span>
                  </div>
                </div>
              </div>

              {/* Pneus */}
              <div className="border-b border-slate-200 pb-3">
                <h3 className="font-semibold text-slate-800 mb-2">Pneus</h3>
                <div className="grid grid-cols-2 gap-3 text-sm">
                  <div>
                    <span className="text-slate-600">Taille :</span>
                    <span className="ml-2 font-medium text-slate-800">
                      {selectedSize}
                    </span>
                  </div>
                  <div className="col-span-2">
                    <span className="text-slate-600">Type :</span>
                    <span className="ml-2 font-medium text-slate-800">
                      Crampons larges (Adventure)
                    </span>
                  </div>
                </div>
              </div>

              {/* Chambre à air */}
              <div className="border-b border-slate-200 pb-3">
                <h3 className="font-semibold text-slate-800 mb-2">
                  Chambre à air
                </h3>
                <div className="grid grid-cols-2 gap-3 text-sm">
                  <div>
                    <span className="text-slate-600">Taille :</span>
                    <span className="ml-2 font-medium text-slate-800">
                      {selectedSize}
                    </span>
                  </div>
                  <div>
                    <span className="text-slate-600">Type :</span>
                    <span className="ml-2 font-medium text-slate-800">
                      Standard
                    </span>
                  </div>
                </div>
              </div>

              {/* Transmission */}
              <div className="border-b border-slate-200 pb-3">
                <h3 className="font-semibold text-slate-800 mb-2">
                  Transmission
                </h3>
                <div className="text-sm">
                  <span className="text-slate-600">Système :</span>
                  <span className="ml-2 font-medium text-slate-800">
                    Pédalier, dérailleur, chaîne, cassette 7/8 vitesses (commun
                    à tous)
                  </span>
                </div>
              </div>

              {/* Freins */}
              <div className="border-b border-slate-200 pb-3">
                <h3 className="font-semibold text-slate-800 mb-2">Freins</h3>
                <div className="text-sm">
                  <span className="text-slate-600">Type :</span>
                  <span className="ml-2 font-medium text-slate-800">
                    Disques mécaniques (Explorer & Adventure)
                  </span>
                </div>
              </div>

              {/* Guidon */}
              <div className="border-b border-slate-200 pb-3">
                <h3 className="font-semibold text-slate-800 mb-2">Guidon</h3>
                <div className="text-sm">
                  <span className="text-slate-600">Type :</span>
                  <span className="ml-2 font-medium text-slate-800">
                    Cintre plat (Explorer & Adventure)
                  </span>
                </div>
              </div>

              {/* Poignées */}
              <div className="border-b border-slate-200 pb-3">
                <h3 className="font-semibold text-slate-800 mb-2">Poignées</h3>
                <div className="text-sm">
                  <span className="text-slate-600">Type :</span>
                  <span className="ml-2 font-medium text-slate-800">
                    Ergonomiques (Explorer & Adventure)
                  </span>
                </div>
              </div>

              {/* Selle */}
              <div className="border-b border-slate-200 pb-3">
                <h3 className="font-semibold text-slate-800 mb-2">Selle</h3>
                <div className="text-sm">
                  <span className="text-slate-600">Type :</span>
                  <span className="ml-2 font-medium text-slate-800">
                    {selectedSaddle} - Sportive (Explorer & Adventure)
                  </span>
                </div>
              </div>

              {/* Tige de selle */}
              <div className="border-b border-slate-200 pb-3">
                <h3 className="font-semibold text-slate-800 mb-2">
                  Tige de selle
                </h3>
                <div className="text-sm">
                  <span className="text-slate-600">Matériau :</span>
                  <span className="ml-2 font-medium text-slate-800">
                    Aluminium réglable (commun à tous)
                  </span>
                </div>
              </div>

              {/* Pédales */}
              <div className="border-b border-slate-200 pb-3">
                <h3 className="font-semibold text-slate-800 mb-2">Pédales</h3>
                <div className="text-sm">
                  <span className="text-slate-600">Type :</span>
                  <span className="ml-2 font-medium text-slate-800">
                    Antidérapantes en aluminium (Explorer & Adventure)
                  </span>
                </div>
              </div>

              {/* Chaîne */}
              <div className="border-b border-slate-200 pb-3">
                <h3 className="font-semibold text-slate-800 mb-2">Chaîne</h3>
                <div className="text-sm">
                  <span className="text-slate-600">Type :</span>
                  <span className="ml-2 font-medium text-slate-800">
                    Standard à vitesses (identique)
                  </span>
                </div>
              </div>

              {/* Câblerie & gaines */}
              <div className="border-b border-slate-200 pb-3">
                <h3 className="font-semibold text-slate-800 mb-2">
                  Câblerie & gaines
                </h3>
                <div className="text-sm">
                  <span className="text-slate-600">Système :</span>
                  <span className="ml-2 font-medium text-slate-800">
                    Freins + dérailleur (identiques)
                  </span>
                </div>
              </div>

              {/* Béquille */}
              <div className="pb-3">
                <h3 className="font-semibold text-slate-800 mb-2">Béquille</h3>
                <div className="text-sm">
                  <span className="text-slate-600">Type :</span>
                  <span className="ml-2 font-medium text-red-600">
                    Absente sur Adventure
                  </span>
                </div>
              </div>

              {/* Options installées */}
              {selectedOptions.length > 0 && (
                <div className="bg-blue-50 p-4 rounded-lg">
                  <h3 className="font-semibold text-slate-800 mb-3">
                    Options installées
                  </h3>
                  <div className="space-y-2 text-sm">
                    {selectedOptions.includes("fenders") && (
                      <div className="flex justify-between">
                        <span className="text-slate-600">Garde-boues :</span>
                        <span className="font-medium text-slate-800">
                          {optionVariants["fenders"] === "large"
                            ? "Larges"
                            : optionVariants["fenders"] === "reinforced"
                            ? "Renforcé"
                            : "Standard"}
                        </span>
                      </div>
                    )}
                    {selectedOptions.includes("baggage") && (
                      <div className="flex justify-between">
                        <span className="text-slate-600">Porte-bagages :</span>
                        <span className="font-medium text-slate-800">
                          {optionVariants["baggage"] === "reinforced"
                            ? "Renforcé"
                            : "Standard"}
                        </span>
                      </div>
                    )}
                    {selectedOptions.includes("light") && (
                      <div className="flex justify-between">
                        <span className="text-slate-600">Éclairage :</span>
                        <span className="font-medium text-slate-800">LED</span>
                      </div>
                    )}
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Cart Modal */}
      {showCartModal && (
        <div className="fixed inset-0 flex items-center justify-center z-50">
          <div className="bg-white p-8 rounded-xl shadow-2xl max-w-2xl w-full mx-4 relative">
            {/* Close Button */}
            <button
              onClick={() => {
                setShowCartModal(false);
              }}
              className="absolute top-4 right-4 text-slate-400 hover:text-slate-600 transition-colors"
            >
              <svg
                className="w-6 h-6"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M6 18L18 6M6 6l12 12"
                />
              </svg>
            </button>

            {/* Title */}
            <h2 className="text-2xl font-bold text-slate-800 mb-2">Panier</h2>
            <p className="text-slate-600 mb-6">Vélos ajoutés au devis :</p>

            {/* Cart Content */}
            <div className="max-h-[60vh] overflow-y-auto space-y-4 mb-6">
              {cart.length === 0 ? (
                <div className="text-center py-12 text-slate-500">
                  <ShoppingCart className="w-16 h-16 mx-auto mb-4 text-slate-300" />
                  <p>Votre panier est vide</p>
                </div>
              ) : (
                cart.map((item, index) => (
                  <div
                    key={item.id}
                    className="bg-slate-50 p-4 rounded-lg border-2 border-slate-200"
                  >
                    <div className="flex justify-between items-start mb-3">
                      <h3 className="font-semibold text-slate-800">
                        Modèle {item.model} - Vélo {item.color} - Taille{" "}
                        {item.size}
                      </h3>
                      <button
                        onClick={() => removeFromCart(item.id)}
                        className="text-red-600 hover:text-red-700 p-1 hover:bg-red-50 rounded transition-colors"
                        title="Supprimer"
                      >
                        <Trash2 className="w-5 h-5" />
                      </button>
                    </div>
                    <div className="space-y-2 text-sm">
                      <div className="flex justify-between">
                        <span className="text-slate-600">Modèle :</span>
                        <span className="font-medium text-slate-800">
                          {item.model}
                        </span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-slate-600">Couleur :</span>
                        <span className="font-medium text-slate-800">
                          {item.color}
                        </span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-slate-600">
                          Taille des roues :
                        </span>
                        <span className="font-medium text-slate-800">
                          {item.size}
                        </span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-slate-600">Selle :</span>
                        <span className="font-medium text-slate-800">
                          Sportive ({item.saddle})
                        </span>
                      </div>
                      {item.options.length > 0 && (
                        <div className="flex justify-between">
                          <span className="text-slate-600">Options :</span>
                          <span className="font-medium text-slate-800">
                            {item.options.includes("fenders") &&
                              "Garde-boues" +
                                (item.optionVariants["fenders"]
                                  ? ` (${item.optionVariants["fenders"]})`
                                  : "") +
                                ", "}
                            {item.options.includes("baggage") &&
                              "Porte-bagages" +
                                (item.optionVariants["baggage"]
                                  ? ` (${item.optionVariants["baggage"]})`
                                  : "") +
                                ", "}
                            {item.options.includes("light") && "Éclairage LED"}
                          </span>
                        </div>
                      )}
                      <div className="flex justify-between items-center pt-2 border-t border-slate-300">
                        <span className="text-slate-600">Quantité :</span>
                        <div className="flex items-center gap-2">
                          <button
                            onClick={() =>
                              updateCartItemQuantity(item.id, item.quantity - 1)
                            }
                            className="w-8 h-8 flex items-center justify-center bg-white border-2 border-slate-300 rounded hover:bg-slate-100 transition-colors font-semibold text-slate-700"
                          >
                            -
                          </button>
                          <input
                            type="number"
                            value={item.quantity}
                            onChange={(e) => {
                              const newQty = parseInt(e.target.value);
                              if (!isNaN(newQty) && newQty > 0) {
                                updateCartItemQuantity(item.id, newQty);
                              }
                            }}
                            className="w-16 px-2 py-1 text-center border-2 border-slate-300 rounded font-medium text-slate-800"
                            min="1"
                          />
                          <button
                            onClick={() =>
                              updateCartItemQuantity(item.id, item.quantity + 1)
                            }
                            className="w-8 h-8 flex items-center justify-center bg-white border-2 border-slate-300 rounded hover:bg-slate-100 transition-colors font-semibold text-slate-700"
                          >
                            +
                          </button>
                        </div>
                      </div>
                      <div className="flex justify-between pt-2">
                        <span className="text-slate-600">
                          Prix unitaire HTVA :
                        </span>
                        <span className="font-medium text-slate-800">
                          {item.priceHTVA.toFixed(2)} €
                        </span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-slate-600">
                          Prix unitaire TVAC :
                        </span>
                        <span className="font-medium text-slate-800">
                          {item.priceTVAC.toFixed(2)} €
                        </span>
                      </div>
                      <div className="flex justify-between pt-2 border-t border-slate-300">
                        <span className="text-slate-700 font-semibold">
                          Total HTVA :
                        </span>
                        <span className="font-bold text-slate-800">
                          {(item.priceHTVA * item.quantity).toFixed(2)} €
                        </span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-slate-700 font-semibold">
                          Total TVAC :
                        </span>
                        <span className="font-bold text-slate-800">
                          {(item.priceTVAC * item.quantity).toFixed(2)} €
                        </span>
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>

            {/* Summary and Add to Quote Button */}
            {cart.length > 0 && (
              <div className="border-t border-slate-300 pt-4">
                <div className="bg-blue-50 p-4 rounded-lg mb-4">
                  <div className="space-y-2">
                    <div className="flex justify-between">
                      <span className="text-slate-700 font-semibold">
                        Total général HTVA :
                      </span>
                      <span className="font-bold text-slate-800">
                        {cart
                          .reduce(
                            (sum, item) => sum + item.priceHTVA * item.quantity,
                            0
                          )
                          .toFixed(2)}{" "}
                        €
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-slate-700 font-semibold">
                        Total général TVAC :
                      </span>
                      <span className="font-bold text-slate-800 text-lg">
                        {cart
                          .reduce(
                            (sum, item) => sum + item.priceTVAC * item.quantity,
                            0
                          )
                          .toFixed(2)}{" "}
                        €
                      </span>
                    </div>
                  </div>
                </div>
                <button
                  onClick={handleAddToQuote}
                  className="w-full px-6 py-3 bg-slate-800 text-white rounded font-semibold hover:bg-slate-700 transition-colors"
                >
                  AJOUTER AU DEVIS
                </button>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Quote Screen */}
      {showQuoteScreen && (
        <div className="fixed inset-0 flex items-center justify-center z-50">
          <div className="bg-white p-8 rounded-xl shadow-2xl max-w-2xl w-full mx-4 relative">
            {/* Close Button */}
            <button
              onClick={() => {
                setShowQuoteScreen(false);
              }}
              className="absolute top-4 right-4 text-slate-400 hover:text-slate-600 transition-colors"
            >
              <svg
                className="w-6 h-6"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M6 18L18 6M6 6l12 12"
                />
              </svg>
            </button>

            {/* Title */}
            <h2 className="text-2xl font-bold text-slate-800 mb-2">Devis</h2>
            <p className="text-slate-600 mb-6">
              Numéro de devis : {quoteNumber}
            </p>

            {/* Quote Content */}
            <div className="max-h-[60vh] overflow-y-auto space-y-4 mb-6">
              {cart.length === 0 ? (
                <div className="text-center py-12 text-slate-500">
                  <ShoppingCart className="w-16 h-16 mx-auto mb-4 text-slate-300" />
                  <p>Votre panier est vide</p>
                </div>
              ) : (
                cart.map((item, index) => (
                  <div
                    key={item.id}
                    className="bg-slate-50 p-4 rounded-lg border-2 border-slate-200"
                  >
                    <div className="flex justify-between items-start mb-3">
                      <h3 className="font-semibold text-slate-800">
                        Modèle {item.model} - Vélo {item.color} - Taille{" "}
                        {item.size}
                      </h3>
                      <button
                        onClick={() => removeFromCart(item.id)}
                        className="text-red-600 hover:text-red-700 p-1 hover:bg-red-50 rounded transition-colors"
                        title="Supprimer"
                      >
                        <Trash2 className="w-5 h-5" />
                      </button>
                    </div>
                    <div className="space-y-2 text-sm">
                      <div className="flex justify-between">
                        <span className="text-slate-600">Modèle :</span>
                        <span className="font-medium text-slate-800">
                          {item.model}
                        </span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-slate-600">Couleur :</span>
                        <span className="font-medium text-slate-800">
                          {item.color}
                        </span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-slate-600">
                          Taille des roues :
                        </span>
                        <span className="font-medium text-slate-800">
                          {item.size}
                        </span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-slate-600">Selle :</span>
                        <span className="font-medium text-slate-800">
                          Sportive ({item.saddle})
                        </span>
                      </div>
                      {item.options.length > 0 && (
                        <div className="flex justify-between">
                          <span className="text-slate-600">Options :</span>
                          <span className="font-medium text-slate-800">
                            {item.options.includes("fenders") &&
                              "Garde-boues" +
                                (item.optionVariants["fenders"]
                                  ? ` (${item.optionVariants["fenders"]})`
                                  : "") +
                                ", "}
                            {item.options.includes("baggage") &&
                              "Porte-bagages" +
                                (item.optionVariants["baggage"]
                                  ? ` (${item.optionVariants["baggage"]})`
                                  : "") +
                                ", "}
                            {item.options.includes("light") && "Éclairage LED"}
                          </span>
                        </div>
                      )}
                      <div className="flex justify-between items-center pt-2 border-t border-slate-300">
                        <span className="text-slate-600">Quantité :</span>
                        <div className="flex items-center gap-2">
                          <button
                            onClick={() =>
                              updateCartItemQuantity(item.id, item.quantity - 1)
                            }
                            className="w-8 h-8 flex items-center justify-center bg-white border-2 border-slate-300 rounded hover:bg-slate-100 transition-colors font-semibold text-slate-700"
                          >
                            -
                          </button>
                          <input
                            type="number"
                            value={item.quantity}
                            onChange={(e) => {
                              const newQty = parseInt(e.target.value);
                              if (!isNaN(newQty) && newQty > 0) {
                                updateCartItemQuantity(item.id, newQty);
                              }
                            }}
                            className="w-16 px-2 py-1 text-center border-2 border-slate-300 rounded font-medium text-slate-800"
                            min="1"
                          />
                          <button
                            onClick={() =>
                              updateCartItemQuantity(item.id, item.quantity + 1)
                            }
                            className="w-8 h-8 flex items-center justify-center bg-white border-2 border-slate-300 rounded hover:bg-slate-100 transition-colors font-semibold text-slate-700"
                          >
                            +
                          </button>
                        </div>
                      </div>
                      <div className="flex justify-between pt-2">
                        <span className="text-slate-600">
                          Prix unitaire HTVA :
                        </span>
                        <span className="font-medium text-slate-800">
                          {item.priceHTVA.toFixed(2)} €
                        </span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-slate-600">
                          Prix unitaire TVAC :
                        </span>
                        <span className="font-medium text-slate-800">
                          {item.priceTVAC.toFixed(2)} €
                        </span>
                      </div>
                      <div className="flex justify-between pt-2 border-t border-slate-300">
                        <span className="text-slate-700 font-semibold">
                          Total HTVA :
                        </span>
                        <span className="font-bold text-slate-800">
                          {(item.priceHTVA * item.quantity).toFixed(2)} €
                        </span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-slate-700 font-semibold">
                          Total TVAC :
                        </span>
                        <span className="font-bold text-slate-800">
                          {(item.priceTVAC * item.quantity).toFixed(2)} €
                        </span>
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>

            {/* Summary and Add to Quote Button */}
            {cart.length > 0 && (
              <div className="border-t border-slate-300 pt-4">
                <div className="bg-blue-50 p-4 rounded-lg mb-4">
                  <div className="space-y-2">
                    <div className="flex justify-between">
                      <span className="text-slate-700 font-semibold">
                        Total général HTVA :
                      </span>
                      <span className="font-bold text-slate-800">
                        {cart
                          .reduce(
                            (sum, item) => sum + item.priceHTVA * item.quantity,
                            0
                          )
                          .toFixed(2)}{" "}
                        €
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-slate-700 font-semibold">
                        Total général TVAC :
                      </span>
                      <span className="font-bold text-slate-800 text-lg">
                        {cart
                          .reduce(
                            (sum, item) => sum + item.priceTVAC * item.quantity,
                            0
                          )
                          .toFixed(2)}{" "}
                        €
                      </span>
                    </div>
                  </div>
                </div>
                <button
                  onClick={handleAddToQuote}
                  className="w-full px-6 py-3 bg-slate-800 text-white rounded font-semibold hover:bg-slate-700 transition-colors"
                >
                  AJOUTER AU DEVIS
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
