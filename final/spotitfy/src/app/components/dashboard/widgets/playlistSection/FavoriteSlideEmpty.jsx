import { Heart } from "lucide-react";

function FavoriteSlideEmpty() {

  return (  

    <div className="h-64 flex flex-col items-center justify-center text-zinc-500">
      <Heart size={48} className="mb-4 opacity-20" />
      <p>No tienes canciones favoritas.</p>
      <p className="text-sm">
        Marca canciones como favoritas para verlas aquí.
      </p>
    </div>

  );
}
export default FavoriteSlideEmpty;