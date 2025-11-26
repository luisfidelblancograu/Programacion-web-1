function Footer() {

    return (
        <footer className="bg-gray-900 text-white grid grid-cols-1 md:grid-cols-3 p-6">
            <section className="flex flex-col justify-center items-center">
                <img src="/utad.png" alt="Logo" className="w-34 mb-4" />
            </section>
            <section className="flex flex-col justify-center items-center mt-4 md:mt-0">
                <h3 className="mb-2">Suscríbete a nuestro boletín</h3>
                <form className="flex">
                    <input type="email" placeholder="Tu correo electrónico" className="p-2 rounded-l-md border-2 border-emerald-400 focus:outline-none" />
                    <button type="submit" className="bg-blue-400 border-2 border-emerald-400 hover:bg-blue-500 transition duration-300 p-2 rounded-r-md">Suscribirse</button>
                </form>
            </section>
            <section className="flex flex-col justify-center items-center mt-4 md:mt-0">
                <h3 className="mb-2">Enlaces Rápidos</h3>
                <ul className="flex flex-row space-x-4">
                    <li><a href="#" className="hover:underline">Inicio</a></li>
                    <li><a href="#" className="hover:underline">Acerca de</a></li>
                    <li><a href="#" className="hover:underline">Servicios</a></li>
                    <li><a href="#" className="hover:underline">Contacto</a></li>
                </ul>
            </section>
            {/* Copyright centrado al final*/}
            <section className="col-span-full text-center mt-4">
                <p>© 2024 U-Tad. Todos los derechos reservados.</p>
            </section>

        </footer>
    );

}

export default Footer;