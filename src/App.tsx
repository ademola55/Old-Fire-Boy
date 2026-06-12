/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { StatusTracker } from './components/StatusTracker';
import { BakerySection } from './components/BakerySection';
import { BrewerySection } from './components/BrewerySection';
import { BookingSection } from './components/BookingSection';
import { EveningPoll } from './components/EveningPoll';
import { 
  Flame, 
  MapPin, 
  Leaf, 
  Heart, 
  Sparkles, 
  Award, 
  ChevronRight, 
  Clock, 
  Coffee, 
  Dog, 
  Instagram, 
  ShieldCheck, 
  Info,
  Layers
} from 'lucide-react';

// Interactive Tasting Wheel matching the delicious round bowl shown in the Mockup image
function InteractiveTastingWheel() {
  const [activeSegment, setActiveSegment] = useState<number>(0);

  const segments = [
    { name: 'Artisan Sourdough crumb', emoji: '🍞', color: 'from-amber-100 to-amber-250', desc: 'Sustainably stone-ground heritage wheat with a rich 36h crust wild crumb.', fact: 'Yesterday\'s crusts replace 15% of brewing crops.' },
    { name: 'Lark Hill Citrus Hops', emoji: '🌿', color: 'from-[#D2E0BF] to-[#AABD9C]', desc: 'Cascade & Centennial hops processed live with clean notes of grapefruit.', fact: 'Grown on-site in our urban campus hop trellis.' },
    { name: 'Peel Park Organic Honey', emoji: '🍯', color: 'from-yellow-100 to-yellow-250', desc: 'Raw nectar harvested straight from local honeybee reservation boxes.', fact: 'Located just 0.4 miles from the counter!' },
    { name: 'Lancashire Cheddar Gold', emoji: '🧀', color: 'from-orange-100 to-amber-200', desc: 'Sharp, griddled mature Lancashire cheese for our legendary griddle toasties.', fact: 'Sourced from cooperative farms under 9 miles.' },
    { name: 'Irwell Valley Wild Garlic', emoji: '🧄', color: 'from-slate-100 to-slate-200', desc: 'Fresh wild garlic leaves hand-foraged daily next to campus corridors.', fact: 'Bakes into our rosemary garlic morning rolls.' },
  ];

  return (
    <div className="relative w-72 h-72 sm:w-96 sm:h-96 rounded-full flex items-center justify-center bg-[#FAF8F2] shadow-xl border-4 border-[#E8E4D9] p-4 group select-none animate-fadeIn">
      {/* Outer spinning ring decoration */}
      <div className="absolute inset-0 rounded-full border border-[#D8D2C4] border-dashed animate-[spin_60s_linear_infinite] pointer-events-none" />

      {/* Circle center hub */}
      <div className="absolute w-44 h-44 sm:w-56 sm:h-56 rounded-full bg-white shadow-lg border border-[#E8E4D9] z-20 flex flex-col items-center justify-center p-6 text-center transition-all duration-300">
        <span className="text-3xl sm:text-4xl mb-1 sm:mb-2">{segments[activeSegment].emoji}</span>
        <h4 className="font-serif font-black text-xs sm:text-sm text-stone-900 tracking-tight leading-tight min-h-[1.5rem]">
          {segments[activeSegment].name}
        </h4>
        <p className="text-[9px] sm:text-[10px] text-stone-500 leading-normal mt-1 min-h-[2.5rem]">
          {segments[activeSegment].desc}
        </p>
        <span className="text-[8px] font-mono text-[#556B2F] font-bold uppercase tracking-wider bg-[#F4F6F2] py-0.5 px-2 rounded-full mt-2 border border-[#CDD9C4]">
          {segments[activeSegment].fact}
        </span>
      </div>

      {/* Arc segments */}
      <div className="absolute inset-4 rounded-full overflow-hidden z-10 flex items-center justify-center">
        {segments.map((seg, idx) => {
          const rotation = (idx * 360) / segments.length;
          const isActive = idx === activeSegment;
          return (
            <button
              key={idx}
              onClick={() => setActiveSegment(idx)}
              onMouseEnter={() => setActiveSegment(idx)}
              style={{
                transform: `rotate(${rotation}deg) skewY(-18deg)`,
                transformOrigin: '50% 50%',
              }}
              className={`absolute w-1/2 h-1/2 top-0 left-0 transition-all duration-300 ${
                isActive 
                  ? 'bg-gradient-to-tr ' + seg.color + ' opacity-40 scale-103 z-15'
                  : 'bg-transparent hover:opacity-10 opacity-5'
              } border border-[#FAF8F2] cursor-pointer`}
              title={seg.name}
            />
          );
        })}
      </div>

      {/* Background circle of dish elements resembling the mockup's bowl ingredients */}
      <div className="absolute inset-0 rounded-full opacity-20 pointer-events-none overflow-hidden scale-95">
        <div className="absolute top-10 left-12 w-20 h-20 bg-amber-300 rounded-full blur-xl" />
        <div className="absolute bottom-12 right-10 w-24 h-24 bg-emerald-300 rounded-full blur-xl" />
        <div className="absolute bottom-10 left-20 w-16 h-16 bg-yellow-400 rounded-full blur-xl" />
      </div>

      {/* Sourdough Seeds Overlay */}
      <div className="absolute bottom-4 right-4 text-xs bg-white text-[#556B2F] font-bold px-2 py-1 rounded-full border border-[#FAF8F2] shadow-xs z-30">
        👆 Hover to taste
      </div>
    </div>
  );
}

export default function App() {
  // Simulator clock: 2026-06-12T06:29:18-07:00 is Friday morning 6:29 AM
  const [day, setDay] = useState<number>(5); // 5 = Friday
  const [hour, setHour] = useState<number>(6); // 6 AM
  const [min, setMin] = useState<number>(29); // 29 min

  // Dog submission state
  const [dogBadge, setDogBadge] = useState<{
    submitted: boolean;
    dogName: string;
    breed: string;
    badgeIssued: string;
  } | null>(null);

  const [dogForm, setDogForm] = useState({ name: '', breed: 'Cockapoo' });

  // Sourcing coordinates mapping indicators for the nearby Salford landmarks
  const landmarkLocations = [
    { name: 'Peel Park Organic Honey', dist: '0.4 miles away', description: 'Raw urban honey harvested from student and local hives.' },
    { name: 'Irwell Valley Wild Garlic', dist: '1.2 miles away', description: 'Fresh wild garlic hand-foraged for morning pesto bakes.' },
    { name: 'Pendleton Mill Flour', dist: '9.4 miles away', description: 'Traditional wheat milled using certified stoneground wind-wheels.' },
    { name: 'Cheshire Organic Dairy', dist: '14.2 miles away', description: 'Organic farm supply for all salted butter and fresh milk batches.' },
  ];

  // Restores simulation to Friday morning 6:29am
  const handleReset = () => {
    setDay(5);
    setHour(6);
    setMin(29);
  };

  const handleSetSimulation = (newDay: number, newHour: number, newMin: number) => {
    setDay(newDay);
    setHour(newHour);
    setMin(newMin);
  };

  // Dog badge generator
  const handleDogBadgeSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!dogForm.name) return;
    
    setDogBadge({
      submitted: true,
      dogName: dogForm.name,
      breed: dogForm.breed,
      badgeIssued: `SFT-PUP-${Math.floor(Math.random() * 900) + 100}`,
    });
  };

  return (
    <div className="min-h-screen bg-brick-50 text-stone-900 flex flex-col font-sans transition-all selection:bg-fire-250">
      
      {/* Decorative Natural Green Top Border */}
      <div className="h-1.5 bg-gradient-to-r from-fire-800 via-fire-600 to-fire-305 w-full" />

      {/* Primary Brand Navbar & Header */}
      <header className="border-b border-brick-200 bg-[#FDFCF8]/90 backdrop-blur-md sticky top-0 z-50 transition-all">
        <div className="max-w-7xl mx-auto px-6 sm:px-8 py-5 flex items-center justify-between gap-4">
          
          <a href="#" className="flex items-center gap-4 group">
            <div className="w-10 h-10 rounded-full bg-[#556B2F] flex items-center justify-center text-white shadow-xs group-hover:scale-105 transition-all">
              <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17.657 18.657A8 8 0 016.343 7.343S7 9 9 10c0-2 .5-5 2.986-7C14 5 16.09 5.777 17.656 7.343A7.99 7.99 0 0120 13a7.99 7.99 0 01-2.343 5.657z" />
              </svg>
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h1 className="font-serif italic text-xl tracking-tight text-stone-950 group-hover:text-fire-700 transition-colors">
                  The Old Fire Station
                </h1>
                <span className="text-[9px] font-mono tracking-widest bg-brick-100 text-stone-600 px-1.5 py-0.5 rounded font-semibold">
                  SALFORD
                </span>
              </div>
              <p className="text-[10px] uppercase tracking-wider text-[#6B6B63] font-medium">Artisan Bakery & Craft Brewery</p>
            </div>
          </a>

          {/* Nav Scrolls styled precisely like the FOODEAT navigation top right */}
          <nav className="flex items-center gap-8 text-xs font-semibold uppercase tracking-widest text-[#6B6B63]">
            <a href="#bakery-section" className="hover:text-[#556B2F] transition-colors relative group py-1">
              Bakery
              <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-[#556B2F] transition-all group-hover:w-full" />
            </a>
            <a href="#brewery-scroll" className="hover:text-[#556B2F] transition-colors relative group py-1">
              Brewery
              <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-[#556B2F] transition-all group-hover:w-full" />
            </a>
            <a href="#booking-section" className="hover:text-[#556B2F] transition-colors relative group py-1">
              Hours
              <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-[#556B2F] transition-all group-hover:w-full" />
            </a>
            <a href="#evening-menu" className="hover:text-[#556B2F] transition-colors relative group py-1">
              Ethos
              <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-[#556B2F] transition-all group-hover:w-full" />
            </a>
          </nav>
        </div>
      </header>

      {/* Main Container Layout */}
      <main className="flex-1 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-12 w-full">
        
        {/* HERO SECTION - RECREATED INDENTICALLY TO THE "FOODEAT" FIRST IMAGE LAYOUT */}
        <section className="relative overflow-hidden bg-radial-glow border border-brick-200 p-8 sm:p-12 md:p-16 rounded-[40px] shadow-sm flex flex-col lg:flex-row items-center gap-12">
          
          {/* Left Content Column */}
          <div className="flex-1 space-y-6">
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-bold bg-[#F4F6F2] text-[#556B2F] border border-brick-200">
                🐾 Dog-Friendly Venue
              </span>
              <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-bold bg-[#F4F6F2] text-[#556B2F] border border-brick-200">
                🌿 100% Sustainably Milled
              </span>
            </div>

            <div className="space-y-4">
              <h2 className="text-[#556B2F] font-serif italic text-xl sm:text-2xl font-semibold">Artisan Bakery & Craft Brewery</h2>
              <h1 className="text-4xl sm:text-5xl md:text-6xl font-serif font-light leading-snug tracking-tighter text-stone-950">
                Delicious Food Is <br />
                Waiting For <span className="text-[#556B2F] underline decoration-1 underline-offset-8">You</span>
              </h1>
            </div>

            <p className="text-[#4A4A45] text-sm sm:text-base md:text-lg leading-relaxed max-w-xl font-sans">
              Operating from a converted historic Salford fire station, we bridge the gap between tradition and innovation. From our 36-hour slow sourdough ferments to our small-batch Lark Hill Brewery craft beers, every bite is ethically sourced.
            </p>

            {/* Pill buttons exactly matching FOODEAT layout */}
            <div className="flex flex-wrap gap-4 pt-3">
              <a
                href="#bakery-section"
                className="bg-[#556B2F] hover:bg-opacity-95 text-white text-xs font-semibold uppercase tracking-widest px-8 py-4 rounded-full transition-all text-center inline-block shadow-md hover:scale-103"
              >
                Food Menu
              </a>
              <a
                href="#booking-section"
                className="border border-[#556B2F] text-[#556B2F] hover:bg-white/50 text-xs font-semibold uppercase tracking-widest px-8 py-4 rounded-full transition-all text-center inline-block"
              >
                Book a Table
              </a>
            </div>
          </div>

          {/* Right Column: Stunning Interactive Sourdough & Beer Taste Wheel representing the delicious circular food plate in Image 1 */}
          <div className="w-full lg:w-1/2 flex items-center justify-center relative">
            <InteractiveTastingWheel />
          </div>
        </section>

        {/* SERVICES HORIZONTAL BAR - MATCHES THE BOTTOM "OUR SERVICES" PANEL IN IMAGE 1 */}
        <section className="bg-white/80 backdrop-blur-md border border-[#E8E4D9] rounded-2xl py-6 px-8 flex flex-wrap justify-around items-center gap-6 text-[#2D2D2A] shadow-xs">
          <div className="text-center">
            <p className="text-xs uppercase tracking-widest font-bold text-[#556B2F]">Our Services</p>
          </div>
          
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-full border border-[#E8E4D9] flex items-center justify-center text-[#556B2F] bg-brick-100/50">
              📱
            </div>
            <span className="text-xs font-medium tracking-wide">Online Booking</span>
          </div>

          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-full border border-[#E8E4D9] flex items-center justify-center text-[#556B2F] bg-brick-100/50">
              🛎️
            </div>
            <span className="text-xs font-medium tracking-wide">Specialty Catering</span>
          </div>

          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-full border border-[#E8E4D9] flex items-center justify-center text-[#556B2F] bg-brick-100/50">
              🎓
            </div>
            <span className="text-xs font-medium tracking-wide">Student Membership</span>
          </div>

          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-full border border-[#E8E4D9] flex items-center justify-center text-[#556B2F] bg-brick-100/50">
              🚚
            </div>
            <span className="text-xs font-medium tracking-wide">Campus Delivery</span>
          </div>
         </section>

        {/* COMPONENT 1: LIVE STATUS TRACKER & VISITOR SIMULATOR */}
        <StatusTracker
          simulatedDay={day}
          simulatedHour={hour}
          simulatedMin={min}
          onReset={handleReset}
          onSetSimulation={handleSetSimulation}
        />

        {/* COMPONENT 2: THE DAILY BAKE & SUSTAINABILITY BOX FOOTPRINT ENGINE */}
        <div className="border-t border-brick-200/80 pt-8">
          <BakerySection simulatedHour={hour} simulatedDay={day} />
        </div>

        {/* COMPONENT 3: LARK HILL MICROBREWERY SHOWCASE */}
        <div className="border-t border-brick-200/80 pt-8" id="brewery-scroll">
          <BrewerySection />
        </div>

        {/* COMPONENT 4: ONLINE RESERVATION & CLASS ENROLLMENT SYSTEMS */}
        <div className="border-t border-brick-200/80 pt-8">
          <BookingSection />
        </div>

        {/* COMPONENT 5: EVENING UPCOMING MENU VOTE POLL & FORUM FEEDBACK */}
        <div className="border-t border-brick-200/80 pt-8">
          <EveningPoll />
        </div>

        {/* ETHOS & LOCAL SOURCING INTERACTIVE MAP ILLUSTRATION */}
        <div id="ethos-section" className="border-t border-brick-200/80 pt-8 grid grid-cols-1 lg:grid-cols-3 gap-8">
          
          {/* Ethical detail map tracker cards (2/3 width) */}
          <div className="lg:col-span-2 bg-white border border-brick-200 rounded-2xl p-6 sm:p-8 space-y-6">
            <div>
              <span className="text-[10px] bg-sage-100 text-sage-800 font-extrabold tracking-wider border border-sage-200 px-2 rounded-full uppercase">
                Ethical Sourcing Radar
              </span>
              <h3 className="font-serif text-2xl font-bold text-stone-900 mt-2">Salford’s Raw Ingredient Grid</h3>
              <p className="text-stone-500 text-xs mt-1">
                Rather than importing mass grains, we operate as a micro-local cooperative. Here are the origins of the raw, sustainable ingredients placed inside your plate this morning.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {landmarkLocations.map((loc, idx) => (
                <div key={idx} className="bg-stone-50 hover:bg-stone-100/50 p-4 rounded-xl border border-brick-100 transition-all flex gap-3">
                  <div className="w-8 h-8 rounded-lg bg-sage-100 text-sage-700 flex items-center justify-center font-mono text-[11px] font-bold shadow-xs">
                    0{idx + 1}
                  </div>
                  <div className="space-y-0.5">
                    <div className="flex items-center gap-1.5">
                      <h4 className="font-serif font-bold text-xs text-stone-900">{loc.name}</h4>
                      <span className="text-[9px] font-mono text-emerald-600 bg-emerald-50 px-1.5 rounded">{loc.dist}</span>
                    </div>
                    <p className="text-[11px] text-stone-500 font-medium leading-relaxed">{loc.description}</p>
                  </div>
                </div>
              ))}
            </div>

            {/* Circular Upcycling Highlight */}
            <div className="bg-sage-50 border border-sage-200/60 rounded-xl p-4 flex flex-col sm:flex-row items-center gap-4">
              <div className="w-12 h-12 bg-sage-200 text-sage-800 rounded-xl flex items-center justify-center font-black text-xl flex-shrink-0 shadow-xs">
                🔄
              </div>
              <div className="space-y-1 text-center sm:text-left">
                <h4 className="text-xs font-extrabold text-sage-950 uppercase tracking-wide">Closing the Loop on Food Waste</h4>
                <p className="text-[11px] text-stone-700 leading-relaxed font-sans">
                  The Old Fire Station runs a strict zero-organic waste protocol. Specialty coffee grinds are packaged into tubs and sent to the university’s horticulture allotment to fertilize wild greens which we buy back for lunch dishes!
                </p>
              </div>
            </div>
          </div>

          {/* Interactive Dog wall badge generator (1/3 width) */}
          <div className="bg-white border border-brick-200 rounded-2xl p-6 shadow-sm flex flex-col justify-between min-h-[400px]">
            <div>
              <div className="flex items-center gap-2 mb-3">
                <div className="p-1 px-2 text-sm uppercase font-mono font-bold text-amber-850 bg-amber-100 rounded-lg">
                  🐾 Dog Corner
                </div>
                <h3 className="font-serif font-bold text-lg text-stone-900">Pup Firehouse Badge</h3>
              </div>

              <p className="text-xs text-stone-600 leading-relaxed mb-4">
                The Old Fire Station is passionately dog-friendly. Bring your pup by for fresh water and treats. Register your loyal dog to get an "Honorary Assistant Firehouse Baker" badge!
              </p>

              {/* Dog badge builder */}
              {!dogBadge ? (
                <form onSubmit={handleDogBadgeSubmit} className="space-y-3.5 bg-brick-50 p-4 border border-brick-200/60 rounded-xl">
                  <div>
                    <label className="block text-[10px] font-bold text-stone-500 uppercase mb-1">Your Dog's Name:</label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Buster / Maggie"
                      value={dogForm.name}
                      onChange={(e) => setDogForm({ ...dogForm, name: e.target.value })}
                      id="badge-dog-name"
                      className="w-full text-xs bg-white border border-brick-200 focus:border-amber-500 rounded-md p-2 outline-none"
                    />
                  </div>

                  <div>
                    <label className="block text-[10px] font-bold text-stone-500 uppercase mb-1">Dog Breed:</label>
                    <select
                      value={dogForm.breed}
                      onChange={(e) => setDogForm({ ...dogForm, breed: e.target.value })}
                      id="badge-dog-breed"
                      className="w-full text-xs bg-white border border-brick-200 rounded-md p-2 outline-none"
                    >
                      <option value="Cockapoo">Cockapoo</option>
                      <option value="Labrador">Labrador Retriever</option>
                      <option value="French Bulldog">French Bulldog</option>
                      <option value="Border Collie">Border Collie</option>
                      <option value="Dachshund">Dachshund (Sausage dog)</option>
                      <option value="Pug / Terrier">Pug / Terrier / Mix</option>
                    </select>
                  </div>

                  <button
                    type="submit"
                    id="submit-dog-badge"
                    className="w-full text-[10px] font-black uppercase text-amber-950 bg-amber-300 hover:bg-amber-400 py-2 rounded-lg transition-all"
                  >
                    Generate Pup Baker Badge 🦴
                  </button>
                </form>
              ) : (
                <div className="bg-amber-50 border-2 border-dashed border-amber-300 p-5 rounded-xl text-center space-y-3 animate-fadeIn relative overflow-hidden">
                  <div className="absolute top-2 right-2 text-xl select-none">🐾</div>
                  <Award className="w-8 h-8 text-amber-600 mx-auto" />
                  <div className="space-y-1">
                    <h4 className="font-serif font-black text-amber-950 text-sm">{dogBadge.dogName}</h4>
                    <p className="text-[10px] text-amber-800 font-bold uppercase tracking-wider font-sans">
                      Honorary Firehouse Head Baker
                    </p>
                    <span className="inline-block text-[9px] text-amber-600 font-mono font-bold bg-amber-100/70 border border-amber-200 px-2 py-0.5 rounded mt-1">
                      ID: {dogBadge.badgeIssued}
                    </span>
                  </div>
                  <p className="text-[10px] text-stone-600 italic">
                    "Recognized for superior sourdough crumb-snatching and friendly tail-wagging behaviors."
                  </p>
                  <button
                    onClick={() => setDogBadge(null)}
                    id="reset-dog-badge"
                    className="text-[9px] text-stone-500 font-bold underline"
                  >
                    Register another pup
                  </button>
                </div>
              )}
            </div>

            <div className="text-[10px] text-stone-400 mt-4 leading-relaxed bg-stone-50 p-2 rounded-lg text-center border">
              🐾 Winston’s tip: Sourdough crusts (well cooled!) are completely pup-safe and incredibly popular.
            </div>
          </div>

        </div>

      </main>

      {/* FOOTER SECTION */}
      <footer className="bg-stone-900 text-brick-100 border-t border-stone-850 mt-16 transition-all">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            
            {/* Stamp Detail */}
            <div className="space-y-3">
              <h3 className="font-serif font-black text-xl text-white">The Old Fire Station</h3>
              <p className="text-xs text-stone-400 leading-relaxed max-w-sm">
                A community-centric sourdough bakery, speciality espresso bar, and on-site craft brewery. Operating inside a converted Salford engine bay, supporting the next generation of hospitality craftsmanship.
              </p>
              <div className="flex items-center gap-2 pt-1">
                <span className="text-xs text-stone-500 font-mono">Part of</span>
                <span className="text-xs font-bold text-stone-300 font-mono tracking-wider uppercase bg-stone-800 px-2 py-0.5 rounded">
                  University of Salford
                </span>
              </div>
            </div>

            {/* Timings */}
            <div className="space-y-3 text-xs">
              <h4 className="text-white font-extrabold uppercase tracking-widest text-[11px]">Station Opening Hours:</h4>
              <div className="space-y-1.5 font-mono text-stone-400">
                <div className="flex justify-between border-b border-stone-800 pb-1">
                  <span>Tue - Wed</span>
                  <span className="text-white">8:00 AM - 4:00 PM</span>
                </div>
                <div className="flex justify-between border-b border-stone-800 pb-1">
                  <span>Thursday</span>
                  <span className="text-white">8:00 AM - 8:00 PM</span>
                </div>
                <div className="flex justify-between border-b border-stone-800 pb-1">
                  <span>Friday</span>
                  <span className="text-emerald-400 font-bold">8:00 AM - 9:00 PM *</span>
                </div>
                <div className="flex justify-between border-b border-stone-800 pb-1">
                  <span>Saturday</span>
                  <span className="text-white">9:00 AM - 4:00 PM</span>
                </div>
                <div className="flex justify-between text-stone-600">
                  <span>Sun - Mon</span>
                  <span>Closed</span>
                </div>
              </div>
              <p className="text-[10px] text-stone-500 italic mt-1 leading-relaxed">
                * Note: Taproom pours Lark Hill brewery flights on active Thursdays and Friday evenings!
              </p>
            </div>

            {/* Contacts & Location */}
            <div className="space-y-3 text-xs">
              <h4 className="text-white font-extrabold uppercase tracking-widest text-[11px]">Where to find us:</h4>
              <p className="text-stone-400 flex items-start gap-2">
                <MapPin className="w-4 h-4 text-fire-500 flex-shrink-0 mt-0.5" />
                <span>
                  The Old Fire Station<br />
                  Albert Bentley Building, Crescent<br />
                  Salford, Greater Manchester<br />
                  M5 4NL, United Kingdom
                </span>
              </p>
              <p className="text-stone-500 font-mono text-[10px]">
                Support: hello@firestationsalford.co.uk<br />
                Telephone: +44 161 295 0000
              </p>
            </div>

          </div>

          <div className="border-t border-stone-800 pt-8 mt-8 flex flex-col sm:flex-row items-center justify-between text-[11px] text-stone-500 gap-4">
            <p>© 2026 The Old Fire Station Salford. Built in partnership with University of Salford students.</p>
            <div className="flex items-center gap-1.5 font-mono">
              <span>🍃 Carbon Offset:</span>
              <span className="text-emerald-400 bg-emerald-900/30 px-2 py-0.5 rounded font-bold border border-emerald-800/40">
                100% Circular Bakery
              </span>
            </div>
          </div>
        </div>
      </footer>

    </div>
  );
}
