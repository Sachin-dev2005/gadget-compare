const Footer = () => {
  return (
    <footer className="bg-gray-900 text-gray-300 py-10 mt-10">
      <div className="container mx-auto px-6 grid md:grid-cols-3 gap-8">
        
        {/* Left*/}
        <div>
          <h2 className="text-2xl font-bold text-white flex items-center gap-2">
            🔍 Electronic Gadget Finder
          </h2>
          <p className="mt-3 text-sm leading-6">
            Compare the latest mobiles, laptops, and gadgets. 
            Find the best specs & prices before you buy!
          </p>
        </div>

        {/* Middle */}
        <div>
          <h3 className="text-lg font-semibold text-white mb-3">Quick Links</h3>
          <ul className="space-y-2 text-sm">
            <li><a href="/" className="hover:text-white transition">Home</a></li>
            <li><a href="/compare" className="hover:text-white transition">Compare</a></li>
            <li><a href="/about" className="hover:text-white transition">About</a></li>
          </ul>
        </div>

        {/* Right */}
        <div>
          <h3 className="text-lg font-semibold text-white mb-3">Contact</h3>
          <p className="text-sm">📧 sk9140086@gmail.com</p>
          <p className="text-sm">📱 +91 8207715031</p>
          <p className="text-sm">📍 Muzaffarpur, Bihar, India</p>
        </div>
      </div>

      {/* Bottom */}
      <div className="mt-8 border-t border-gray-700 pt-4 text-center text-sm text-gray-400">
        © {new Date().getFullYear()} Electronic Gadget Finder | Designed by <span className="text-white font-semibold">Sachin</span>
      </div>
    </footer>
  );
};

export default Footer;
