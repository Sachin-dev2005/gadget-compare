import React from 'react'

import logo2 from "../assets/logo2.jpg";

function Hero() {
  return (
    <section className="bg-gray-50 px-6 md:px-16 py-20 flex flex-col md:flex-row items-center justify-between ">
      
      {/* Left  */}
      <div className="max-w-xl text-center md:text-left">
        <h1 className="text-4xl md:text-5xl font-extrabold text-gray-900 leading-tight">
          Compare <span className="text-blue-600">Gadgets</span> Smarter,
          Buy Better ⚡
        </h1>
        <p className="mt-4 text-lg text-gray-600">
          Discover smartphones, laptops, and accessories. 
          Get detailed specs, prices, and make the right choice in seconds.
        </p>

        <div className="mt-6 flex flex-col sm:flex-row gap-4 justify-center md:justify-start">
          <button className="px-6 py-3 bg-blue-600 text-white font-medium rounded-lg shadow-md hover:bg-blue-700 transition">
            Explore Now
          </button>
          <button className="px-6 py-3 bg-gray-200 text-gray-800 font-medium rounded-lg hover:bg-gray-300 transition">
            Learn More
          </button>
        </div>
      </div>

      {/* Right */}
      <div className="mt-10 md:mt-0 md:ml-12 flex justify-center ">
        <img
          src={logo2}
          alt="Headphones"
          className="w-160 h-auto drop-shadow-lg rounded-lg "
        />
      </div>
    </section>
  );
}

export default Hero;
