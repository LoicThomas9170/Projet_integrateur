import React from "react";

export default function Connexion() {
  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4">
      <div className="w-full max-w-xl bg-white rounded-3xl border-[6px] border-gray-800 p-12 shadow-lg">
        {/* Logo/Title */}
        <h1
          className="text-center mb-12 text-6xl tracking-wider"
          style={{
            fontFamily: "Arial, sans-serif",
            fontWeight: 900,
            color: "#6b7280",
            textShadow:
              "3px 3px 0px #000, -1px -1px 0px #000, 1px -1px 0px #000, -1px 1px 0px #000, 3px 3px 6px rgba(0,0,0,0.3)",
            WebkitTextStroke: "1px #000",
          }}
        >
          CYCLOMAX
        </h1>

        {/* Login Form */}
        <form className="space-y-5" onSubmit={(e) => e.preventDefault()}>
          {/* Username Input */}
          <div>
            <input
              type="text"
              placeholder="Nom d'utilisateur"
              className="w-full px-5 py-3.5 border-2 border-gray-800 rounded-xl bg-white placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-gray-600"
            />
          </div>

          {/* Password Input */}
          <div>
            <input
              type="password"
              placeholder="Mot de passe"
              className="w-full px-5 py-3.5 border-2 border-gray-800 rounded-xl bg-white placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-gray-600"
            />
          </div>

          {/* Submit Button */}
          <div>
            <button
              type="submit"
              className="w-full px-5 py-3.5 border-2 border-gray-800 rounded-xl bg-gray-300 hover:bg-gray-400 transition-colors"
            >
              Connexion
            </button>
          </div>

          {/* Forgot Password Link */}
          <div className="text-center pt-2">
            <a href="#" className="text-gray-800 underline hover:text-gray-600">
              Mot de passe oublié ?
            </a>
          </div>

          {/* Footer Links */}
          <div className="text-center pt-6">
            <p className="text-gray-800">
              <a href="#" className="font-semibold hover:text-gray-600">
                FR
              </a>{" "}
              |{" "}
              <a href="#" className="font-semibold hover:text-gray-600">
                NL
              </a>{" "}
              •{" "}
              <a href="#" className="font-semibold hover:text-gray-600">
                Support
              </a>
            </p>
          </div>
        </form>
      </div>
    </div>
  );
}
