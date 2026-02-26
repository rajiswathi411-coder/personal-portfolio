import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav className="bg-black text-white p-4">
      <div className="max-w-6xl mx-auto flex justify-between items-center">
        <h1 className="text-xl font-bold">My Portfolio</h1>

        <div className="space-x-6">
          <Link to="/" className="hover:text-gray-300">
            Home
          </Link>
          <Link to="/about" className="hover:text-gray-300">
            About
          </Link>
          <Link to="/projects" className="hover:text-gray-300">
            Projects
          </Link>
          <Link to="/contact" className="hover:text-gray-300">
            Contact
          </Link>
           <a href="/resume.pdf"
           download 
           className="ml-4 bg-white text-black px-3 py-1 rounded hover:bg-gray-200 transition">Resume</a>

        </div>
      </div>
    </nav>
  );
}

export default Navbar;