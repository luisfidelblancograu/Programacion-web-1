import { Music } from "lucide-react";

function SongSlideEmpty() {

  return (

    <div className="h-64 flex flex-col items-center justify-center text-zinc-500">
      <Music size={48} className="mb-4 opacity-20" />
      <p>Tu playlist está vacía.</p>
      <p className="text-sm">{`Configura los filtros a la izquierda y pulsa "Generar".`}</p>
    </div>

  );

}

export default SongSlideEmpty;