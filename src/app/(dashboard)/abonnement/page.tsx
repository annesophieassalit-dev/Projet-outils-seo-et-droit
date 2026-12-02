"use client";

import { useState } from "react";
import {
  CheckCircle2,
  ArrowRight,
  Loader2,
  ShieldCheck,
  Clock,
} from "lucide-react";

export default function AbonnementPage() {
  const [portalLoading, setPortalLoading] = useState(false);
  const [portalError, setPortalError] = useState("");

  async function openPortal() {
    setPortalLoading(true);
    setPortalError("");
    try {
      const res = await fetch("/api/stripe/portal", { method: "POST" });
      const data = await res.json();
      if (data.url) {
        window.location.href = data.url;
      } else {
        setPortalError("Aucun abonnement actif trouvé.");
        setPortalLoading(false);
      }
    } catch {
      setPortalError("Une erreur est survenue. Réessayez dans quelques instants.");
      setPortalLoading(false);
    }
  }

  return (
    <div className="max-w-2xl mx-auto space-y-8">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Abonnement</h1>
        <p className="text-gray-500 text-sm mt-1">
          Gérez votre accès à Visible &amp; Conforme
        </p>
      </div>

      {/* Plan gratuit actif */}
      <div className="border-2 border-coral-400 rounded-2xl p-8 relative bg-white">
        <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-coral-500 text-white text-xs px-3 py-1 rounded-full font-medium">
          Votre plan actuel
        </div>
        <h3 className="font-bold text-xl mb-1">Gratuit</h3>
        <p className="text-gray-500 text-sm mb-4">Accès immédiat · Sans carte bancaire</p>
        <div className="text-4xl font-bold mb-6">0 €</div>
        <ul className="space-y-2.5 text-sm text-gray-600">
          {[
            "3 posts réseaux sociaux (LinkedIn, Instagram…)",
            "Sans carte bancaire",
            "Accès immédiat",
          ].map((f) => (
            <li key={f} className="flex items-center gap-2">
              <CheckCircle2 className="h-4 w-4 text-coral-500 shrink-0" />
              {f}
            </li>
          ))}
        </ul>
      </div>

      {/* Plan Pro — indisponible */}
      <div className="border border-gray-200 rounded-2xl p-8 bg-gray-50 opacity-60">
        <div className="flex items-center gap-3 mb-4">
          <Clock className="h-5 w-5 text-gray-400" />
          <h3 className="font-bold text-lg text-gray-500">Plan Pro — prochainement disponible</h3>
        </div>
        <p className="text-gray-400 text-sm">
          Les abonnements payants seront disponibles prochainement.
          Revenez dans quelques semaines.
        </p>
      </div>

      {/* Gestion abonnement existant */}
      <div className="bg-gray-50 border border-gray-200 rounded-xl p-5 space-y-3">
        <div className="flex items-center justify-between gap-4">
          <div>
            <p className="font-medium text-gray-900 flex items-center gap-2 text-sm">
              <ShieldCheck className="h-4 w-4 text-gray-500" />
              Déjà abonné ?
            </p>
            <p className="text-gray-400 text-xs mt-0.5">
              Gérez votre abonnement, consultez vos factures ou résiliez.
            </p>
          </div>
          <button
            onClick={openPortal}
            disabled={portalLoading}
            className="shrink-0 border border-gray-300 text-gray-700 text-sm px-4 py-2 rounded-lg hover:bg-white transition-colors flex items-center gap-1.5 font-medium disabled:opacity-50"
          >
            {portalLoading ? (
              <Loader2 className="h-4 w-4 animate-spin" />
            ) : (
              <>
                Gérer mon abonnement
                <ArrowRight className="h-4 w-4" />
              </>
            )}
          </button>
        </div>
        {portalError && (
          <p className="text-xs text-red-600 bg-red-50 border border-red-100 rounded-lg px-3 py-2">
            {portalError}
          </p>
        )}
      </div>
    </div>
  );
}
