/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { WORKSHOPS } from '../data';
import { UserBooking, Workshop } from '../types';
import { Calendar, Users, HeartHandshake, CheckCircle2, Trash2, ShieldQuestion, Star, Sparkles } from 'lucide-react';

export function BookingSection() {
  const [activeTab, setActiveTab] = useState<'table' | 'workshop'>('table');
  const [workshops, setWorkshops] = useState<Workshop[]>(WORKSHOPS);
  const [bookings, setBookings] = useState<UserBooking[]>([]);

  // State for Table booking form
  const [tableForm, setTableForm] = useState({
    name: '',
    email: '',
    phone: '',
    date: '2026-06-16', // default Next Tuesday (opening day)
    time: '12:00',
    partySize: 2,
    hasDog: false,
    dogName: '',
    seatingOption: 'hose-room',
  });

  // State for Workshop booking form
  const [selectedWorkshopId, setSelectedWorkshopId] = useState<string>(WORKSHOPS[0].id);
  const [workshopForm, setWorkshopForm] = useState({
    name: '',
    email: '',
    phone: '',
  });

  // Success message after booking
  const [successInfo, setSuccessInfo] = useState<{
    text: string;
    sub: string;
  } | null>(null);

  // Load from local storage on mount
  useEffect(() => {
    const savedBookings = localStorage.getItem('old_firehouse_bookings');
    if (savedBookings) {
      setBookings(JSON.parse(savedBookings));
    }
  }, []);

  // Save to local storage helper
  const saveBookings = (newBookings: UserBooking[]) => {
    setBookings(newBookings);
    localStorage.setItem('old_firehouse_bookings', JSON.stringify(newBookings));
  };

  // Handle Table submit
  const handleTableSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!tableForm.name || !tableForm.email) return;

    const newBooking: UserBooking = {
      id: 'tb-' + Date.now(),
      name: tableForm.name,
      email: tableForm.email,
      phone: tableForm.phone,
      date: tableForm.date,
      time: tableForm.time,
      partySize: tableForm.partySize,
      hasDog: tableForm.hasDog,
      dogName: tableForm.hasDog ? tableForm.dogName : undefined,
      type: 'table',
      notes: `Seating preference: ${getSeatingName(tableForm.seatingOption)}`,
    };

    const updated = [newBooking, ...bookings];
    saveBookings(updated);

    // set success message with customized dog greeting if they bring a pup
    const seatingName = getSeatingName(tableForm.seatingOption);
    const dogPart = tableForm.hasDog
      ? `Complimentary raw-pressed barley water and sourdough cookies are officially reserved for ${tableForm.dogName}! 🐾`
      : 'We look forward to hosting you.';
    
    setSuccessInfo({
      text: `Table reserved successfully in the ${seatingName}!`,
      sub: `Confirmation sent to ${tableForm.email}. ${dogPart} No prepayment required.`
    });

    // Reset Table Form keeps email/name cached for user ease
    setTableForm({
      ...tableForm,
      hasDog: false,
      dogName: '',
    });

    // Clear alert after 8s
    setTimeout(() => setSuccessInfo(null), 8000);
  };

  // Handle Workshop submit
  const handleWorkshopSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!workshopForm.name || !workshopForm.email) return;

    const targetW = workshops.find((w) => w.id === selectedWorkshopId);
    if (!targetW || targetW.availableSpots <= 0) return;

    const newBooking: UserBooking = {
      id: 'ws-' + Date.now(),
      name: workshopForm.name,
      email: workshopForm.email,
      phone: workshopForm.phone,
      date: targetW.date,
      time: targetW.time,
      partySize: 1,
      hasDog: false,
      type: 'workshop',
      targetId: selectedWorkshopId,
      notes: `Class: ${targetW.title}`
    };

    // Decrement available spots locally
    const updatedWorkshops = workshops.map((w) => {
      if (w.id === selectedWorkshopId) {
        return { ...w, availableSpots: w.availableSpots - 1 };
      }
      return w;
    });
    setWorkshops(updatedWorkshops);

    const updatedBookings = [newBooking, ...bookings];
    saveBookings(updatedBookings);

    setSuccessInfo({
      text: `Masterclass spot locked in for: ${targetW.title}!`,
      sub: `Prepare your apron! Hosted by ${targetW.instructor} on ${targetW.date} at the ancient bakery counter.`
    });

    // Clear alert after 8s
    setTimeout(() => setSuccessInfo(null), 8000);
  };

  // Cancel booking
  const cancelBooking = (id: string) => {
    const bookingToCancel = bookings.find((b) => b.id === id);
    if (bookingToCancel && bookingToCancel.type === 'workshop') {
      // Return spot
      setWorkshops((prev) =>
        prev.map((w) => {
          if (w.id === bookingToCancel.targetId) {
            return { ...w, availableSpots: w.availableSpots + 1 };
          }
          return w;
        })
      );
    }
    const filtered = bookings.filter((b) => b.id !== id);
    saveBookings(filtered);
  };

  const getSeatingName = (opt: string) => {
    switch (opt) {
      case 'hose-room':
        return 'Ancient Engine Hose Bay Room (Cozy brick)';
      case 'brew-tun':
        return 'Sip Bay next to Lark Hill Brewery Copper Tuns';
      case 'sidewalk':
        return 'Baking Sidewalk Terrace (Sunlit morning)';
      case 'dog-snug':
        return 'The Dog Snug & Fireplace Lounge (Pups rule)';
      default:
        return 'Main Hall';
    }
  };

  return (
    <section id="booking-section" className="grid grid-cols-1 lg:grid-cols-3 gap-8">
      {/* Booking Form (2/3 width) */}
      <div className="lg:col-span-2 space-y-6">
        <div>
          <h2 className="font-serif text-3xl font-bold tracking-tight text-stone-900">Reserve Your Firehouse Table</h2>
          <p className="text-stone-600 text-sm mt-1">
            Book a cozy table inside the high-roofed engine bay of our historic converted fire station, or reserve a spot in our student-led workshops.
          </p>
        </div>

        {/* Form Selector Tabs */}
        <div className="flex border-b border-brick-200">
          <button
            onClick={() => setActiveTab('table')}
            id="tab-book-table"
            className={`text-sm py-2.5 px-6 font-bold flex items-center gap-2 border-b-2 transition-all ${
              activeTab === 'table'
                ? 'border-fire-600 text-fire-600'
                : 'border-transparent text-stone-500 hover:text-stone-800'
            }`}
          >
            <Users className="w-4 h-4" />
            Table Booking (Dog friendly!)
          </button>
          <button
            onClick={() => setActiveTab('workshop')}
            id="tab-book-workshop"
            className={`text-sm py-2.5 px-6 font-bold flex items-center gap-2 border-b-2 transition-all ${
              activeTab === 'workshop'
                ? 'border-fire-600 text-fire-600'
                : 'border-transparent text-stone-500 hover:text-stone-800'
            }`}
          >
            <Calendar className="w-4 h-4" />
            Bakery & Brewery Masterclasses
          </button>
        </div>

        {/* Success Prompt */}
        {successInfo && (
          <div className="bg-emerald-50 border border-emerald-300 rounded-2xl p-5 flex items-start gap-3.5 animate-fadeIn">
            <CheckCircle2 className="w-5 h-5 text-emerald-600 mt-0.5 flex-shrink-0" />
            <div>
              <h4 className="font-bold text-emerald-950 text-sm">{successInfo.text}</h4>
              <p className="text-emerald-800 text-xs mt-1 leading-relaxed">{successInfo.sub}</p>
            </div>
          </div>
        )}

        {activeTab === 'table' ? (
          /* TABLE BOOKING FORM */
          <form onSubmit={handleTableSubmit} className="bg-white border border-brick-200/80 rounded-2xl p-6 shadow-xs space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold text-stone-600 uppercase tracking-wider mb-1">Your Full Name:</label>
                <input
                  type="text"
                  required
                  value={tableForm.name}
                  onChange={(e) => setTableForm({ ...tableForm, name: e.target.value })}
                  id="book-table-name"
                  placeholder="e.g. Liam Gallagher"
                  className="w-full text-xs bg-brick-50 border border-brick-200 focus:border-fire-500 rounded-lg p-2.5 outline-none transition-colors"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-stone-600 uppercase tracking-wider mb-1">Email Address:</label>
                <input
                  type="email"
                  required
                  value={tableForm.email}
                  onChange={(e) => setTableForm({ ...tableForm, email: e.target.value })}
                  id="book-table-email"
                  placeholder="e.g. liam@salford.ac.uk"
                  className="w-full text-xs bg-brick-50 border border-brick-200 focus:border-fire-500 rounded-lg p-2.5 outline-none transition-colors"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div>
                <label className="block text-xs font-bold text-stone-600 uppercase tracking-wider mb-1">Select Date:</label>
                <input
                  type="date"
                  required
                  value={tableForm.date}
                  onChange={(e) => setTableForm({ ...tableForm, date: e.target.value })}
                  id="book-table-date"
                  className="w-full text-xs bg-brick-50 border border-brick-200 focus:border-fire-500 rounded-lg p-2.5 outline-none transition-colors"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-stone-600 uppercase tracking-wider mb-1">Select Time:</label>
                <input
                  type="time"
                  required
                  value={tableForm.time}
                  onChange={(e) => setTableForm({ ...tableForm, time: e.target.value })}
                  id="book-table-time"
                  className="w-full text-xs bg-brick-50 border border-brick-200 focus:border-fire-500 rounded-lg p-2.5 outline-none transition-colors"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-stone-600 uppercase tracking-wider mb-1">Party Size:</label>
                <select
                  value={tableForm.partySize}
                  onChange={(e) => setTableForm({ ...tableForm, partySize: parseInt(e.target.value) })}
                  id="book-table-party"
                  className="w-full text-xs bg-brick-50 border border-brick-200 focus:border-fire-500 rounded-lg p-2.5 outline-none transition-colors"
                >
                  {[1, 2, 3, 4, 5, 6, 7, 8].map((size) => (
                    <option key={size} value={size}>
                      {size} {size === 1 ? 'Person' : 'People'}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-stone-600 uppercase tracking-wider mb-1">Cozy Seating Preference:</label>
              <select
                value={tableForm.seatingOption}
                onChange={(e) => setTableForm({ ...tableForm, seatingOption: e.target.value })}
                id="book-table-seating"
                className="w-full text-xs bg-brick-50 border border-brick-200 focus:border-fire-500 rounded-lg p-2.5 outline-none transition-colors"
              >
                <option value="hose-room">Ancient Engine Hose Bay Room (Cozy brick, local music vibes)</option>
                <option value="brew-tun">Taps Snooze: Next to Lark Hill Brewery Copper Tuns</option>
                <option value="sidewalk">Baking Sidewalk Terrace (Sunlit outdoor, great for people-watching)</option>
                <option value="dog-snug">The Dog Snug & Fireplace Lounge (Comfy chairs, lots of treats)</option>
              </select>
            </div>

            {/* Dog friendly option */}
            <div className="bg-amber-50/70 border border-amber-200 p-4 rounded-xl space-y-3">
              <div className="flex items-center gap-2">
                <input
                  type="checkbox"
                  id="has-dog-checkbox"
                  checked={tableForm.hasDog}
                  onChange={(e) => setTableForm({ ...tableForm, hasDog: e.target.checked })}
                  className="w-4 h-4 text-fire-600 accent-fire-600 rounded cursor-pointer"
                />
                <label htmlFor="has-dog-checkbox" className="text-xs font-bold text-stone-800 cursor-pointer flex items-center gap-1">
                  🐾 Bringing a pup along? (The Old Fire Station is passionately Dog-Friendly!)
                </label>
              </div>

              {tableForm.hasDog && (
                <div className="animate-fadeIn">
                  <label className="block text-[11px] font-bold text-stone-600 uppercase tracking-tight mb-1">What is your dog's name?</label>
                  <input
                    type="text"
                    required
                    value={tableForm.dogName}
                    onChange={(e) => setTableForm({ ...tableForm, dogName: e.target.value })}
                    id="dog-name-input"
                    placeholder="e.g. Winston / Bella"
                    className="w-sm text-xs bg-white border border-amber-300 focus:border-amber-500 rounded-lg p-2.5 outline-none transition-colors"
                  />
                  <span className="block text-[10px] text-amber-700 font-medium mt-1">
                    🦴 Check-in bonus: This locks in a complimentary sourdough bone-biscuit baked fresh by our apprentices!
                  </span>
                </div>
              )}
            </div>

            <button
              type="submit"
              id="submit-table-booking"
              className="w-full text-xs font-black uppercase text-white bg-fire-600 hover:bg-fire-700 transition-colors py-3.5 rounded-lg shadow-xs"
            >
              Lock In Free Table Booking
            </button>
          </form>
        ) : (
          /* WORKSHOP MASTERCLASS BOOKING FORM */
          <div className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {workshops.map((w) => (
                <div
                  key={w.id}
                  className={`border rounded-2xl p-5 bg-white flex flex-col justify-between transition-all ${
                    selectedWorkshopId === w.id
                      ? 'border-fire-600 ring-2 ring-fire-100/50'
                      : 'border-brick-200/80 hover:border-brick-300'
                  }`}
                >
                  <div>
                    <div className="flex justify-between items-start mb-2">
                      <span className="text-[10px] font-bold uppercase tracking-wider bg-brick-100 text-stone-700 px-2 py-0.5 rounded">
                        {w.level}
                      </span>
                      <span className="text-xs font-mono font-bold text-fire-600">£{w.price} per person</span>
                    </div>

                    <h4 className="font-serif font-bold text-lg text-stone-900 mb-1">{w.title}</h4>
                    <span className="text-[10px] text-stone-500 font-mono block mb-3">Hosted by {w.instructor}</span>
                    <p className="text-xs text-stone-600 leading-relaxed mb-4">{w.description}</p>
                  </div>

                  <div className="border-t border-brick-100 pt-3 flex items-center justify-between mt-auto">
                    <span className="text-xs text-stone-500">
                      📅 {w.date}
                    </span>
                    <button
                      type="button"
                      onClick={() => setSelectedWorkshopId(w.id)}
                      id={`select-workshop-${w.id}`}
                      className={`text-xs px-3 py-1.5 rounded-lg font-bold transition-all ${
                        selectedWorkshopId === w.id
                          ? 'bg-fire-600 text-white'
                          : 'bg-brick-100 hover:bg-brick-200 text-stone-800'
                      }`}
                    >
                      {selectedWorkshopId === w.id ? 'Selected' : 'Choose Class'}
                    </button>
                  </div>
                </div>
              ))}
            </div>

            {/* Submit reservation spot */}
            {selectedWorkshopId && (
              <form onSubmit={handleWorkshopSubmit} className="bg-white border border-brick-200/80 rounded-2xl p-6 shadow-xs space-y-4">
                <h4 className="font-serif font-bold text-stone-900 border-b border-brick-100 pb-2">
                  Enroll in: {workshops.find((w) => w.id === selectedWorkshopId)?.title}
                </h4>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-stone-600 uppercase tracking-wider mb-1">Your Full Name:</label>
                    <input
                      type="text"
                      required
                      value={workshopForm.name}
                      onChange={(e) => setWorkshopForm({ ...workshopForm, name: e.target.value })}
                      id="book-workshop-name"
                      placeholder="e.g. Liam Gallagher"
                      className="w-full text-xs bg-brick-50 border border-brick-200 focus:border-fire-500 rounded-lg p-2.5 outline-none transition-colors"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-stone-600 uppercase tracking-wider mb-1">Email Address:</label>
                    <input
                      type="email"
                      required
                      value={workshopForm.email}
                      onChange={(e) => setWorkshopForm({ ...workshopForm, email: e.target.value })}
                      id="book-workshop-email"
                      placeholder="e.g. liam@salford.ac.uk"
                      className="w-full text-xs bg-brick-50 border border-brick-200 focus:border-fire-500 rounded-lg p-2.5 outline-none transition-colors"
                    />
                  </div>
                </div>

                <div className="flex items-center justify-between pt-2">
                  <span className="text-xs text-stone-500">
                    Spots Left: <strong className="text-stone-800">{workshops.find((w) => w.id === selectedWorkshopId)?.availableSpots}</strong> / {workshops.find((w) => w.id === selectedWorkshopId)?.totalSpots}
                  </span>
                  
                  <button
                    type="submit"
                    disabled={(workshops.find((w) => w.id === selectedWorkshopId)?.availableSpots ?? 0) <= 0}
                    id="submit-workshop-booking"
                    className="text-xs font-bold text-white bg-brick-800 hover:bg-stone-900 disabled:bg-stone-300 py-3 px-6 rounded-lg transition-colors"
                  >
                    Confirm Spot Reservation (£0 Deposit required)
                  </button>
                </div>
              </form>
            )}
          </div>
        )}
      </div>

      {/* Your Bookings List (1/3 width) */}
      <div className="space-y-6">
        <div className="bg-white border border-brick-200 rounded-2xl p-6 shadow-sm min-h-[440px] flex flex-col justify-between">
          <div>
            <div className="flex items-center gap-2 mb-4 border-b border-brick-100 pb-3">
              <span className="text-lg">📂</span>
              <h3 className="font-serif font-bold text-lg text-stone-900">Your Reserved Visits</h3>
            </div>

            {bookings.length === 0 ? (
              <div className="text-center py-16">
                <span className="text-3xl block mb-2 opacity-50">🎟️</span>
                <p className="text-stone-500 text-xs font-medium">You don’t have any active reservations simulated for this session.</p>
                <p className="text-[10px] text-stone-400 mt-1 leading-relaxed">Book a table or masterclass spot on the left to test the active live booking engine.</p>
              </div>
            ) : (
              <div className="space-y-4 max-h-[340px] overflow-y-auto pr-1">
                {bookings.map((b) => (
                  <div
                    key={b.id}
                    className="border border-brick-200 bg-brick-50/60 p-4 rounded-xl space-y-2.5 relative group hover:border-brick-300 transition-all"
                  >
                    <button
                      onClick={() => cancelBooking(b.id)}
                      id={`cancel-booking-${b.id}`}
                      className="absolute top-3 right-3 text-stone-400 hover:text-fire-600 transition-colors"
                      title="Cancel Booking"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>

                    <div className="flex items-center gap-1.5">
                      <span className={`text-[9px] font-extrabold px-1.5 py-0.5 rounded uppercase tracking-wider ${
                        b.type === 'table'
                          ? 'bg-amber-100 text-amber-800 border border-amber-200'
                          : 'bg-fire-100 text-fire-800 border border-fire-200'
                      }`}>
                        {b.type === 'table' ? 'Table Booking' : 'Class Enrollment'}
                      </span>
                    </div>

                    <div className="space-y-1">
                      <h4 className="font-serif font-bold text-sm text-stone-900">{b.name}</h4>
                      <p className="text-[11px] text-stone-600 font-medium">
                        🗓️ {b.date} at {b.time}
                      </p>
                      {b.type === 'table' && (
                        <p className="text-[11px] text-stone-500">
                          👥 Party Size: {b.partySize} {b.partySize === 1 ? 'person' : 'people'}
                        </p>
                      )}
                      {b.hasDog && (
                        <p className="text-[11px] text-amber-700 font-semibold inline-flex items-center gap-1 bg-amber-50 border border-amber-200/50 px-2 py-0.5 rounded-md">
                          🐶 Pup Winston Spot Reserved ({b.dogName})
                        </p>
                      )}
                      <p className="text-[10px] text-stone-500 italic font-mono bg-white p-1.5 border border-brick-100/50 rounded mt-2">
                        {b.notes}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          <div className="border-t border-brick-100 pt-4 mt-4 space-y-3 bg-stone-50/60 p-3.5 rounded-xl text-xs text-stone-500 leading-relaxed border">
            <h5 className="font-bold text-stone-700 flex items-center gap-1">
              <span>🎟️</span> Campus Sourcing Guarantee
            </h5>
            <p className="text-[11px]">
              Because we function as part of the <strong>University of Salford</strong>, your mock reservations aid spatial planning for brewing and kitchen students.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
