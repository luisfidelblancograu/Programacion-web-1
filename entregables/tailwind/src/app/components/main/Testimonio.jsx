function Testimonio({photo, name, comment, stars}) {

  return(
    <div className="flex flex-col items-center bg-zinc-400 p-6 rounded-lg shadow-md">
      <img src={photo} alt={name} className="w-24 h-24 rounded-full mb-4" />
      <h3 className="text-xl font-semibold mb-2">{name}</h3>
      <p className="text-gray-600 mb-4 text-center">{comment}</p>
      <div className="flex">
        {Array.from({ length: stars }).map((_, index) => (
          <span key={index} className="text-yellow-400 text-2xl">★</span>
        ))}
        {Array.from({ length: 5 - stars }).map((_, index) => (
          <span key={index} className="text-gray-300 text-2xl">★</span>
        ))}
      </div>
    </div>
  );

}

export default Testimonio;