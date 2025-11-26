function Metrica({ title, numero, indicador, signo, color, className }) {
  const colorClasses = {
    red: "bg-gradient-to-br from-red-300 to-red-500 hover:from-red-400 hover:to-red-700",
    amber:  "bg-gradient-to-br from-amber-400 to-amber-600 hover:from-amber-500 hover:to-amber-700",
    blue: "bg-gradient-to-br from-blue-400 to-blue-600 hover:from-blue-500 hover:to-blue-700",
    green: "bg-gradient-to-br from-green-400 to-green-600 hover:from-green-500 hover:to-green-700",
    purple: "bg-gradient-to-br from-purple-400 to-purple-600 hover:from-purple-500 hover:to-purple-700",
  };

  return (
    <div
      className={`${colorClasses[color]} transition duration-300 text-white p-6 rounded-lg shadow-md ${className} flex flex-col justify-around items-center`}
    >
      <h1 className="text-3xl">{title}</h1>
      <div className="text-center">
        <span className="text-7xl">{numero} </span>
        <span
          className={
            "text-5xl " + (signo == "+" ? `text-green-400` : `text-red-600`)
          }
        >
          {" "}
          {indicador}{signo == "+" ? "⬆" : "⬇"}
        </span>
      </div>
    </div>
  );
}

export default Metrica;
