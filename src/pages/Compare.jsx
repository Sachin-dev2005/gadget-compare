import React from "react";




function Compare() {
  return (
    <section className="px-6 py-12 bg-gray-50 text-gray-800 min-h-screen">
      <div className="max-w-5xl mx-auto">
        {/* Title */}
        <h2 className="text-3xl md:text-4xl font-bold text-center text-blue-600 mb-6">
          Compare Gadgets
        </h2>
        <p className="text-lg text-center text-gray-600 mb-10">
          Select gadgets to compare their features, specifications, and prices side by side.
        </p>

       
        <div className="overflow-x-auto">
          <table className="w-full border-collapse bg-white shadow-md rounded-xl">
            <thead className="bg-blue-600 text-white">
              <tr>
                <th className="p-4 text-left">Specification</th>
                <th className="p-4 text-center">📱 iPhone 14</th>
                <th className="p-4 text-center">📱 Samsung S23</th>
                
              </tr>
            </thead>
            <tbody>
              <tr className="border-b">
                <td className="p-4 font-semibold">Display</td>
                <td className="p-4 text-center">6.1" OLED</td>
                <td className="p-4 text-center">6.6" AMOLED</td>
               
              </tr>
              <tr className="border-b bg-gray-50">
                <td className="p-4 font-semibold">Processor</td>
                <td className="p-4 text-center">A15 Bionic</td>
                <td className="p-4 text-center">Snapdragon 8 Gen 2</td>
               
              </tr>
              <tr className="border-b">
                <td className="p-4 font-semibold">RAM</td>
                <td className="p-4 text-center">6 GB</td>
                <td className="p-4 text-center">8 GB</td>
                
              </tr>
              <tr className="border-b bg-gray-50">
                <td className="p-4 font-semibold">Storage</td>
                <td className="p-4 text-center">128 / 256 GB</td>
                <td className="p-4 text-center">256 / 512 GB</td>
                
              </tr>
              <tr className="border-b">
                <td className="p-4 font-semibold">Battery</td>
                <td className="p-4 text-center">3279 mAh</td>
                <td className="p-4 text-center">3900 mAh</td>
                
              </tr>
              <tr className="border-b bg-gray-50">
                <td className="p-4 font-semibold">Camera</td>
                <td className="p-4 text-center">12MP + 12MP</td>
                <td className="p-4 text-center">50MP + 12MP + 10MP</td>
                
              </tr>
              <tr>
                <td className="p-4 font-semibold">Price</td>
                <td className="p-4 text-center">$799</td>
                <td className="p-4 text-center">$999</td>
               
              </tr>
            </tbody>
          </table>
        </div>

        
        <div className="mt-10 text-center">
          <h3 className="text-2xl font-semibold text-blue-600 mb-4">
            🛒 Make the Right Choice
          </h3>
          <p className="text-gray-600 max-w-3xl mx-auto">
            With Electronic Gadget Finder, you can easily compare the latest smartphones 
            and gadgets to find the best option that matches your needs and budget. 
            Stay updated with the latest releases and save time before making your purchase.
          </p>
        </div>
      </div>
    </section>
  );
}

export default Compare;
