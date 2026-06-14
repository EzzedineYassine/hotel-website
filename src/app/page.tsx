import Link from 'next/link';

export default function Home() {
  return (
    <div className="flex flex-col w-full">
      {/* Hero Section */}
      <section className="relative h-[80vh] flex items-center justify-center bg-gray-900 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-black/40 z-10" />
          <img
            src="https://images.unsplash.com/photo-1571896349842-33c89424de2d?q=80&w=2080&auto=format&fit=crop"
            alt="Hotel Amira Exterior"
            className="w-full h-full object-cover"
          />
        </div>

        <div className="relative z-20 text-center px-4 max-w-4xl">
          <h1 className="text-4xl md:text-6xl font-bold text-white mb-6 tracking-tight">
            Experience Authentic Tunisian Hospitality
          </h1>
          <p className="text-xl text-gray-100 mb-10 max-w-2xl mx-auto">
            Nestled in the beautiful coastal city of Hammamet, Hotel Amira offers a perfect blend of comfort, tradition, and Mediterranean charm.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/rooms"
              className="px-8 py-4 bg-amber-800 text-white font-medium rounded-md hover:bg-amber-900 transition-colors uppercase tracking-widest text-sm"
            >
              Explore Rooms
            </Link>
            <Link
              href="/booking"
              className="px-8 py-4 bg-white text-gray-900 font-medium rounded-md hover:bg-gray-100 transition-colors uppercase tracking-widest text-sm"
            >
              Book Your Stay
            </Link>
          </div>
        </div>
      </section>

      {/* Overview Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-sm font-semibold text-amber-800 uppercase tracking-[0.3em] mb-4">Welcome to Hotel Amira</h2>
            <h3 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">A Gem in Hammamet</h3>
            <div className="w-20 h-1 bg-amber-800 mx-auto mb-8" />
            <p className="text-lg text-gray-600 max-w-3xl mx-auto leading-relaxed">
              Located in Eastern Hammamet, just a short stroll from the sparkling Mediterranean Sea, Hotel Amira is your gateway to the rich culture and stunning landscapes of Tunisia. Whether you're here for a relaxing beach holiday or to explore the historic medina, our hotel provides the ideal home base.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="flex flex-col items-center text-center p-6">
              <div className="w-16 h-16 bg-amber-50 rounded-full flex items-center justify-center mb-6">
                <svg className="w-8 h-8 text-amber-800" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
                </svg>
              </div>
              <h4 className="text-xl font-bold mb-4">Comfortable Stay</h4>
              <p className="text-gray-600">Thoughtfully designed rooms equipped with modern amenities for your relaxation.</p>
            </div>
            <div className="flex flex-col items-center text-center p-6">
              <div className="w-16 h-16 bg-amber-50 rounded-full flex items-center justify-center mb-6">
                <svg className="w-8 h-8 text-amber-800" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3m9 9a9 9 0 01-9-9m9 9c1.657 0 3-4.03 3-9s-1.343-9-3-9m0 18c-1.657 0-3-4.03-3-9s1.343-9 3-9m-9 9a9 9 0 019-9" />
                </svg>
              </div>
              <h4 className="text-xl font-bold mb-4">Prime Location</h4>
              <p className="text-gray-600">Minutes away from Hammamet Beach, the Kasbah, and local attractions.</p>
            </div>
            <div className="flex flex-col items-center text-center p-6">
              <div className="w-16 h-16 bg-amber-50 rounded-full flex items-center justify-center mb-6">
                <svg className="w-8 h-8 text-amber-800" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 8v13m0-13V6a2 2 0 112 2h-2zm0 0V5.5A2.5 2.5 0 109.5 8H12zm-7 4h14M5 12a2 2 0 110-4h14a2 2 0 110 4M5 12v7a2 2 0 002 2h10a2 2 0 002-2v-7" />
                </svg>
              </div>
              <h4 className="text-xl font-bold mb-4">Exquisite Dining</h4>
              <p className="text-gray-600">Savor the flavors of Tunisia with our locally inspired culinary offerings.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Rooms Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-end mb-12">
            <div>
              <h2 className="text-sm font-semibold text-amber-800 uppercase tracking-[0.3em] mb-4">Accommodations</h2>
              <h3 className="text-3xl font-bold text-gray-900">Featured Rooms</h3>
            </div>
            <Link href="/rooms" className="text-amber-800 font-medium hover:underline tracking-widest text-sm uppercase">
              View All Rooms &rarr;
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {/* Room 1 */}
            <div className="bg-white rounded-lg overflow-hidden shadow-sm hover:shadow-md transition-shadow">
              <div className="h-64 overflow-hidden">
                <img
                  src="https://images.unsplash.com/photo-1611892440504-42a792e24d32?q=80&w=2070&auto=format&fit=crop"
                  alt="Standard Room"
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                />
              </div>
              <div className="p-6">
                <h4 className="text-xl font-bold mb-2">Standard Room</h4>
                <p className="text-gray-600 text-sm mb-4">Comfortable and cozy rooms perfect for solo travelers or couples.</p>
                <div className="flex justify-between items-center">
                  <span className="text-amber-800 font-bold">From $45/night</span>
                  <Link href="/rooms" className="text-sm font-medium hover:text-amber-800 underline">Details</Link>
                </div>
              </div>
            </div>

            {/* Room 2 */}
            <div className="bg-white rounded-lg overflow-hidden shadow-sm hover:shadow-md transition-shadow">
              <div className="h-64 overflow-hidden">
                <img
                  src="https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?q=80&w=2070&auto=format&fit=crop"
                  alt="Superior Room"
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                />
              </div>
              <div className="p-6">
                <h4 className="text-xl font-bold mb-2">Superior Room</h4>
                <p className="text-gray-600 text-sm mb-4">Spacious rooms with a balcony offering beautiful views of the city or pool.</p>
                <div className="flex justify-between items-center">
                  <span className="text-amber-800 font-bold">From $65/night</span>
                  <Link href="/rooms" className="text-sm font-medium hover:text-amber-800 underline">Details</Link>
                </div>
              </div>
            </div>

            {/* Room 3 */}
            <div className="bg-white rounded-lg overflow-hidden shadow-sm hover:shadow-md transition-shadow">
              <div className="h-64 overflow-hidden">
                <img
                  src="https://images.unsplash.com/photo-1590490359683-658d3d23f972?q=80&w=1974&auto=format&fit=crop"
                  alt="Family Suite"
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                />
              </div>
              <div className="p-6">
                <h4 className="text-xl font-bold mb-2">Family Suite</h4>
                <p className="text-gray-600 text-sm mb-4">Ideal for families, providing extra space and amenities for a comfortable stay.</p>
                <div className="flex justify-between items-center">
                  <span className="text-amber-800 font-bold">From $95/night</span>
                  <Link href="/rooms" className="text-sm font-medium hover:text-amber-800 underline">Details</Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
