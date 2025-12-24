import React, { useState, useEffect } from 'react';
import axios from 'axios';

const App = () => {
  const [menuItems, setMenuItems] = useState([]);

  // Fetch data from your DRF backend
  useEffect(() => {
    axios.get('http://127.0.0.1:8000/api/menu/')
      .then(res => setMenuItems(res.data))
      .catch(err => {
        console.log("Backend not connected yet, using mock data");
        setMenuItems([
          { id: 1, name: "Truffle Pasta", price: "24", description: "Fresh handmade tagliatelle with black truffle cream." },
          { id: 2, name: "Seared Scallops", price: "18", description: "Pan-seared with cauliflower purée and lemon butter." }
        ]);
      });
  }, []);

  return (
    <div className="min-h-screen bg-white text-gray-900">
      {/* Navbar */}
      <nav className="flex justify-between items-center px-10 py-6 border-b">
        <h1 className="text-2xl font-serif font-bold tracking-tighter text-orange-600">LUMIÈRE</h1>
        <div className="space-x-8 font-medium text-sm uppercase tracking-widest">
          <a href="#" className="hover:text-orange-600">Menu</a>
          <a href="#" className="hover:text-orange-600">Reservations</a>
          <a href="#" className="bg-black text-white px-5 py-2 rounded-full">Order Now</a>
        </div>
      </nav>

      {/* Hero */}
      <header className="relative h-[60vh] flex items-center justify-center bg-gray-900">
        <div className="text-center z-10 px-4">
          <h2 className="text-6xl md:text-8xl font-serif text-white mb-4">Fine Dining</h2>
          <p className="text-gray-300 text-lg max-w-lg mx-auto italic">A symphony of flavors in every bite.</p>
        </div>
      </header>

      {/* Menu Grid */}
      <section className="max-w-6xl mx-auto py-20 px-10">
        <h3 className="text-4xl font-serif mb-12 text-center underline decoration-orange-500 underline-offset-8">The Menu</h3>
        <div className="grid md:grid-cols-2 gap-12">
          {menuItems.map(item => (
            <div key={item.id} className="flex justify-between border-b border-dashed border-gray-300 pb-4 group">
              <div>
                <h4 className="text-xl font-bold group-hover:text-orange-600 transition-colors">{item.name}</h4>
                <p className="text-gray-500 text-sm mt-1">{item.description}</p>
              </div>
              <span className="text-xl font-medium">${item.price}</span>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};

export default App;