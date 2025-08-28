function About() {
  return (
    <section className="px-6 py-12 bg-gray-50 text-gray-800">
      <div className="max-w-4xl mx-auto text-center">
        <h2 className="text-3xl md:text-4xl font-bold mb-6 text-blue-600">
          About Electronic Gadget Finder
        </h2>
        <p className="text-lg leading-relaxed mb-8">
          Welcome to <span className="font-semibold">Electronic Gadget Finder</span> – 
          your one-stop solution to explore and compare the latest gadgets online.
          Our platform helps you make smarter decisions by providing clear
          specifications, images, and comparisons between different electronic devices.
        </p>
      </div>

      
      <div className="grid md:grid-cols-2 gap-8 mt-10">
        <div className="bg-white p-6 rounded-xl shadow-md">
          <h3 className="text-2xl font-semibold text-blue-600 mb-4">🎯 Our Mission</h3>
          <p>
            Technology is evolving rapidly, and choosing the right gadget can be confusing.
            Our mission is to simplify your search by offering an easy-to-use platform
            where you can discover the best options for your needs.
          </p>
        </div>

        <div className="bg-white p-6 rounded-xl shadow-md">
          <h3 className="text-2xl font-semibold text-blue-600 mb-4">💡 Why Choose Us?</h3>
          <ul className="list-disc list-inside space-y-2">
            <li>Compare gadgets side by side with detailed specs</li>
            <li>Simple, clean, and mobile-friendly design</li>
            <li>Save time and effort before buying online</li>
            <li>Always updated with latest gadgets</li>
          </ul>
        </div>
      </div>

     
      <div className="mt-12 bg-blue-100 p-8 rounded-xl shadow-sm">
        <h3 className="text-2xl font-semibold text-blue-700 mb-4 text-center">
          🚀 Future Vision
        </h3>
        <p className="text-center max-w-3xl mx-auto">
          We aim to expand Electronic Gadget Finder into a global platform
          that not only compares gadgets but also provides reviews, ratings,
          and direct purchase links from trusted stores.
        </p>
      </div>
    </section>
  );
}

export default About;
