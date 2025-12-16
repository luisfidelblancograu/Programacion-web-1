import { Plus } from 'lucide-react'

function ArtistCard({urlPhoto, nameArtist, genreArtist, onClick, className}) {
  return (
    <div className={`p-2 pr-2 pl-2 rounded-2xl mb-2 cursor-pointer
                      flex items-center justify-between ${className}`}
          onClick={onClick}
    >
      <div className="flex items-center gap-4  flex-col lg:flex-row">
        <img className="rounded-full lg:w-12 w-12"
          src={urlPhoto} 
          alt={`Foto de ${nameArtist}`}
        />
        <div className="lg:text-left text-center">
          <h4 className="text-md font-semibold">{nameArtist}</h4>
          <p className="lg:text-md text-sm text-zinc-400">{genreArtist}</p>
        </div>
      </div>
      <Plus className="text-emerald-400" size={20} />
    </div>
  );
}

export default ArtistCard;