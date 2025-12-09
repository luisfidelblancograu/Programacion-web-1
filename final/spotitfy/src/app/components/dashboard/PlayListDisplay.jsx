function PlayListDisplay({ className }) {
  return (
    <div className={`bg-gray-900 text-white p-4 ${className || ""}`}>
      <h2 className="text-2xl font-bold mb-4">Playlists</h2>
      {/* Aquí iría la lógica para mostrar las playlists */}
      <p>Aquí se mostrarán las playlists del usuario.</p>
    </div>
  );
}
export default PlayListDisplay;
