"use client";

import { useRouter } from "next/navigation";
import { Music, Home, ArrowLeft } from "lucide-react";

export default function NotFound() {

  const router = useRouter();

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-zinc-900 to-black flex items-center justify-center p-4">
      <div className="max-w-md w-full text-center">
        {/* Logo */}
        <div className="flex justify-center mb-8">
          <div className="w-20 h-20 bg-emerald-500 rounded-3xl flex items-center justify-center shadow-2xl shadow-emerald-500/30 animate-pulse">
            <Music size={40} className="text-white" />
          </div>
        </div>

        {/* Error Message */}
        <h1 className="text-8xl font-bold text-emerald-500 mb-4">404</h1>
        <h2 className="text-3xl font-bold text-white mb-4">
          Página no encontrada
        </h2>
        <p className="text-zinc-400 mb-8">
          Lo sentimos, la página que buscas no existe o ha sido movida.
        </p>

        {/* Actions */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <button
            onClick={() => router.push('/')}
            className="flex items-center justify-center gap-2 bg-emerald-500 hover:bg-emerald-400 text-black font-bold py-3 px-6 rounded-full transition-all shadow-lg shadow-emerald-500/20 active:scale-95"
          >
            <Home size={20} />
            Ir al inicio
          </button>
          <button
            onClick={() => router.back()}
            className="flex items-center justify-center gap-2 bg-zinc-800 hover:bg-zinc-700 text-white font-medium py-3 px-6 rounded-full border border-zinc-700 transition-all"
          >
            <ArrowLeft size={20} />
            Volver atrás
          </button>
        </div>

        {/* Decorative elements */}
        <div className="mt-12 text-zinc-600 text-sm">
          <p>¿Necesitas ayuda? Contacta con soporte.</p>
        </div>
      </div>
    </div>
  );
}
