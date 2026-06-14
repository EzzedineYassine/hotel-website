export default function DiningPage() {
  const venues = [
    {
      name: 'Restaurant L’Amira',
      description: 'Our main dining venue offering a rich buffet of international and traditional Tunisian dishes. Experience the flavors of the Mediterranean in an elegant setting.',
      type: 'Buffet & A la Carte',
      image: 'https://images.unsplash.com/photo-1550966842-2849a472ffad?q=80&w=2070&auto=format&fit=crop',
    },
    {
      name: 'Poolside Bar',
      description: 'Relax by the water with a refreshing cocktail or a light snack. The perfect spot to enjoy the Tunisian sun.',
      type: 'Drinks & Snacks',
      image: 'https://images.unsplash.com/photo-1574062358646-608b171630b5?q=80&w=2069&auto=format&fit=crop',
    },
  ];

  return (
    <div className="bg-white">
      {/* Hero */}
      <section className="relative h-96 flex items-center justify-center bg-gray-900 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-black/50 z-10" />
          <img
            src="https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?q=80&w=2070&auto=format&fit=crop"
            alt="Dining at Hotel Amira"
            className="w-full h-full object-cover"
          />
        </div>
        <div className="relative z-20 text-center text-white">
          <h1 className="text-4xl md:text-5xl font-bold mb-4 tracking-tight">Dining Excellence</h1>
          <p className="text-xl max-w-2xl mx-auto px-4">Savor the finest Tunisian flavors and international cuisine.</p>
        </div>
      </section>

      {/* Venues */}
      <section className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="space-y-16">
          {venues.map((venue, index) => (
            <div key={venue.name} className={`flex flex-col lg:flex-row gap-12 ${index % 2 === 1 ? 'lg:flex-row-reverse' : ''}`}>
              <div className="flex-1 rounded-lg overflow-hidden h-80 shadow-md">
                <img src={venue.image} alt={venue.name} className="w-full h-full object-cover" />
              </div>
              <div className="flex-1 flex flex-col justify-center">
                <span className="text-amber-800 font-bold uppercase tracking-widest text-xs mb-2">{venue.type}</span>
                <h2 className="text-3xl font-bold mb-4">{venue.name}</h2>
                <p className="text-gray-600 text-lg leading-relaxed">{venue.description}</p>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
