import GadgetCard from "../components/GadgetCard";



function Home() {
  
  const gadgets = [
    {
      id: 1,
      name: "iPhone 14",
      image: "https://m.media-amazon.com/images/I/61cwywLZR-L._SX679_.jpg",
      price: "79999",
    },
    {
      id: 2,
      name: "Samsung Galaxy S23",
      image: "https://m.media-amazon.com/images/I/71asXBK4i7L._AC_UY218_.jpg",      
     
      price: "74999",
    },
    {
      id: 3,
      name: "MacBook Air M2",
      image:"https://m.media-amazon.com/images/I/41UnYGu7AGL._SX300_SY300_QL70_FMwebp_.jpg" ,
      price: "109999",
    },
    {
      id: 4,
      name: "Dell XPS 13",
      image:"https://m.media-amazon.com/images/I/71FrjQn-hlL._AC_UY218_.jpg" ,
      price: "99999",
    },
    {
      id: 5,
      name: "Sony WH-1000XM5",
      image: "https://m.media-amazon.com/images/I/71dnHOwbEqL._AC_UY218_.jpg",
      price: "29999",
    },
    {
      id: 6,
      name: "Apple Watch Series 8",
      image:"https://m.media-amazon.com/images/I/61bJZx1v8GL._AC_UY218_.jpg",
      price: "45999",
    },
    {
      id: 7,
      name: "iPad Pro M2",
      image:"https://m.media-amazon.com/images/I/71bJggEJt9L._AC_UY218_.jpg",
      price: "119999",
    },
    {
      id: 8,
      name: "PlayStation 5",
      image: "https://m.media-amazon.com/images/I/61z5oOk5fzL._SX522_.jpg",
      price: "55999",
    },
  ];

  return (
    <div className="px-8 py-12">
      <h1 className="text-4xl font-bold text-center mb-8  ">Popular  <span className="text-blue-500">Gadgets</span></h1>

      
      <div className="grid gap-8 grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
        {gadgets.map((gadget) => (
          <GadgetCard
            key={gadget.id}
            name={gadget.name}
            image={gadget.image}
            price={gadget.price}
          />
        ))}
      </div>
    </div>
  );
}

export default Home;
