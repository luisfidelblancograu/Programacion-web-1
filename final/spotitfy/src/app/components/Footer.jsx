import { Music } from "lucide-react";

function Footer() {

  return (

      <footer className="w-full py-6 flex flex-col items-center text-zinc-500 text-sm border-t border-zinc-800/50 bg-black/40 backdrop-blur-sm">
        <div className="flex items-center gap-2 mb-2">
          <Music size={16} />
          <span className="font-semibold">SonicFlow</span>
        </div>
        <p>&copy; 2025 SonicFlow Inc. Todos los derechos reservados.</p>
        <div className="flex gap-4 mt-2 text-xs">
          <a href="#" className="hover:text-emerald-400">Privacidad</a>
          <a href="#" className="hover:text-emerald-400">Términos</a>
          <a href="#" className="hover:text-emerald-400">Soporte</a>
        </div>
      </footer>

  );
}

export default Footer;