import { Clock, BarChart2, Disc } from "lucide-react"; 


function InfoSlide({totalDurationStr, currentPopColor, currentPopLabel, playList}) {
  return (

    <div className="flex items-center gap-4 text-sm text-zinc-400">
      <div className="flex items-center gap-1.5">
        <Clock size={16} />
        <span>{totalDurationStr}</span>
      </div>
      <div className="w-1 h-1 bg-zinc-600 rounded-full"></div>
      <div className="flex items-center gap-1.5">
        <BarChart2 size={16} />
        <span className={currentPopColor}>Pop: {currentPopLabel}</span>
      </div>
      <div className="w-1 h-1 bg-zinc-600 rounded-full"></div>
      <div className="flex items-center gap-1.5">
        <Disc size={16} />
        <span>{playList.length} canciones</span>
      </div>
    </div>

  );
}

export default InfoSlide;