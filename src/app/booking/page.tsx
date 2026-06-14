'use client';

import { useState } from 'react';
import { createClerkSupabaseClient } from '@/lib/supabase';
import { useUser, useAuth } from '@clerk/nextjs';

export default function BookingPage() {
  const { user, isLoaded } = useUser();
  const { getToken } = useAuth();
  const [formData, setFormData] = useState({
    checkIn: '',
    checkOut: '',
    roomType: 'standard',
    guests: '1',
    specialRequests: '',
  });
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user) {
      alert('Please sign in to make a booking.');
      return;
    }

    setStatus('loading');
    try {
      const token = await getToken({ template: 'supabase' });
      const authenticatedSupabase = createClerkSupabaseClient(token || '');

      const { error } = await authenticatedSupabase.from('bookings').insert([
        {
          user_id: user.id,
          user_email: user.primaryEmailAddress?.emailAddress,
          check_in: formData.checkIn,
          check_out: formData.checkOut,
          room_type: formData.roomType,
          guests: parseInt(formData.guests),
          special_requests: formData.specialRequests,
          status: 'pending',
        },
      ]);

      if (error) throw error;
      setStatus('success');
    } catch (err) {
      console.error('Booking error:', err);
      setStatus('error');
    }
  };

  if (!isLoaded) return <div className="py-20 text-center">Loading...</div>;

  return (
    <div className="bg-gray-50 min-h-screen py-20">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white rounded-2xl shadow-xl overflow-hidden">
          <div className="bg-amber-800 py-10 px-8 text-center text-white">
            <h1 className="text-3xl font-bold mb-2 tracking-tight">Reserve Your Stay</h1>
            <p className="text-amber-100 uppercase tracking-[0.2em] text-xs">Hotel Amira Hammamet</p>
          </div>

          {status === 'success' ? (
            <div className="p-12 text-center">
              <div className="w-20 h-20 bg-green-50 rounded-full flex items-center justify-center mx-auto mb-6">
                <svg className="w-10 h-10 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
              </div>
              <h2 className="text-2xl font-bold text-gray-900 mb-4">Booking Request Sent!</h2>
              <p className="text-gray-600 mb-8">Thank you for choosing Hotel Amira. We have received your request and will contact you shortly to confirm your reservation.</p>
              <button
                onClick={() => setStatus('idle')}
                className="inline-block px-8 py-3 bg-amber-800 text-white font-bold rounded-md hover:bg-amber-900 transition-colors uppercase tracking-widest text-sm"
              >
                Make Another Booking
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="p-8 sm:p-12 space-y-8">
              {!user && (
                <div className="bg-amber-50 border border-amber-200 p-4 rounded-md text-amber-800 text-sm text-center mb-4">
                  Please <span className="font-bold">Sign In</span> to continue with your booking.
                </div>
              )}

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
                <div>
                  <label className="block text-sm font-bold text-gray-700 uppercase tracking-wider mb-2">Check-In Date</label>
                  <input
                    required
                    type="date"
                    className="w-full border-gray-200 rounded-lg focus:ring-amber-500 focus:border-amber-500 bg-gray-50 px-4 py-3"
                    value={formData.checkIn}
                    onChange={(e) => setFormData({ ...formData, checkIn: e.target.value })}
                  />
                </div>
                <div>
                  <label className="block text-sm font-bold text-gray-700 uppercase tracking-wider mb-2">Check-Out Date</label>
                  <input
                    required
                    type="date"
                    className="w-full border-gray-200 rounded-lg focus:ring-amber-500 focus:border-amber-500 bg-gray-50 px-4 py-3"
                    value={formData.checkOut}
                    onChange={(e) => setFormData({ ...formData, checkOut: e.target.value })}
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
                <div>
                  <label className="block text-sm font-bold text-gray-700 uppercase tracking-wider mb-2">Room Type</label>
                  <select
                    className="w-full border-gray-200 rounded-lg focus:ring-amber-500 focus:border-amber-500 bg-gray-50 px-4 py-3"
                    value={formData.roomType}
                    onChange={(e) => setFormData({ ...formData, roomType: e.target.value })}
                  >
                    <option value="standard">Standard Room</option>
                    <option value="superior">Superior Room</option>
                    <option value="family">Family Suite</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-bold text-gray-700 uppercase tracking-wider mb-2">Number of Guests</label>
                  <select
                    className="w-full border-gray-200 rounded-lg focus:ring-amber-500 focus:border-amber-500 bg-gray-50 px-4 py-3"
                    value={formData.guests}
                    onChange={(e) => setFormData({ ...formData, guests: e.target.value })}
                  >
                    {[1, 2, 3, 4, 5].map((n) => (
                      <option key={n} value={n}>{n} {n === 1 ? 'Guest' : 'Guests'}</option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-sm font-bold text-gray-700 uppercase tracking-wider mb-2">Special Requests</label>
                <textarea
                  rows={4}
                  className="w-full border-gray-200 rounded-lg focus:ring-amber-500 focus:border-amber-500 bg-gray-50 px-4 py-3"
                  placeholder="Any extra requirements?"
                  value={formData.specialRequests}
                  onChange={(e) => setFormData({ ...formData, specialRequests: e.target.value })}
                ></textarea>
              </div>

              <div className="pt-4">
                <button
                  type="submit"
                  disabled={status === 'loading' || !user}
                  className="w-full py-4 bg-amber-800 text-white font-bold rounded-lg hover:bg-amber-900 transition-colors shadow-lg shadow-amber-900/20 uppercase tracking-[0.2em] text-sm disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {status === 'loading' ? 'Processing...' : 'Request Reservation'}
                </button>
              </div>

              {status === 'error' && (
                <p className="text-red-500 text-sm text-center">Something went wrong. Please try again or contact us directly.</p>
              )}
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
