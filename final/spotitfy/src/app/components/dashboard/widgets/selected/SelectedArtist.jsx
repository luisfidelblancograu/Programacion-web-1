import { X } from "lucide-react";

function SelectedArtist({urlPhoto, nameArtist, onClick}) {

  return (
    <div className="p-0.5 bg-emerald-600 rounded-lg flex flex-row items-center gap-1 w-fit">
      <img 
        src={urlPhoto} 
        alt={nameArtist} 
        className="w-5 rounded-full"
      />
      <h2 className="text-sm text-center font-medium text-white">{nameArtist}</h2>
      <X className="w-4 h-4 cursor-pointer" onClick={onClick}></X>

    </div>
  );

}

export default SelectedArtist;