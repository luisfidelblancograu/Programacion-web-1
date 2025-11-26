function Hero() {

    return (
        <section className="grid grid-cols-1 md:grid-cols-2 mb-5">
            <div className="md:order-1 order-2 w-auto flex flex flex-col justify-center items-center">
                <h1 className="text-3xl md:text-6xl text-black">Titulo Columna Izquierda</h1>
                <h2 className="text-1xl md:text-2xl text-zinc-800">Subtitulo Columna Izquierda</h2>
                <div>
                  <button className="border-2 border-amber-400 bg-red-400 mr-3 hover:bg-red-500 transition duration-300 p-2">Comprar Ahora</button>
                  <button className="border-2 border-amber-400 bg-red-400 ml-3 hover:bg-red-500 transition duration-300 p-2">Ver Catalogo</button>
                </div>
            </div>
            <div className="md:order-2 order-1 w-auto flex justify-center items-center pt-5 pb-5">
              <img className="w-75" src="https://neliosoftware.com/es/wp-content/uploads/sites/3/2018/07/aziz-acharki-549137-unsplash-1200x775.jpg" alt="imagen" />
            </div>
        </section>
    );

}

export default Hero;