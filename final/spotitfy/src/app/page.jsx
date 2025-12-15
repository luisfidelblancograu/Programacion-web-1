"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { isAuthenticated, getSpotifyAuthUrl } from "@/lib/auth";

import { Music } from "lucide-react";

export default function Home() {
  const router = useRouter();

  useEffect(() => {
    // Si ya está autenticado, redirigir al dashboard
    if (isAuthenticated()) {
      router.push("/dashboard");
    }
  }, [router]);

  const handleLogin = () => {
    window.location.href = getSpotifyAuthUrl();
  };

  return (
    <div
      className="min-h-screen bg-gradient-to-br from-zinc-900 via-black to-zinc-900 
      text-white flex flex-col items-center justify-between font-sans"
    >
      <div className="flex-1 flex flex-col justify-center items-center w-full max-w-md px-6">
        <div className="mb-8 flex flex-col items-center animate-fade-in-up">
          <div className="w-20 h-20 bg-emerald-500 rounded-full flex items-center justify-center shadow-lg shadow-emerald-500/20 mb-4">
            <Music size={40} className="text-white" />
          </div>
          <h1 className="text-3xl font-bold tracking-tight">SonicFlow</h1>
          <p className="text-zinc-400 mt-2">
            Tu generador de playlists inteligente
          </p>
        </div>

        <div className="w-full bg-zinc-800/50 backdrop-blur-md p-8 rounded-2xl border border-zinc-700/50 shadow-xl">
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-zinc-400 mb-1">
                Usuario
              </label>
              <input
                type="text"
                placeholder="user@user.com"
                className="w-full bg-zinc-900 border border-zinc-700 rounded-lg px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-emerald-500 transition-all"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-zinc-400 mb-1">
                Contraseña
              </label>
              <input
                type="password"
                placeholder="••••••••"
                className="w-full bg-zinc-900 border border-zinc-700 rounded-lg px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-emerald-500 transition-all"
              />
            </div>

            <div className="pt-4 flex gap-3">
              <button
                onClick={handleLogin}
                className="flex-1 bg-blue-500 hover:bg-blue-600 text-white font-bold py-3 px-4 rounded-lg transition-colors shadow-lg shadow-emerald-500/20"
              >
                Log In
              </button>
              <button className="flex-1 bg-transparent border border-zinc-600 hover:bg-zinc-700 text-white font-semibold py-3 px-4 rounded-lg transition-colors">
                Register
              </button>
            </div>

            <p className="text-center">O</p>

            <button
              className="w-full bg-emerald-500 hover:bg-emerald-600 text-white font-bold py-3 px-4 rounded-lg transition-colors shadow-lg shadow-emerald-500/20 text-center"
              onClick={handleLogin}
            >
              Log in with Spotify
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
