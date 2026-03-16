import React from 'react';
import { motion } from 'motion/react';

const PRODUCTS = [
  { id: 1, name: "Blossom Keycap #01", price: "€85", image: "https://picsum.photos/seed/keycap1/600/600" },
  { id: 2, name: "Blossom Keycap #02", price: "€85", image: "https://picsum.photos/seed/keycap2/600/600" },
  { id: 3, name: "Blossom Keycap #03", price: "€85", image: "https://picsum.photos/seed/keycap3/600/600" },
  { id: 4, name: "Blossom Keycap #04", price: "€85", image: "https://picsum.photos/seed/keycap4/600/600" },
];

export const Shop: React.FC = () => {
  return (
    <main className="min-h-screen pt-40 px-10 pb-20">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-start mb-20 gap-10">
          <div className="max-w-xl">
            <p className="text-refined mb-6">Shop / Blossom Keycaps</p>
            <h1 className="text-6xl md:text-8xl font-light mb-8">Giving a second life to flowers.</h1>
            <p className="text-sm leading-relaxed opacity-60">
              Handmade resin mechanical keyboard keycaps with preserved flowers embedded inside. 
              Each piece is unique, universal switch & size.
            </p>
          </div>
          <div className="text-refined bg-white text-black px-6 py-3 rounded-full">
            Sold Out
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {PRODUCTS.map((product, index) => (
            <motion.div 
              key={product.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className="group cursor-pointer"
            >
              <div className="aspect-square bg-white/5 overflow-hidden mb-4 grayscale group-hover:grayscale-0 transition-all duration-700">
                <img src={product.image} alt={product.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" referrerPolicy="no-referrer" />
              </div>
              <div className="flex justify-between items-center">
                <h3 className="text-refined">{product.name}</h3>
                <span className="text-refined opacity-40">{product.price}</span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </main>
  );
};
