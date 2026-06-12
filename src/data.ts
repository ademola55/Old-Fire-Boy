/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { MenuItem, Beer, Workshop } from './types';

export const BAKERY_MENU: MenuItem[] = [
  {
    id: 'm1',
    name: 'Salford Heritage Sourdough',
    category: 'sourdough',
    price: 4.80,
    description: 'Our signature 36-hour slow fermented sourdough loaf, baked daily with stone-ground organic heritage flour.',
    image: 'https://images.unsplash.com/photo-1549931319-a545dcf3bc73?auto=format&fit=crop&w=600&q=80',
    timeBaked: '07:30 AM',
    localSourceDistance: 12, // flour from local mill
    co2SavingGrams: 280,
    isVegan: true,
    isGlutenFree: false,
    ingredients: ['Organic Heritage Wheat Flour', 'Natural Wild Yeast Starter', 'Maldon Sea Salt', 'Salford Water']
  },
  {
    id: 'm2',
    name: 'Charcoal Rye & Honey Loaf',
    category: 'sourdough',
    price: 5.20,
    description: 'A striking dark loaf incorporating active charcoal and a touch of wild honey sourced from hives in Peel Park.',
    image: 'https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&w=600&q=80',
    timeBaked: '08:15 AM',
    localSourceDistance: 1, // honey from park 1 mile away
    co2SavingGrams: 350,
    isVegan: false,
    isGlutenFree: false,
    ingredients: ['Peel Park Wild Honey', 'Organic Dark Rye Flour', 'Activated Charcoal', 'Maldon Salt']
  },
  {
    id: 'm3',
    name: 'Rosemary & Salford Salt Focaccia',
    category: 'sourdough',
    price: 4.50,
    description: 'Fluffy, olive-oil drenched sourdough focaccia topped with fresh rosemary and smoked sea salt from our herb garden.',
    image: 'https://images.unsplash.com/photo-1573140247632-f8fd74997d5c?auto=format&fit=crop&w=600&q=80',
    timeBaked: '09:00 AM',
    localSourceDistance: 0.1, // herbs grown on-site!
    co2SavingGrams: 420,
    isVegan: true,
    isGlutenFree: false,
    ingredients: ['Wheat Flour', 'Extra Virgin Olive Oil', 'On-Site Garden Rosemary', 'Smoked Sea Salt']
  },
  {
    id: 'm4',
    name: 'Cinnamon & Cardamom Bun',
    category: 'pastries',
    price: 3.80,
    description: 'Our legendary sticky morning bake. Swirled with organic Sri Lankan cinnamon, green cardamom, and a salt glaze.',
    image: 'https://images.unsplash.com/photo-1551024601-bec78aea704b?auto=format&fit=crop&w=600&q=80',
    timeBaked: '07:00 AM',
    localSourceDistance: 8, // butter & milk from Cheshire dairy
    co2SavingGrams: 150,
    isVegan: false,
    isGlutenFree: false,
    ingredients: ['Cultured Cheshire Butter', 'Wheat Flour', 'Cinnamon', 'Cardamom', 'Raw Cane Sugar']
  },
  {
    id: 'm5',
    name: 'Raspberry Sourdough Almond Croissant',
    category: 'pastries',
    price: 4.20,
    description: 'Twice-baked sourdough croissant filled with house raspberry jam, rich almond frangipane, and toasted almond flakes.',
    image: 'https://images.unsplash.com/photo-1555507036-9e28741331d7?auto=format&fit=crop&w=600&q=80',
    timeBaked: '08:00 AM',
    localSourceDistance: 6, // raspberries from local farm
    co2SavingGrams: 180,
    isVegan: false,
    isGlutenFree: false,
    ingredients: ['Laminated Sourdough Pastry', 'Almond Frangipane', 'Local Raspberry Jam', 'Flaked Almonds']
  },
  {
    id: 'm6',
    name: 'Lemon & Thyme Polenta Cake',
    category: 'sweet',
    price: 3.50,
    description: 'An incredibly moist, gluten-free almond and polenta cake saturated in a lemon and garden-thyme syrup.',
    image: 'https://images.unsplash.com/photo-1519869325930-281384150729?auto=format&fit=crop&w=600&q=80',
    timeBaked: '09:30 AM',
    localSourceDistance: 14, // organic eggs
    co2SavingGrams: 210,
    isVegan: false,
    isGlutenFree: true,
    ingredients: ['Polenta', 'Ground Almonds', 'Organic Lemon Zest', 'On-Site Garden Thyme', 'Free-Range Eggs']
  },
  {
    id: 'm7',
    name: 'The Firehouse Shakshuka',
    category: 'breakfast',
    price: 9.50,
    description: 'Spiced tomato and bell pepper ragout, soft poached organic eggs, topped with fresh coriander and extra thick sourdough toast.',
    image: 'https://images.unsplash.com/photo-1590412200988-a436bb7050a8?auto=format&fit=crop&w=600&q=80',
    localSourceDistance: 15,
    co2SavingGrams: 510,
    isVegan: false, // customizable
    isGlutenFree: false,
    ingredients: ['Plum Tomatoes', 'Cumin & Paprika', 'Free-Range Eggs', 'House Sourdough Toast', 'Feta Cheese']
  },
  {
    id: 'm8',
    name: 'Sourdough Toast with Salford Butter',
    category: 'breakfast',
    price: 4.00,
    description: 'Two thick slices of freshly toasted Salford Heritage Sourdough served with a generous slab of salted organic butter & hand-made seasonal preserves.',
    image: 'https://images.unsplash.com/photo-1525351484163-7529414344d8?auto=format&fit=crop&w=600&q=80',
    localSourceDistance: 8,
    co2SavingGrams: 320,
    isVegan: false,
    isGlutenFree: false,
    ingredients: ['Thick Heritage Sourdough', 'Cheshire Salted Butter', 'Seasonal Fruit Jam']
  },
  {
    id: 'm9',
    name: 'The Station Cheddar & Kimchi Toastie',
    category: 'lunch',
    price: 8.50,
    description: 'A stellar lunch classic. Sharp mature Lancashire cheese and tangy house-fermented cabbage kimchi griddled between crusty sourdough.',
    image: 'https://images.unsplash.com/photo-1528735602780-2552fd46c7af?auto=format&fit=crop&w=600&q=80',
    localSourceDistance: 9,
    co2SavingGrams: 640,
    isVegan: false,
    isGlutenFree: false,
    ingredients: ['Lancashire Cheddar', 'Artisan Kimchi', 'Country Sourdough Bread', 'Salted Butter']
  },
  {
    id: 'm10',
    name: 'Roast Squash & Wild Garlic Pesto Bowl',
    category: 'lunch',
    price: 10.20,
    description: 'Warm roasted butternut squash, quinoa, pickled red onion, tossed in wild garlic pesto harvested from the nearby Irwell Valley.',
    image: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=600&q=80',
    localSourceDistance: 3, // Irwell Valley is right next door
    co2SavingGrams: 750,
    isVegan: true,
    isGlutenFree: true,
    ingredients: ['Butternut Squash', 'Organic Quinoa', 'Irwell Valley Wild Garlic Pesto', 'Pickled Red Onions', 'Toasted Pumpkin Seeds']
  }
];

export const LARK_HILL_BEERS: Beer[] = [
  {
    id: 'b1',
    name: 'Firefighter Pale',
    style: 'Session Pale Ale',
    abv: 4.2,
    ibu: 32,
    description: 'Our flagship copper-tinted session pale brewed in our on-site microbrewery. Packed with Cascade and Centennial hops for an airy citrus refresh.',
    tastingNotes: ['Grapefruit', 'Pine Needle', 'Crisp Caramel'],
    color: 'light-gold',
    isTap: true,
    co2SavingPercent: 92
  },
  {
    id: 'b2',
    name: 'Lark Hill Bitter',
    style: 'Heritage Best Bitter',
    abv: 4.5,
    ibu: 38,
    description: 'A love letter to Salford’s industrial skyline. Exceptionally balanced malt profile with subtle notes of copper biscuit and earthy British hops.',
    tastingNotes: ['Malty Toffee', 'Earthy Tea', 'Baked Biscuit'],
    color: 'deep-copper',
    isTap: true,
    co2SavingPercent: 92
  },
  {
    id: 'b3',
    name: 'Siren stout',
    style: 'Oatmeal Milk Stout',
    abv: 5.2,
    ibu: 25,
    description: 'Velvety, rich, and dark as midnight. Brewed using chocolate malts and organic oats, mixed with leftover sourdough crumbs from the bakery.',
    tastingNotes: ['Dark Chocolate', 'Espresso Roasted', 'Silky Cream'],
    color: 'dark-stout',
    isTap: true,
    co2SavingPercent: 95
  },
  {
    id: 'b4',
    name: 'Engine No. 9 IPA',
    style: 'Double Dry Hopped IPA',
    abv: 6.0,
    ibu: 45,
    description: 'A punchy, tropical powerhouse loaded with Citra and Mosaic dry hopping. High juice factor, thick body, and a clean bitter release.',
    tastingNotes: ['Mango Slices', 'Passionfruit', 'Sweet Citrus Peel'],
    color: 'hazy',
    isTap: true,
    co2SavingPercent: 92
  },
  {
    id: 'b5',
    name: 'Irwell Valley Sour',
    style: 'Wild Blackberry Gose',
    abv: 3.8,
    ibu: 10,
    description: 'A crisp, tart gose using local blackberries and a touch of salt. Wild fermented under the careful watch of our brewing students.',
    tastingNotes: ['Tart Jammy', 'Light Salinity', 'Lactic Sourness'],
    color: 'amber',
    isTap: false,
    co2SavingPercent: 88
  }
];

export const WORKSHOPS: Workshop[] = [
  {
    id: 'w1',
    title: 'Sourdough Sourdough Masterclass',
    date: 'Wednesday, June 17, 2026',
    time: '6:00 PM - 9:00 PM',
    instructor: 'Master Baker Sarah Jenkins',
    price: 45,
    availableSpots: 6,
    totalSpots: 12,
    description: 'Unravel the secrets of natural wild yeast fermenation. In this highly interactive class, you’ll learn feeding schedules, stretching techniques, and bake your own Heritage loaf to take home alongside your own starter jar.',
    level: 'Beginner'
  },
  {
    id: 'w2',
    title: 'On-Site Microbrewing & Grain Analysis',
    date: 'Thursday, June 25, 2026',
    time: '5:30 PM - 8:30 PM',
    instructor: 'Lark Hill Head Brewer Dave Mercer',
    price: 50,
    availableSpots: 4,
    totalSpots: 8,
    description: 'Step into our converted engine bay microbrewery. Learn mashing, hop calculation, yeast pitching, and participate in a guided malting trial. Includes tasting flight and sensory science breakdown.',
    level: 'Intermediate'
  }
];

export const SUSTAINABILITY_PLEDGES = [
  {
    id: 's1',
    title: 'Circular Zero Sourdough Waste',
    description: 'Yesterday’s unsold sourdough is sliced, toasted, and added to the mash of our Siren Stout to replace 15% of the brewing grains. Anything remaining goes to local urban gardens for composting.',
    impact: 'Prevents 12kg of food waste weekly'
  },
  {
    id: 's2',
    title: 'Collegiate Local Roasting Connection',
    description: 'Our specialty coffee beans are sourced exclusively from a local roaster. We transport beans back and forth in reusable food-grade rubber tubs, eliminating all single-use paper-foil bags.',
    impact: 'Reduces roasting packaging trash to zero'
  },
  {
    id: 's3',
    title: 'Community-Driven Sourcing Grid',
    description: '90% of our products travel less than 15 miles from dirt to plate. Flour, cheese, milk, eggs, berries, and herbs are kept local to foster regional prosperity and minimize supply line emissions.',
    impact: 'Average plate food-miles count: 7.2 miles'
  }
];
