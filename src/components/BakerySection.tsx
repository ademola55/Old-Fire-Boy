/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { MenuItem } from '../types';
import { BAKERY_MENU } from '../data';
import { Sparkles, Leaf, ShoppingBag, Trash2, ShieldCheck, Heart, Footprints } from 'lucide-react';

interface BakerySectionProps {
  simulatedHour: number;
  simulatedDay: number;
}

export function BakerySection({ simulatedHour, simulatedDay }: BakerySectionProps) {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [isVeganFilter, setIsVeganFilter] = useState(false);
  const [isGfFilter, setIsGfFilter] = useState(false);
  
  // Cart for the Picnic Box Carbon Calculator
  const [picnicBox, setPicnicBox] = useState<{ item: MenuItem; quantity: number }[]>([]);

  // Filter items
  const filteredItems = BAKERY_MENU.filter((item) => {
    if (selectedCategory !== 'all' && item.category !== selectedCategory) return false;
    if (isVeganFilter && !item.isVegan) return false;
    if (isGfFilter && !item.isGlutenFree) return false;
    return true;
  });

  // Calculate oven states based on simulatedHour
  const getOvenState = (item: MenuItem) => {
    if (!item.timeBaked) return null;
    
    // Parse time baked e.g. "07:30 AM" or "08:15 AM"
    const [time, ampm] = item.timeBaked.split(' ');
    const [hourStr, minStr] = time.split(':');
    let bakeHour = parseInt(hourStr);
    if (ampm === 'PM' && bakeHour !== 12) bakeHour += 12;
    if (ampm === 'AM' && bakeHour === 12) bakeHour = 0;
    
    // If it's Sunday or Monday, bakery is closed
    if (simulatedDay === 0 || simulatedDay === 1) {
      return { text: 'Oven Resting', color: 'text-stone-400 bg-stone-100 border-stone-200' };
    }

    if (simulatedHour === bakeHour) {
      return { text: 'Hot out of the oven! 💥', color: 'text-red-700 bg-red-50 border-red-200 animate-pulse font-bold' };
    } else if (simulatedHour === bakeHour + 1) {
      return { text: 'Warm & Fragrant 🥖', color: 'text-amber-700 bg-amber-50 border-amber-200' };
    } else if (simulatedHour < bakeHour) {
      return { text: 'Baking at ' + item.timeBaked, color: 'text-stone-500 bg-stone-50 border-stone-200 border-dashed' };
    } else {
      return { text: 'Baked fresh today', color: 'text-sage-700 bg-sage-50 border-sage-200' };
    }
  };

  // Cart operations
  const addToPicnicBox = (item: MenuItem) => {
    setPicnicBox((prev) => {
      const existing = prev.find((i) => i.item.id === item.id);
      if (existing) {
        return prev.map((i) => (i.item.id === item.id ? { ...i, quantity: i.quantity + 1 } : i));
      }
      return [...prev, { item, quantity: 1 }];
    });
  };

  const removeFromPicnicBox = (itemId: string) => {
    setPicnicBox((prev) => prev.filter((i) => i.item.id !== itemId));
  };

  const clearPicnicBox = () => setPicnicBox([]);

  // Calculate sustainability gains
  const totalItemsCount = picnicBox.reduce((sum, i) => sum + i.quantity, 0);
  const totalCost = picnicBox.reduce((sum, i) => sum + i.item.price * i.quantity, 0);
  const avgSourcingDistance = picnicBox.length > 0 
    ? picnicBox.reduce((sum, i) => sum + i.item.localSourceDistance * i.quantity, 0) / totalItemsCount
    : 0;
  const totalCo2Saved = picnicBox.reduce((sum, i) => sum + i.item.co2SavingGrams * i.quantity, 0);

  // Translate co2 savings to equivalent metaphors
  const getCo2Metaphor = (grams: number) => {
    if (grams <= 0) return '';
    const smartphoneCharges = Math.round(grams / 8.3); // roughly 8.3g per charge
    const milesDriven = (grams / 404).toFixed(1); // roughly 404g per average car mile
    return `Equivalent to preventing ${milesDriven} miles of car driving emissions, or powering ${smartphoneCharges} smartphone charges!`;
  };

  return (
    <section id="bakery-section" className="grid grid-cols-1 lg:grid-cols-3 gap-8">
      {/* Menu block (2/3 width) */}
      <div className="lg:col-span-2 space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h2 className="font-serif text-3xl font-bold tracking-tight text-stone-900 flex items-center gap-2">
              The Daily Bake
              <Sparkles className="w-5 h-5 text-amber-500" />
            </h2>
            <p className="text-stone-600 text-sm mt-1">Our slow-ferment sourdoughs, sweet bakes, and breakfast staples are sculpted by hand right here under Salford’s ancient beams.</p>
          </div>
        </div>

        {/* TOP LIST (INSPIRED BY FOODEAT IMAGE 1) */}
        <div className="space-y-4 pt-2 pb-6 border-b border-brick-200">
          <div className="text-center">
            <h3 className="font-serif text-3xl font-bold tracking-tight text-stone-950">Top List</h3>
            <p className="text-xs uppercase tracking-widest font-mono font-bold text-[#556B2F] mt-1">Our mainstay menu</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 pt-10">
            {[
              {
                id: 'm1',
                rating: '9.2',
                displayTitle: 'Noodles One',
                realName: 'Salford Heritage Sourdough',
                desc: 'Slow fermented stoneground wheat, thick crispy crust.',
                price: '£4.80',
                color: 'from-amber-150 to-amber-200'
              },
              {
                id: 'm2',
                rating: '9.5',
                displayTitle: 'Noodles Two',
                realName: 'Charcoal Honey Sourdough',
                desc: 'Activated charcoal rye swirled with fresh park honey.',
                price: '£5.20',
                color: 'from-[#FAF8F2] to-yellow-100'
              },
              {
                id: 'm9',
                rating: '8.9',
                displayTitle: 'Noodles Three',
                realName: 'Cheddar & Kimchi Toastie',
                desc: 'Lancashire cheese griddled between crusty baked grain.',
                price: '£8.50',
                color: 'from-orange-100 to-amber-100'
              }
            ].map((card, idx) => {
              const matchedItem = BAKERY_MENU.find(x => x.id === card.id);
              return (
                <div key={idx} className="bg-white border border-[#E8E4D9] rounded-2xl p-5 pt-12 relative shadow-xs flex flex-col justify-between group hover:shadow-md hover:border-amber-400 transition-all text-center">
                  
                  {/* Floating Circular Dish Graphic imitating Image 1 with real food image */}
                  <div className="absolute -top-10 left-1/2 transform -translate-x-1/2 w-20 h-20 rounded-full bg-[#FAF8F5] shadow-md border-2 border-[#E8E4D9] flex items-center justify-center p-0.5 z-10 overflow-hidden">
                    <img 
                      src={matchedItem?.image} 
                      alt={card.realName}
                      referrerPolicy="no-referrer"
                      className="w-full h-full rounded-full object-cover group-hover:scale-110 transition-transform duration-300"
                    />
                    <div className="absolute inset-0 rounded-full border border-dashed border-stone-400/35 pointer-events-none animate-[spin_40s_linear_infinite]" />
                  </div>
 
                  {/* Rating Badge */}
                  <div className="flex items-center justify-center gap-1 mt-2 mb-3">
                    <span className="text-[10px] font-bold text-amber-700 bg-amber-100/70 border border-amber-200 px-2 py-0.5 rounded-full inline-flex items-center gap-0.5">
                      ⭐ {card.rating}
                    </span>
                  </div>
 
                  <div className="space-y-1">
                    <h4 className="font-serif italic text-xs uppercase tracking-widest text-[#556B2F] font-bold">
                      {card.displayTitle}
                    </h4>
                    <h5 className="font-bold text-sm tracking-tight text-stone-900">
                      {card.realName}
                    </h5>
                    <p className="text-[11px] text-stone-500 leading-relaxed min-h-[2.5rem]">
                      {card.desc}
                    </p>
                  </div>
 
                  <div className="flex items-center justify-between border-t border-brick-100 pt-3 mt-4">
                    <span className="text-xs font-mono font-bold text-stone-900">{card.price}</span>
                    
                    {/* Circle plus add button exactly imitating Image 1 bottom right */}
                    <button
                      onClick={() => matchedItem && addToPicnicBox(matchedItem)}
                      className="w-7 h-7 rounded-full bg-[#556B2F] hover:bg-opacity-95 text-white flex items-center justify-center text-xs font-black shadow-xs transform active:scale-90 transition-all cursor-pointer"
                      title="Add to pre-order bakes basket"
                    >
                      +
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Dynamic Category Tabs & Dietary Filter Toggles */}
        <div className="flex flex-col gap-3 bg-white p-4 rounded-xl border border-brick-200/80 shadow-xs">
          <div className="flex flex-wrap gap-1.5 border-b border-brick-100 pb-3">
            {['all', 'sourdough', 'pastries', 'breakfast', 'lunch', 'sweet'].map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                id={`cat-tab-${cat}`}
                className={`text-xs px-3 py-1.5 rounded-lg font-bold capitalize transition-all ${
                  selectedCategory === cat
                    ? 'bg-brick-800 text-brick-100'
                    : 'text-stone-600 hover:bg-brick-100'
                }`}
              >
                {cat === 'all' ? 'All Bakes' : cat}
              </button>
            ))}
          </div>

          <div className="flex flex-wrap items-center gap-4 text-xs font-semibold text-stone-600 pt-1">
            <span>Filter Dietary:</span>
            <button
              onClick={() => setIsVeganFilter(!isVeganFilter)}
              id="vegan-filter-btn"
              className={`inline-flex items-center gap-1 px-3 py-1 rounded-full border transition-all ${
                isVeganFilter
                  ? 'bg-sage-600 text-white border-sage-600'
                  : 'bg-white hover:bg-stone-50 border-stone-200'
              }`}
            >
              🌱 Vegan
            </button>
            <button
              onClick={() => setIsGfFilter(!isGfFilter)}
              id="gf-filter-btn"
              className={`inline-flex items-center gap-1 px-3 py-1 rounded-full border transition-all ${
                isGfFilter
                  ? 'bg-amber-600 text-white border-amber-600'
                  : 'bg-white hover:bg-stone-50 border-stone-200'
              }`}
            >
              🌾 Gluten-Free
            </button>
          </div>
        </div>

        {/* Menu Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {filteredItems.map((item) => {
            const ovenState = getOvenState(item);
            return (
              <div
                key={item.id}
                id={`menu-item-${item.id}`}
                className="bg-white border border-[#E8E4D9]/80 rounded-2xl overflow-hidden hover:shadow-md hover:border-[#556B2F]/40 transition-all group flex flex-col sm:flex-row"
              >
                {/* Image panel */}
                {item.image && (
                  <div className="w-full sm:w-1/3 h-36 sm:h-auto relative overflow-hidden flex-shrink-0 bg-[#FAF8F5]">
                    <img
                      src={item.image}
                      alt={item.name}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover group-hover:scale-105 transition-all duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/10 to-transparent pointer-events-none" />
                  </div>
                )}

                <div className="p-4 flex flex-col justify-between flex-1">
                  <div>
                    <div className="flex items-start justify-between gap-2 mb-2">
                      <h4 className="font-serif font-bold text-base text-stone-900 tracking-tight group-hover:text-[#556B2F] transition-colors leading-tight">
                        {item.name}
                      </h4>
                      <span className="font-mono text-xs font-bold text-[#556B2F] bg-[#F4F6F2] border border-[#CDD9C4] px-1.5 py-0.5 rounded-full whitespace-nowrap">
                        £{item.price.toFixed(2)}
                      </span>
                    </div>

                    <p className="text-[11px] text-[#6B6B63] leading-relaxed min-h-[32px] mb-3">
                      {item.description}
                    </p>

                    <div className="flex flex-wrap gap-1 mb-2">
                      {item.isVegan && (
                        <span className="text-[9px] font-bold tracking-wide bg-sage-50 text-sage-850 border border-sage-200 px-1.5 py-0.2 rounded">
                          🌱 VEGAN
                        </span>
                      )}
                      {item.isGlutenFree && (
                        <span className="text-[9px] font-bold tracking-wide bg-amber-50/70 text-amber-800 border border-amber-200 px-1.5 py-0.2 rounded">
                          🌾 GF
                        </span>
                      )}
                      <span className="text-[9px] font-mono text-[#6B6B63] bg-[#F4F6F2] border border-[#E8E4D9]/40 px-1.5 py-0.2 rounded">
                        Sourced {item.localSourceDistance}m away
                      </span>
                    </div>
                  </div>

                  <div className="border-t border-[#E8E4D9]/40 pt-3.5 mt-auto flex items-center justify-between">
                    <div className="text-xs">
                      {ovenState && (
                        <span className={`inline-block text-[9px] uppercase tracking-wider px-1.5 py-0.5 rounded border ${ovenState.color}`}>
                          {ovenState.text}
                        </span>
                      )}
                    </div>

                    <button
                      onClick={() => addToPicnicBox(item)}
                      id={`add-picnic-${item.id}`}
                      className="text-[10px] font-bold text-white bg-[#556B2F] hover:bg-opacity-95 transform active:scale-95 px-3 py-1.5 rounded-full transition-all inline-flex items-center gap-1 cursor-pointer"
                    >
                      <ShoppingBag className="w-3.5 h-3.5" />
                      Bake Box +
                    </button>
                  </div>
                </div>
              </div>
            );
          })}

          {filteredItems.length === 0 && (
            <div className="col-span-2 bg-brick-100/50 rounded-2xl py-12 text-center border-dashed border-2 border-brick-200">
              <Leaf className="w-8 h-8 text-stone-400 mx-auto mb-2" />
              <p className="text-stone-500 font-serif font-semibold">No baked goods align with these active filters.</p>
              <button
                onClick={() => { setSelectedCategory('all'); setIsVeganFilter(false); setIsGfFilter(false); }}
                className="text-xs text-fire-600 font-bold underline mt-1"
                id="clear-filters-btn"
              >
                Clear Filters
              </button>
            </div>
          )}
        </div>

        {/* SPOTLIGHT BRAND-MAPPED CARD REPLICATING THE FRENCH FRIES PANEL FROM FOODEAT IMAGE 1 */}
        <div className="bg-white/95 border border-[#E8E4D9] rounded-3xl p-6 sm:p-8 shadow-xs flex flex-col md:flex-row items-center gap-8 mt-6">
          {/* Plate representation of Golden French Fries in CSS/SVG */}
          <div className="relative w-48 h-32 sm:w-56 sm:h-36 bg-[#FDFCF8] rounded-2xl border border-stone-200/65 shadow-xs overflow-hidden flex-shrink-0 flex items-center justify-center group">
            {/* Plates overlay with shadow */}
            <div className="absolute w-40 h-28 bg-[#FAF8F5] rounded-full border border-stone-150 shadow-inner flex items-center justify-center transform hover:scale-105 transition-transform duration-300">
              {/* Crispy Fry Sticks stacked dynamically */}
              <div className="absolute w-28 h-4 bg-amber-400 rounded-sm shadow-xs transform rotate-12 -translate-y-2 translate-x-1" />
              <div className="absolute w-26 h-4 bg-amber-400 rounded-sm shadow-xs transform -rotate-12 translate-y-3 -translate-x-2" />
              <div className="absolute w-30 h-4 bg-yellow-400 rounded-sm shadow-xs transform rotate-45 -translate-x-4" />
              <div className="absolute w-24 h-4 bg-amber-300 rounded-sm shadow-xs transform -rotate-45 translate-x-5" />
              <div className="absolute w-28 h-4 bg-yellow-500 rounded-sm shadow-xs transform rotate-6 translate-y-1 translate-x-3" />
              <div className="absolute w-26 h-4 bg-amber-500 rounded-sm shadow-xs transform -rotate-6 -translate-y-4 -translate-x-1" />
              <div className="absolute w-12 h-12 rounded-full bg-red-600 border border-white/50 text-[10px] text-white flex items-center justify-center font-bold absolute bottom-2 left-2 shadow-xs">
                Ketchup
              </div>
            </div>
            
            <div className="absolute top-2 right-2 text-xs font-bold text-amber-700 bg-amber-50 border border-amber-250 px-2 py-0.5 rounded">
              🍟 Hot & Crispy
            </div>
          </div>

          {/* Description copy from the image */}
          <div className="space-y-3 flex-1 text-center md:text-left">
            <h3 className="font-serif text-2xl sm:text-3xl font-bold tracking-tight text-stone-900 leading-tight">
              Best Potatoes For <br />
              French Fries
            </h3>
            <p className="text-[#6B6B63] text-xs sm:text-sm leading-relaxed font-sans">
              Russet potatoes are ideal. Since they’re dense, they don’t contain as much water inside, which allows them to get extra crispy. We source ours directly from Cheshire fields to serve alongside our artisan lunch toasties.
            </p>
            <div className="flex gap-2 justify-center md:justify-start">
              <span className="text-[10px] font-mono bg-[#F4F6F2] text-[#556B2F] px-2 py-0.5 rounded font-black"># LOCAL SOURCED</span>
              <span className="text-[10px] font-mono bg-[#F4F6F2] text-[#556B2F] px-2 py-0.5 rounded font-black"># DOUBLE-COOKED</span>
            </div>
          </div>
        </div>
      </div>

      {/* Sustainable Box Calculator Column (1/3 width) */}
      <div className="space-y-6">
        <div className="bg-sage-900 text-sage-100 rounded-2xl p-6 shadow-sm border border-sage-950 flex flex-col justify-between min-h-[440px]">
          <div>
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2">
                <div className="p-1.5 bg-sage-800 text-sage-300 rounded-lg">
                  <Leaf className="w-4 h-4 text-emerald-400" />
                </div>
                <h3 className="font-serif font-bold text-xl text-white">Ethical Bakery Box</h3>
              </div>
              {picnicBox.length > 0 && (
                <button
                  onClick={clearPicnicBox}
                  id="clear-picnic-btn"
                  className="text-xs text-sage-400 hover:text-white transition-colors"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              )}
            </div>

            <p className="text-xs text-sage-300 leading-relaxed mb-4">
              Build your custom artisan parcel. Unlike industrially plastic-packaged breads shipped from mega-warehouses, our sourdough is baked right on-site with local crops to trim carbon.
            </p>

            {picnicBox.length === 0 ? (
              <div className="py-12 text-center border border-dashed border-sage-700/60 rounded-xl my-4 bg-sage-950/35">
                <ShoppingBag className="w-8 h-8 text-sage-500 mx-auto mb-2" />
                <p className="text-xs text-sage-400">Add bakes on the left to see your carbon and local sourcing score index!</p>
              </div>
            ) : (
              <div className="space-y-3 my-4 max-h-[220px] overflow-y-auto pr-1">
                {picnicBox.map(({ item, quantity }) => (
                  <div key={item.id} className="flex items-center justify-between text-xs bg-sage-950/45 p-2 rounded-lg border border-sage-800">
                    <div>
                      <h5 className="font-semibold text-white">{item.name}</h5>
                      <span className="text-[10px] text-sage-400 font-mono">
                        £{item.price.toFixed(2)} × {quantity}
                      </span>
                    </div>
                    <div className="flex items-center gap-3">
                      <span className="text-[10px] font-mono text-emerald-400">-{item.co2SavingGrams * quantity}g CO₂</span>
                      <button
                        onClick={() => removeFromPicnicBox(item.id)}
                        id={`remove-picnic-${item.id}`}
                        className="text-sage-400 hover:text-fire-400"
                      >
                        ×
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          <div className="border-t border-sage-800 pt-4 mt-4 space-y-4">
            <div className="grid grid-cols-2 gap-4 text-center">
              <div className="bg-sage-950/40 p-2.5 rounded-lg border border-sage-800/80">
                <span className="block text-[9px] uppercase tracking-wider text-sage-400 font-mono">Avg Sourcing Radius</span>
                <span className="text-lg font-serif font-extrabold text-white">
                  {picnicBox.length > 0 ? `${avgSourcingDistance.toFixed(1)} miles` : '0.0 miles'}
                </span>
              </div>
              <div className="bg-sage-950/40 p-2.5 rounded-lg border border-sage-800/80">
                <span className="block text-[9px] uppercase tracking-wider text-sage-400 font-mono">Total Carbon Avoided</span>
                <span className="text-lg font-serif font-extrabold text-emerald-300">
                  {totalCo2Saved.toFixed(0)}g CO₂
                </span>
              </div>
            </div>

            {totalCo2Saved > 0 && (
              <p className="text-[10px] text-emerald-300 bg-sage-950/60 p-2.5 rounded-lg border border-emerald-900/40 leading-relaxed font-mono">
                💡 {getCo2Metaphor(totalCo2Saved)}
              </p>
            )}

            <div className="flex items-center justify-between text-sm font-semibold border-b border-sage-800 pb-2">
              <span className="text-sage-300">Total Box Value</span>
              <span className="text-xl font-mono text-white">£{totalCost.toFixed(2)}</span>
            </div>

            {picnicBox.length > 0 && (
              <div className="text-center">
                <button
                  onClick={() => alert(`Pre-order simulation success! We've held your ${totalItemsCount} artisan goods for click-and-collect. Please pay at the counter within 2 hours. Your high-impact carbon offset code is #SFT-${Math.floor(Math.random() * 90000) + 10000}.`)}
                  id="checkout-box-btn"
                  className="w-full text-xs font-extrabold text-sage-950 bg-emerald-400 hover:bg-emerald-300 transition-all py-2 rounded-lg"
                >
                  Confirm Pre-Order for Pickup
                </button>
                <span className="text-[9px] text-sage-400 mt-1 block">Pay on-site at the Old Fire Station counter.</span>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
