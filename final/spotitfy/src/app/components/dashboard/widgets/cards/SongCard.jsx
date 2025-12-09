import { Plus } from 'lucide-react'

function SongCard({urlPhoto, nameSong, nameArtist, className, onClick}) {
  return (
    <div className={`first:mt-4 mt-2 mb-2 p-2 pr-2 pl-2 rounded-2xl mb-2 cursor-pointer
                      flex items-center justify-between ${className}`}
    >
      <div className="flex items-center gap-4  flex-col lg:flex-row"
        onClick={onClick}
      >
        <img className="rounded-2xl lg:w-12 w-12"
          src={urlPhoto} 
          alt={`Foto de ${nameSong}`}
        />
        <div className="lg:text-left text-center">
          <h4 className="text-md font-semibold">{nameSong}</h4>
          <p className="lg:text-md text-sm text-zinc-400">{nameArtist}</p>
        </div>
      </div>
      <Plus className="text-emerald-400" size={20} />
    </div>
  );
}

export default SongCard;