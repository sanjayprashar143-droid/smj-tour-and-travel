export default function Navbar() {
  return (
    <nav className="fixed top-0 left-0 w-full z-50 bg-black/30 backdrop-blur-md text-white">
      <div className="max-w-7xl mx-auto flex items-center justify-between px-8 py-5">
        
        {/* Logo */}
        <h1 className="text-3xl font-extrabold text-yellow-400">
          SMJ Tour & Travels
        </h1>

        {/* Menu */}
        <ul className="flex items-center space-x-8 font-medium">
          <li>
            <a href="#" className="hover:text-yellow-400 transition">
              Home
            </a>
          </li>

          <li>
            <a href="#destinations" className="hover:text-yellow-400 transition">
              Destinations
            </a>
          </li>

          <li>
            <a href="#" className="hover:text-yellow-400 transition">
              Packages
            </a>
          </li>

          <li>
            <a href="#" className="hover:text-yellow-400 transition">
              Contact
            </a>
          </li>
        </ul>
      </div>
    </nav>
  );
}