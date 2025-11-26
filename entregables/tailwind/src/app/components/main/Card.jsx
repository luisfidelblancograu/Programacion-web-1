function Card() {

  return (
    <div className="flex flex-col items-center p-4 border rounded-lg shadow-md bg-green-300 hover:bg-green-400 transition duration-300">
      <img src="/vite.svg" alt="Vite" className="w-10"/>
      <h2 className="text-lg font-semibold mt-2">Card Title</h2>
      <p className="text-gray-600 mt-1">This is a description of the card content.</p>
    </div>
  );
}

export default Card;