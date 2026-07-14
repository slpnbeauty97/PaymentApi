import { Link } from "react-router-dom";

function Navbar() {
  return (
    <header className="border-b bg-white sticky top-0 z-50">

      <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">

        <Link
          to="/"
          className="text-3xl font-black text-blue-600"
        >
          LinkFlo
        </Link>

        <nav className="flex gap-6">

          <Link to="/">Home</Link>

          <Link to="/dashboard">
            Dashboard
          </Link>

        </nav>

      </div>

    </header>
  );
}

export default Navbar;