/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { LARK_HILL_BEERS } from '../data';
import { GlassWater, BadgePercent, MapPin, Sparkles, Filter, Leaf, Info, MessageSquareCode } from 'lucide-react';
import { Beer } from '../types';

export function BrewerySection() {
  const [beerMatchInput, setBeerMatchInput] = useState<{
    profile: string;
    strength: string;
  }>({
    profile: '',
    strength: ''
  });

  const [matchedBeer, setMatchedBeer] = useState<Beer | null>(null);
  const [showSoftDrinks, setShowSoftDrinks] = useState(false);

  // States for the newly introduced "BEER DAY" Reservation Widget matching Image 2
  const [beerBookDate, setBeerBookDate] = useState('07 Mar');
  const [beerBookGuests, setBeerBookGuests] = useState('1');
  const [beerBooked, setBeerBooked] = useState(false);

  // Matchmaker logic
  const findMatch = () => {
    let bestBeer = LARK_HILL_BEERS[0];
    let maxScore = -1;

    for (const beer of LARK_HILL_BEERS) {
      let score = 0;
      
      // Profile matching
      if (beerMatchInput.profile === 'chocolaty-coffee' && beer.style.toLowerCase().includes('stout')) score += 5;
      if (beerMatchInput.profile === 'citrus-hops' && beer.style.toLowerCase().includes('pale')) score += 5;
      if (beerMatchInput.profile === 'tropical-fruity' && beer.style.toLowerCase().includes('ipa')) score += 5;
      if (beerMatchInput.profile === 'toffee-biscuit' && beer.style.toLowerCase().includes('bitter')) score += 5;
      if (beerMatchInput.profile === 'tart-gose' && beer.style.toLowerCase().includes('sour')) score += 5;

      // Strength matching
      if (beerMatchInput.strength === 'session' && beer.abv <= 4.5) score += 3;
      if (beerMatchInput.strength === 'bold' && beer.abv > 4.5) score += 3;

      if (score > maxScore) {
        maxScore = score;
        bestBeer = beer;
      }
    }

    setMatchedBeer(bestBeer);
  };

  const softDrinks = [
    { name: 'Irwell Valley Sparkling Elderflower Cordial', price: '£2.80', description: 'Handmade under 5 miles away with wild-harvested elderflower blossoms.' },
    { name: 'Kombucha Salford Ginger & Lime', price: '£3.50', description: 'Live fermented batch drink using black tea from local roasters.' },
    { name: 'Fresh House Cloudy Lemonade', price: '£2.50', description: 'Squeezed daily, sweetened with Peel Park urban garden wild wildflower honey.' }
  ];

  const wineList = [
    { name: 'Organic Tempranillo (Castilla, ES)', price: '£5.50 / £22.00', notes: 'Ethically low-intervention red with rich plum and cherry layers.' },
    { name: 'Salford Heritage White (Devon, UK)', price: '£6.00 / £24.00', notes: 'Vibrant English white, notes of elderflower and crisp green apples.' },
    { name: 'Natural Pet-Nat Sparkling (Sussex, UK)', price: '£32.00 (Bottle)', notes: 'Wild yeast bubbly, unfiltered and bursting with fresh grapefruit tang.' }
  ];

  return (
    <section id="brewery-section" className="space-y-8">
      {/* Brewer & Upcycling Intro styled identically to the BEER DAY dark hero in Image 2 */}
      <div className="bg-beer-banner text-brick-100 rounded-3xl p-8 sm:p-12 shadow-xl border border-[#D8D2C4]/20 relative overflow-hidden flex flex-col justify-between min-h-[480px]">
        {/* Absolute top grid details */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 text-xs font-mono text-stone-300 border-b border-white/10 pb-4 w-full">
          <span>📧 info@larkhillbrewery.com</span>
          <span>🕒 Mon - Sat: 12:00 - 22:00</span>
          <span className="text-amber-400 bg-amber-950/55 px-2 py-0.5 rounded border border-amber-600/30">🍻 Taproom Flight Special Active</span>
        </div>

        <div className="my-8 max-w-xl space-y-4">
          <span className="text-[10px] sm:text-xs uppercase tracking-widest font-black text-amber-400 font-mono block">On-Site Brewery: Lark Hill Brewery</span>
          <h1 className="text-4xl sm:text-6xl md:text-7xl font-serif font-black tracking-tight text-white leading-none">
            BEER <br />
            DAY
          </h1>
          <h2 className="text-[#CDD9C4] font-serif italic text-lg sm:text-2xl mt-1">
            Enjoy Beer Day • 15% Sourdough Crumb Infused
          </h2>
          <p className="text-stone-300 text-xs sm:text-sm leading-relaxed">
            By upcycling yesterday's country sourdough crumbs into the grain bill, our craft suds have a uniquely velvet profile and a 15% lower grain footprint.
          </p>
        </div>

        {/* BOOKING BAR COMPONENT MATCHING THE BOOKING STRIP IN IMAGE 2 */}
        <div className="bg-black/90 backdrop-blur-md rounded-2xl p-6 sm:p-8 border border-white/10 flex flex-col md:flex-row items-center justify-between gap-6 w-full mt-4">
          <div className="flex items-center gap-3">
            <h3 className="font-serif font-black text-3xl text-white tracking-widest">BOOK!</h3>
          </div>

          <div className="flex flex-wrap items-center gap-6 justify-center">
            {/* Set Date Input */}
            <div className="space-y-1">
              <span className="block text-[10px] uppercase font-mono text-stone-400 tracking-wider">Set Date :</span>
              <select 
                value={beerBookDate}
                onChange={(e) => setBeerBookDate(e.target.value)}
                className="bg-stone-900 border border-white/20 text-white rounded p-1.5 px-3 text-xs outline-none focus:border-amber-400 font-serif"
              >
                <option value="07 Mar">07 Mar 📅</option>
                <option value="16 Jun">16 Jun (Tue)</option>
                <option value="18 Jun">18 Jun (Thu)</option>
                <option value="19 Jun">19 Jun (Fri)</option>
              </select>
            </div>

            {/* Guests Input */}
            <div className="space-y-1">
              <span className="block text-[10px] uppercase font-mono text-stone-400 tracking-wider">Guests :</span>
              <select 
                value={beerBookGuests}
                type="number"
                onChange={(e) => setBeerBookGuests(e.target.value)}
                className="bg-stone-900 border border-white/20 text-white rounded p-1.5 px-3 text-xs outline-none focus:border-amber-400"
              >
                <option value="1">1 👥</option>
                <option value="2">2 👥</option>
                <option value="3">3 👥</option>
                <option value="4+">4+ 👥</option>
              </select>
            </div>

            {/* Solid golden Reserve Button */}
            <div className="flex items-center gap-3 pt-4 sm:pt-0">
              <button
                onClick={() => {
                  setBeerBooked(true);
                  setTimeout(() => setBeerBooked(false), 9000);
                }}
                className="bg-[#EAB308] hover:bg-yellow-500 text-stone-950 text-xs font-bold uppercase tracking-widest px-8 py-3.5 rounded transition-all cursor-pointer transform active:scale-95 shadow-sm"
              >
                Reserve
              </button>
              
              {/* Green lime badge next to the button */}
              <div className="w-10 h-10 rounded-full bg-[#22C55E]/20 text-[#22C55E] flex flex-col items-center justify-center text-[8px] font-black tracking-widest border border-[#22C55E]/40 animate-pulse">
                <span>New</span>
                <span>'54</span>
              </div>
            </div>
          </div>
        </div>

        {/* Success Reservation Splash Overlay */}
        {beerBooked && (
          <div className="absolute inset-x-8 bottom-32 bg-[#465826] border-2 border-[#CDD9C4] p-4 rounded-xl text-center text-white z-30 animate-fadeIn shadow-2xl">
            <p className="text-xs font-bold font-mono">
              🎉 Spot reserved for {beerBookGuests} {parseInt(beerBookGuests) === 1 ? 'guest' : 'guests'} on {beerBookDate} at Lark Hill Taproom! We have logged this visit under #LH-{Math.floor(Math.random() * 90000) + 10000}.
            </p>
          </div>
        )}
      </div>

      {/* Main brewery showcase */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* On Taplist (2/3 width) */}
        <div className="lg:col-span-2 space-y-6">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="font-serif text-2xl font-bold text-stone-900 tracking-tight">On the Tap & Shelves</h3>
              <p className="text-xs text-stone-500">Poured cold on-site, or available in bottles and growlers to take away.</p>
            </div>
            
            <div className="flex bg-brick-100 p-0.5 rounded-lg border border-brick-200">
              <button
                onClick={() => setShowSoftDrinks(false)}
                id="show-beers-btn"
                className={`text-xs px-3 py-1.5 rounded-md font-bold transition-all ${
                  !showSoftDrinks ? 'bg-white text-stone-900 shadow-xs' : 'text-stone-600 hover:text-stone-900'
                }`}
              >
                🍺 Craft Beer
              </button>
              <button
                onClick={() => setShowSoftDrinks(true)}
                id="show-softs-btn"
                className={`text-xs px-3 py-1.5 rounded-md font-bold transition-all ${
                  showSoftDrinks ? 'bg-white text-stone-900 shadow-xs' : 'text-stone-600 hover:text-stone-900'
                }`}
              >
                🍷 Wine & Softs
              </button>
            </div>
          </div>

          {!showSoftDrinks ? (
            <div className="space-y-4">
              {LARK_HILL_BEERS.map((beer) => (
                <div
                  key={beer.id}
                  id={`beer-item-${beer.id}`}
                  className="bg-white border border-brick-200/80 p-5 rounded-2xl shadow-xs hover:border-brick-300 transition-all flex flex-col md:flex-row md:items-center justify-between gap-4"
                >
                  <div className="space-y-2 max-w-xl">
                    <div className="flex flex-wrap items-center gap-2">
                      <h4 className="font-serif text-lg font-bold text-stone-900">{beer.name}</h4>
                      <span className="text-[10px] uppercase font-mono font-bold tracking-wide text-amber-700 bg-amber-50 px-2 py-0.5 rounded">
                        {beer.style}
                      </span>
                      {beer.isTap && (
                        <span className="inline-flex items-center gap-1 text-[10px] font-bold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded animate-pulse">
                          <span>●</span> DRAFT ON TAP
                        </span>
                      )}
                    </div>
                    <p className="text-xs text-stone-600 leading-relaxed font-sans">{beer.description}</p>
                    <div className="flex flex-wrap items-center gap-1.5">
                      {beer.tastingNotes.map((note, idx) => (
                        <span key={idx} className="text-[10px] font-mono bg-stone-100 text-stone-600 px-2 py-0.5 rounded">
                          # {note}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="flex md:flex-col items-center md:items-end justify-between md:justify-center gap-2 border-t md:border-t-0 border-brick-100 pt-3 md:pt-0">
                    <div className="text-left md:text-right">
                      <span className="block text-[10px] uppercase font-mono text-stone-400">ABV / IBU</span>
                      <span className="text-sm font-mono font-bold text-stone-900">
                        {beer.abv}% / {beer.ibu} IBU
                      </span>
                    </div>
                    <div className="text-left md:text-right">
                      <span className="block text-[10px] uppercase font-mono text-stone-400">CO₂ Trim</span>
                      <span className="text-xs font-mono font-bold text-emerald-600">
                        {beer.co2SavingPercent}% lower footprint
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Soft drinks box */}
              <div className="bg-white border border-brick-200/80 p-6 rounded-2xl shadow-xs space-y-4">
                <h4 className="font-serif font-bold text-lg text-stone-950 flex items-center gap-2">
                  <span>🍃</span> Low-Mile Soft Drinks
                </h4>
                <p className="text-xs text-stone-500 leading-relaxed">
                  We avoid commercial aluminum supply routes where possible. Our curated drinks utilize seasonal flora and park honey.
                </p>
                <div className="space-y-3.5 pt-2">
                  {softDrinks.map((drink, idx) => (
                    <div key={idx} className="border-b border-brick-100 pb-3 last:border-0 last:pb-0">
                      <div className="flex justify-between items-start mb-0.5">
                        <h5 className="text-xs font-bold text-stone-900">{drink.name}</h5>
                        <span className="text-xs font-mono font-bold text-stone-700">{drink.price}</span>
                      </div>
                      <p className="text-[11px] text-stone-600 italic">{drink.description}</p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Natural organic wine box */}
              <div className="bg-white border border-brick-200/80 p-6 rounded-2xl shadow-xs space-y-4">
                <h4 className="font-serif font-bold text-lg text-stone-950 flex items-center gap-2">
                  <span>🍇</span> Curated Natural Wine
                </h4>
                <p className="text-xs text-stone-500 leading-relaxed">
                  Low-intervention, biodynamic wines sourced from small, independent organic vineyards across the UK and Spain.
                </p>
                <div className="space-y-3.5 pt-2">
                  {wineList.map((wine, idx) => (
                    <div key={idx} className="border-b border-brick-100 pb-3 last:border-0 last:pb-0">
                      <div className="flex justify-between items-start mb-0.5">
                        <h5 className="text-xs font-bold text-stone-900">{wine.name}</h5>
                        <span className="text-xs font-mono font-bold text-stone-700">{wine.price}</span>
                      </div>
                      <p className="text-[11px] text-stone-600 italic">{wine.notes}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Brewer Matchmaker (1/3 width) */}
        <div className="space-y-6">
          <div className="bg-brick-100 border border-brick-200/90 rounded-2xl p-6 shadow-sm flex flex-col justify-between min-h-[440px]">
            <div>
              <div className="flex items-center gap-2 mb-3">
                <div className="p-1.5 bg-brick-200 text-brick-800 rounded-lg">
                  <MessageSquareCode className="w-4 h-4 text-fire-600" />
                </div>
                <h3 className="font-serif font-bold text-lg text-stone-900">Brewer's Recommender</h3>
              </div>

              <p className="text-xs text-stone-600 leading-relaxed mb-5">
                Can't decide what to sip at our historic firehouse taproom? Answer two quick preferences, and let the Head Brewer's matchmaker suggest your perfect local pint.
              </p>

              {/* Matching state form */}
              <div className="space-y-4">
                <div>
                  <label className="block text-[11px] uppercase tracking-wider font-extrabold text-stone-500 mb-1.5">
                    What flavors captivate your throat?
                  </label>
                  <select
                    value={beerMatchInput.profile}
                    onChange={(e) => setBeerMatchInput({ ...beerMatchInput, profile: e.target.value })}
                    id="flavor-profile-select"
                    className="w-full text-xs bg-white border border-brick-300 rounded-lg p-2.5 outline-none focus:border-fire-500 transition-colors"
                  >
                    <option value="">-- Choose flavor taste --</option>
                    <option value="citrus-hops">Crisp Citrus & Fresh Pine</option>
                    <option value="toffee-biscuit">Balanced Old Bitter Malts</option>
                    <option value="chocolaty-coffee">Rich Espresso & Creamy Cocoa</option>
                    <option value="tropical-fruity">Explosive Mango & Passionfruit</option>
                    <option value="tart-gose">Wild Tart Berries & Light Salt</option>
                  </select>
                </div>

                <div>
                  <label className="block text-[11px] uppercase tracking-wider font-extrabold text-stone-500 mb-1.5">
                    Sipping profile strength limit:
                  </label>
                  <div className="grid grid-cols-2 gap-2">
                    <button
                      onClick={() => setBeerMatchInput({ ...beerMatchInput, strength: 'session' })}
                      id="match-strength-session"
                      className={`text-xs py-2 rounded-lg font-bold border transition-all ${
                        beerMatchInput.strength === 'session'
                          ? 'bg-brick-800 border-brick-800 text-white'
                          : 'bg-white border-brick-300 hover:bg-brick-50 text-stone-700'
                      }`}
                    >
                      Sessionable (≤ 4.5%)
                    </button>
                    <button
                      onClick={() => setBeerMatchInput({ ...beerMatchInput, strength: 'bold' })}
                      id="match-strength-bold"
                      className={`text-xs py-2 rounded-lg font-bold border transition-all ${
                        beerMatchInput.strength === 'bold'
                          ? 'bg-brick-800 border-brick-800 text-white'
                          : 'bg-white border-brick-300 hover:bg-brick-50 text-stone-700'
                      }`}
                    >
                      Bold & Punchy (&gt; 4.5%)
                    </button>
                  </div>
                </div>

                <button
                  onClick={findMatch}
                  disabled={!beerMatchInput.profile || !beerMatchInput.strength}
                  id="submit-match-btn"
                  className="w-full text-xs font-bold text-white bg-fire-600 disabled:bg-stone-300 disabled:cursor-not-allowed hover:bg-fire-700 py-3 rounded-lg transition-colors mt-2"
                >
                  Brew Matchmaker Suggestion
                </button>
              </div>
            </div>

            {/* Matched Beer Result Block */}
            {matchedBeer && (
              <div className="mt-6 border-t border-brick-200/80 pt-4 animate-fadeIn">
                <span className="block text-[9px] uppercase tracking-wider text-fire-600 font-extrabold mb-1">
                  🎯 RECOMMENDED FOR YOU:
                </span>
                <div className="bg-white border border-brick-200/50 p-4 rounded-xl space-y-1.5">
                  <div className="flex items-center justify-between">
                    <h5 className="font-serif font-bold text-sm text-stone-950">{matchedBeer.name}</h5>
                    <span className="font-mono text-xs text-stone-600 font-bold">{matchedBeer.abv}% ABV</span>
                  </div>
                  <p className="text-[11px] text-stone-600 italic leading-relaxed">
                    "{matchedBeer.description}"
                  </p>
                  <p className="text-[10px] text-stone-500 font-mono">
                    👋 Pairs perfectly with our <strong>Salford Heritage Sourdough</strong> loaf or Cheddar Toastie!
                  </p>
                </div>
              </div>
            )}
          </div>

          {/* BEST BREWERY IN YOUR CITY AREA (MOCK RECOGNITION PANEL - IMAGE 2 RECIPE) */}
          <div className="bg-white/95 border border-[#E8E4D9] rounded-2xl p-6 shadow-xs space-y-5">
            {/* Upper Badge */}
            <div className="flex items-center gap-1.5 text-[10px] font-mono text-[#556B2F] font-bold uppercase tracking-widest">
              <span>🏆 NOMINATED LOCAL LEGEND</span>
            </div>

            <div className="space-y-2">
              <h4 className="text-[10px] uppercase tracking-widest font-mono text-stone-500 font-bold">Lark Hill brewery</h4>
              <h3 className="font-serif text-2xl font-black text-stone-100 bg-[#131512] p-3 rounded-lg leading-tight hover:text-white transition-colors">
                Best Brewery In <br />
                Salford Area
              </h3>
              <p className="text-xs text-[#6B6B63] leading-relaxed">
                Tucked inside our converted engine bays lies Salford's culinary highlight. Built on sustainable, upcycled sourdough brewing recipes.
              </p>
            </div>

            {/* Inner beer items with solid golden bullet markers matching Image 2 */}
            <div className="space-y-3 pt-2">
              {[
                { name: 'Craft Brown Ales', abv: '5% ABV Dark Lagers' },
                { name: 'Brown Ales & Vanilla', abv: '4% ABV Blonde Ale' },
                { name: 'India Pale Ale', abv: '6% ABV Engine IPA' },
                { name: 'Sour Ale with Fruits', abv: '3.8% ABV Gose' }
              ].map((beerMeta, idx) => (
                <div key={idx} className="flex items-center justify-between">
                  <div className="flex items-center gap-2.5">
                    {/* Rounded Golden Bullet precisely matching Image 2 */}
                    <div className="w-2.5 h-2.5 rounded-full bg-[#EAB308] border border-amber-600 flex-shrink-0" />
                    <span className="text-xs font-semibold text-stone-800">{beerMeta.name}</span>
                  </div>
                  <span className="text-[10px] font-mono bg-stone-100 text-[#556B2F] px-1.5 py-0.5 rounded font-black max-w-max">
                    {beerMeta.abv}
                  </span>
                </div>
              ))}
            </div>

            <button className="w-full bg-[#556B2F] hover:bg-opacity-95 text-white text-xs font-bold uppercase tracking-widest py-3.5 rounded transition-all mt-4 hover:scale-[1.01]">
              Explore Full Taste Map
            </button>
          </div>
        </div>

      </div>
    </section>
  );
}
