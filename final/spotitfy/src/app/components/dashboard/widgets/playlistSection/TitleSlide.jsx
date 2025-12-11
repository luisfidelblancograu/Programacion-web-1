function TitleSlide() {

  return (
    <div className="grid grid-cols-12 gap-4 text-xs font-semibold text-zinc-500 uppercase tracking-wider border-b border-zinc-800 pb-2 mb-4 px-2">
      <div className="col-span-1 text-center">#</div>
      <div className="col-span-6 md:col-span-4 lg:col-span-5">Título</div>
      <div className="col-span-3 hidden md:block md:col-span-3">
        Características
      </div>
      <div className="col-span-2 text-right">Duración</div>
      <div className="col-span-3 md:col-span-2 lg:col-span-1 text-right">
        Acciones
      </div>
    </div>
  );

}

export default TitleSlide;