function Header() {

    return (
        <header className="flex justify-between items-center p-4 bg-gray-900 shadow-md">
            <img src="/utad.png" alt="Logo" className="w-34" />

            <button className="block md:hidden text-5xl">☰</button>

            <nav className="hidden md:block">
                <ul className="flex space-x-4">
                    <li><a href="#">Home</a></li>
                    <li><a href="#">About</a></li>
                    <li><a href="#">Services</a></li>
                    <li><a href="#">Contact</a></li>
                </ul>
            </nav>

        </header>
    );
}

export default Header;