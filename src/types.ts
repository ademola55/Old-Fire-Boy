/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface MenuItem {
  id: string;
  name: string;
  category: 'sourdough' | 'pastries' | 'breakfast' | 'lunch' | 'sweet';
  price: number;
  description: string;
  image?: string;
  timeBaked?: string; // e.g. "07:30 AM"
  localSourceDistance: number; // in miles
  co2SavingGrams: number; // co2 saved compared to industrial
  isVegan: boolean;
  isGlutenFree: boolean;
  ingredients: string[];
}

export interface Beer {
  id: string;
  name: string;
  style: string;
  abv: number;
  ibu: number;
  description: string;
  tastingNotes: string[];
  color: 'light-gold' | 'amber' | 'deep-copper' | 'dark-stout' | 'hazy';
  isTap: boolean;
  co2SavingPercent: number; // e.g. brewed on-site reduces transport footprint by %
}

export interface Workshop {
  id: string;
  title: string;
  date: string;
  time: string;
  instructor: string;
  price: number;
  availableSpots: number;
  totalSpots: number;
  description: string;
  level: 'Beginner' | 'Intermediate' | 'All Levels';
}

export interface UserBooking {
  id: string;
  name: string;
  email: string;
  phone: string;
  date: string;
  time: string;
  partySize: number;
  hasDog: boolean;
  dogName?: string;
  notes?: string;
  type: 'table' | 'workshop';
  targetId?: string; // Workshop ID or "general-table"
}

export interface SustainabilityMilestone {
  icon: string;
  title: string;
  value: string;
  description: string;
}
