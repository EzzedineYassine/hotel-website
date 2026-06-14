export default function FacilitiesPage() {
  const facilities = [
    {
      title: 'Swimming Pool',
      description: 'Our outdoor swimming pool is the heart of the hotel, surrounded by lush gardens and sun loungers for your relaxation.',
      image: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?q=80&w=2070&auto=format&fit=crop',
    },
    {
      title: 'Private Beach Access',
      description: 'A short walk leads you to our beautiful beach area where you can enjoy the Mediterranean waters.',
      image: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?q=80&w=2073&auto=format&fit=crop',
    },
    {
      title: 'Wellness Area',
      description: 'Indulge in traditional Hammam treatments and massages designed to rejuvenate your body and mind.',
      image: 'https://images.unsplash.com/photo-1544161515-4af6b1d462c2?q=80&w=2070&auto=format&fit=crop',
    },
  ];

  return (
    <div className="bg-white">
      <section className="bg-gray-50 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h1 className="text-4xl font-bold mb-4">Hotel Facilities</h1>
            <p className="text-gray-600 text-lg">Enhance your stay with our premium amenities.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {facilities.map((item) => (
              <div key={item.title} className="bg-white rounded-lg shadow-sm overflow-hidden hover:shadow-md transition-shadow">
                <div className="h-60 overflow-hidden">
                  <img src={item.image} alt={item.title} className="w-full h-full object-cover" />
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-bold mb-2">{item.title}</h3>
                  <p className="text-gray-600 text-sm">{item.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
