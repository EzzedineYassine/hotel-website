import Link from 'next/link';

const rooms = [
  {
    id: 'standard-room',
    name: 'Standard Room',
    description: 'Our Standard Rooms offer a comfortable and cozy atmosphere, perfect for solo travelers or couples looking for a relaxing stay.',
    price: 45,
    image: 'https://images.unsplash.com/photo-1611892440504-42a792e24d32?q=80&w=2070&auto=format&fit=crop',
    features: ['1 King Bed or 2 Twin Beds', 'Air Conditioning', 'Free Wi-Fi', 'En-suite Bathroom', 'Satellite TV'],
  },
  {
    id: 'superior-room',
    name: 'Superior Room',
    description: 'Superior Rooms provide more space and a private balcony, offering lovely views of Hammamet or the hotel pool.',
    price: 65,
    image: 'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?q=80&w=2070&auto=format&fit=crop',
    features: ['1 King Bed', 'Private Balcony', 'Air Conditioning', 'Free Wi-Fi', 'Mini Fridge', 'Safe Box'],
  },
  {
    id: 'family-suite',
    name: 'Family Suite',
    description: 'Perfect for families, our suites feature two interconnected rooms and enhanced amenities to ensure everyone has a pleasant stay.',
    price: 95,
    image: 'https://images.unsplash.com/photo-1590490359683-658d3d23f972?q=80&w=1974&auto=format&fit=crop',
    features: ['Interconnected Rooms', '2 Bathrooms', 'Sitting Area', 'Air Conditioning', 'Free Wi-Fi', 'Satellite TV'],
  },
];

export default function RoomsPage() {
  return (
    <div className="bg-white py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h1 className="text-4xl font-bold text-gray-900 mb-4 tracking-tight">Our Rooms & Suites</h1>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Discover our range of accommodations designed to provide comfort and a touch of Tunisian tradition.
          </p>
        </div>

        <div className="space-y-20">
          {rooms.map((room, index) => (
            <div key={room.id} className={`flex flex-col lg:flex-row gap-12 items-center ${index % 2 === 1 ? 'lg:flex-row-reverse' : ''}`}>
              <div className="flex-1 w-full h-96 overflow-hidden rounded-xl shadow-lg">
                <img
                  src={room.image}
                  alt={room.name}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="flex-1">
                <h2 className="text-3xl font-bold text-gray-900 mb-4">{room.name}</h2>
                <p className="text-gray-600 mb-6 text-lg leading-relaxed">{room.description}</p>
                <div className="mb-8">
                  <h3 className="text-sm font-bold uppercase tracking-widest text-amber-800 mb-4">Key Features</h3>
                  <ul className="grid grid-cols-2 gap-y-2 gap-x-4">
                    {room.features.map((feature) => (
                      <li key={feature} className="flex items-center text-gray-600 text-sm">
                        <svg className="w-4 h-4 text-amber-800 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                        </svg>
                        {feature}
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="flex items-center justify-between border-t border-gray-100 pt-6">
                  <div>
                    <span className="text-gray-500 text-sm">Starting from</span>
                    <p className="text-2xl font-bold text-amber-800">${room.price} <span className="text-sm font-normal text-gray-500">/ night</span></p>
                  </div>
                  <Link
                    href="/booking"
                    className="px-8 py-3 bg-amber-800 text-white font-medium rounded hover:bg-amber-900 transition-colors uppercase tracking-widest text-sm"
                  >
                    Book This Room
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
