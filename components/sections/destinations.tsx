import React from 'react';
import CardDestination from '../shared/cardDestination';

const destinationsData = [
    {
        id: 1,
        name: "Uluwatu Temple",
        location: "Bali, Indonesia",
        image: "https://images.unsplash.com/photo-1537996194471-e657df975ab4?q=80&w=1000&auto=format&fit=crop"
    },
    {
        id: 2,
        name: "Komodo Island",
        location: "East Nusa Tenggara, Indonesia",
        image: "https://images.unsplash.com/photo-1518548419970-58e3b4079ab2?q=80&w=1000&auto=format&fit=crop"
    },
    {
        id: 3,
        name: "Monas",
        location: "Jakarta, Indonesia",
        image: "https://images.unsplash.com/photo-1555899434-94d1368aa7af?q=80&w=1000&auto=format&fit=crop"
    }
];

const Destinations = () => {
  return (
    <section id="destinations" className="py-24 px-6 md:px-12 lg:px-24 bg-sky-white">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
            <div className="max-w-2xl">
                <span className="text-secondary font-black uppercase tracking-widest text-sm mb-3 block animate-fade-in">
                    Top Destinations
                </span>
                <h2 className="text-4xl md:text-5xl font-bold text-primary text-balance">
                    Explore Our <span className="font-latin italic text-secondary">Indonesian</span> Wonders
                </h2>
            </div>
            <p className="text-secondary/70 text-lg max-w-md font-medium">
                Discover the breathtaking beauty of the Indonesian archipelago, from crystal clear waters to majestic volcanic landscapes.
            </p>
        </div>


        {/* Grid - 3 Columns */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {destinationsData.map((dest) => (
            <CardDestination
              key={dest.id}
              name={dest.name}
              location={dest.location}
              image={dest.image}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Destinations;
