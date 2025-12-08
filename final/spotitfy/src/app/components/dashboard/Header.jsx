'use client';

import { Music, LogOut, User } from 'lucide-react';

function Header() {

  return (

    <header className='flex justify-between items-center border-b border-zinc-700 p-6'>

      <div className='flex items-center gap-4'>
        <div className="w-12 h-12 bg-emerald-500 rounded-2xl flex items-center justify-center shadow-lg shadow-emerald-500/20">
            <Music size={28} className="text-white" />
        </div>
        <h1 className="text-2xl font-bold tracking-tight">SonicFlow</h1>
      </div>

      <div className="flex items-center gap-6">
          <div className="flex items-center gap-3">
            <div className="text-right hidden sm:block">
              <p className="text-sm font-semibold">Usuario Demo</p>
              <p className="text-xs text-zinc-400">Plan Premium</p>
            </div>
            <div className="w-10 h-10 bg-zinc-700 rounded-full flex items-center justify-center border-2 border-zinc-600">
              <User size={20} />
            </div>
          </div>
          <button 
            onClick={() => {}}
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