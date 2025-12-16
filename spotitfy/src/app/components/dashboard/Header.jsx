"use client";

import { Music, LogOut } from "lucide-react";
import UserProfile from "./widgets/header/UserProfile";
import { useRouter } from "next/navigation";

function Header({className}) {

  const router = useRouter();

  return (
    <header className={className}>

      {/* Titulo App */}
      <div className="flex items-center gap-4">
        <div className="w-12 h-12 bg-emerald-500 rounded-2xl flex items-center justify-center shadow-lg shadow-emerald-500/20">
          <Music size={28} className="text-white" />
        </div>
        <h1 className="text-2xl font-bold tracking-tight">SonicFlow</h1>
      </div>

      {/* Perfil y unlogin (No funcional el unlogin) */}
      <div className="flex items-center gap-6">
        <UserProfile />

        <button
          onClick={() => {router.back()}}
          className="p-2 text-zinc-400 hover:text-white hover:bg-zinc-800 rounded-full transition-all"
          title="Cerrar Sesión"
        >
          <LogOut size={25} />
        </button>
      </div>
    </header>
  );
}

export default Header;
