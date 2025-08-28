import { useState } from "react";
import { Menu, X } from "lucide-react";
import { Link } from "react-router-dom";

function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="bg-blue-600 text-white shadow-md">
      <div className="flex justify-between items-center px-6 py-4">
  
        <div className="text-xl md:text-2xl font-bold flex items-center gap-2">
          <span>🔍</span>
          <h1>Electronic Gadget Finder</h1>
        </div>

  
        <div className="hidden md:flex gap-6 text-lg">
          <Link to="/" className="hover:text-gray-200 transition">Home</Link>
          <Link to="/compare" className="hover:text-gray-200 transition">Compare</Link>
          <Link to="/about" className="hover:text-gray-200 transition">About</Link>
        </div>

       
        <div className="hidden md:flex items-center bg-white rounded-lg overflow-hidden shadow-sm ml-4">
          <input
            type="text"
            placeholder="Search gadgets..."
            className="px-4 py-2 text-black focus:outline-none"
          />
          <button className="bg-blue-700 px-4 py-2 hover:bg-blue-800 transition">
            Search
          </button>
        </div>

        
        <button className="md:hidden" onClick={() => setIsOpen(!isOpen)}>
          {isOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      
      {isOpen && (
        <div className="md:hidden flex flex-col gap-4 px-6 pb-4">
          <Link to="/" className="hover:text-gray-200 transition">Home</Link>
          <Link to="/compare" className="hover:text-gray-200 transition">Compare</Link>
          <Link to="/about" className="hover:text-gray-200 transition">About</Link>

          
          <div className="flex items-center bg-white rounded-lg overflow-hidden shadow-sm">
            <input
              type="text"
              placeholder="Search gadgets..."
              className="px-4 py-2 text-black focus:outline-none w-full"
            />
            <button className="bg-blue-700 px-4 py-2 hover:bg-blue-800 transition">
              Search
            </button>
          </div>
        </div>
      )}
    </nav>
  );
}

export default Navbar;
