/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { Clock, Calendar, ShieldCheck, Footprints, Flame } from 'lucide-react';

interface StatusTrackerProps {
  simulatedDay: number; // 0 = Sun, 1 = Mon, 2 = Tue, 3 = Wed, 4 = Thu, 5 = Fri, 6 = Sat
  simulatedHour: number; // 0-23
  simulatedMin: number;  // 0-59
  onReset: () => void;
  onSetSimulation: (day: number, hour: number, min: number) => void;
}

export function StatusTracker({
  simulatedDay,
  simulatedHour,
  simulatedMin,
  onReset,
  onSetSimulation,
}: StatusTrackerProps) {
  
  const DAYS_OF_WEEK = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];

  // Calculate open status
  const getStatus = (day: number, hour: number, minute: number) => {
    const totalMinutes = hour * 60 + minute;
    
    let isOpen = false;
    let openTimeStr = '';
    let closeTimeStr = '';
    let openMin = 0;
    let closeMin = 0;

    if (day === 2 || day === 3) { // Tue-Wed
      openTimeStr = '8:00 AM';
      closeTimeStr = '4:00 PM';
      openMin = 8 * 60;
      closeMin = 16 * 60;
      isOpen = totalMinutes >= openMin && totalMinutes < closeMin;
    } else if (day === 4) { // Thu
      openTimeStr = '8:00 AM';
      closeTimeStr = '8:00 PM';
      openMin = 8 * 60;
      closeMin = 20 * 60;
      isOpen = totalMinutes >= openMin && totalMinutes < closeMin;
    } else if (day === 5) { // Fri
      openTimeStr = '8:00 AM';
      closeTimeStr = '9:00 PM';
      openMin = 8 * 60;
      closeMin = 21 * 60;
      isOpen = totalMinutes >= openMin && totalMinutes < closeMin;
    } else if (day === 6) { // Sat
      openTimeStr = '9:00 AM';
      closeTimeStr = '4:00 PM';
      openMin = 9 * 60;
      closeMin = 16 * 60;
      isOpen = totalMinutes >= openMin && totalMinutes < closeMin;
    } // Sun-Mon closed

    return {
      isOpen,
      openTimeStr,
      closeTimeStr,
      openMin,
      closeMin,
      totalMinutes,
    };
  };

  const status = getStatus(simulatedDay, simulatedHour, simulatedMin);

  // Time formatting helper
  const formatTime = (h: number, m: number) => {
    const ampm = h >= 12 ? 'PM' : 'AM';
    const hr = h % 12 === 0 ? 12 : h % 12;
    const minStr = m < 10 ? `0${m}` : m;
    return `${hr}:${minStr} ${ampm}`;
  };

  // Human countdown helper
  const getStatusMessage = () => {
    if (status.isOpen) {
      const minsRemaining = status.closeMin - status.totalMinutes;
      const hoursLeft = Math.floor(minsRemaining / 60);
      const minsLeft = minsRemaining % 60;
      
      let countdownStr = '';
      if (hoursLeft > 0) {
        countdownStr = `${hoursLeft} hr${hoursLeft > 1 ? 's' : ''} ${minsLeft > 0 ? `${minsLeft} min${minsLeft > 1 ? 's' : ''}` : ''}`;
      } else {
        countdownStr = `${minsLeft} min${minsLeft > 1 ? 's' : ''}`;
      }
      return {
        text: `Open now • Kitchen & Taproom serving until ${status.closeTimeStr}`,
        sub: `Closes in ${countdownStr}`,
        badgeClass: 'bg-emerald-50 text-emerald-800 border-emerald-200/80',
        dotClass: 'bg-emerald-500 animate-pulse',
      };
    } else {
      // Find when it opens next
      // We look sequentially from simulatedDay onwards
      let searchedDay = simulatedDay;
      let dayOffset = 0;
      let nextStatus = null;

      for (let i = 0; i < 7; i++) {
        const checkDay = (searchedDay + i) % 7;
        const checkStatus = getStatus(checkDay, 0, 0); // start of day
        if (checkStatus.openTimeStr !== '') {
          // It has opening hours on this day
          if (i === 0 && status.totalMinutes < checkStatus.openMin) {
            // It opens later TODAY
            nextStatus = { dayName: 'today', time: checkStatus.openTimeStr, minsAway: checkStatus.openMin - status.totalMinutes };
            break;
          } else if (i > 0) {
            // It opens on a future day
            const daysName = i === 1 ? 'tomorrow' : DAYS_OF_WEEK[checkDay];
            nextStatus = { dayName: daysName, time: checkStatus.openTimeStr, minsAway: (i * 24 * 60) + (checkStatus.openMin - status.totalMinutes) };
            break;
          }
        }
      }

      if (nextStatus) {
        let minsAway = nextStatus.minsAway;
        let countdownStr = '';
        if (minsAway < 120) {
          countdownStr = ` in ${minsAway} mins`;
        } else {
          const days = Math.floor(minsAway / (24 * 60));
          const remainingMinutes = minsAway % (24 * 60);
          const hrs = Math.floor(remainingMinutes / 60);
          if (days > 0) {
            countdownStr = ` in ${days} day${days > 1 ? 's' : ''}`;
          } else {
            countdownStr = ` in ${hrs} hour${hrs > 1 ? 's' : ''}`;
          }
        }

        return {
          text: `Closed now • Opens ${nextStatus.dayName} at ${nextStatus.time}`,
          sub: `Opening${countdownStr}`,
          badgeClass: 'bg-stone-100 text-stone-600 border-stone-200',
          dotClass: 'bg-stone-400',
        };
      }

      return {
        text: 'Closed now',
        sub: 'Please check hours below',
        badgeClass: 'bg-stone-100 text-stone-600 border-stone-200',
        dotClass: 'bg-stone-400',
      };
    }
  };

  const message = getStatusMessage();

  // Quick preset selector
  const presets = [
    { label: 'Fri Morning Coffee (8:30am)', day: 5, hour: 8, min: 30 },
    { label: 'Thu Evening Beer (7:00pm)', day: 4, hour: 19, min: 0 },
    { label: 'Sat Bakery Rush (10:00am)', day: 6, hour: 10, min: 0 },
    { label: 'Sun Relaxed (Closed)', day: 0, hour: 12, min: 0 },
  ];

  return (
    <div id="status-tracker" className="bg-white border border-brick-200/80 rounded-2xl p-6 shadow-sm">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold border ${message.badgeClass}`}>
              <span className={`w-2 h-2 rounded-full ${message.dotClass}`} />
              {status.isOpen ? 'OPEN' : 'CLOSED'}
            </span>
            <span className="text-stone-400 text-xs font-mono">• Simulated Hub Time</span>
          </div>
          <h3 className="font-serif text-2xl font-semibold text-stone-900 tracking-tight">
            {DAYS_OF_WEEK[simulatedDay]}, {formatTime(simulatedHour, simulatedMin)}
          </h3>
          <p className="text-stone-600 font-medium text-sm mt-1">{message.text} ({message.sub})</p>
        </div>

        <div className="flex flex-col items-end gap-1.5">
          <button
            onClick={onReset}
            id="reset-time-btn"
            className="text-xs text-fire-600 font-semibold hover:text-fire-700 hover:underline transition-all bg-fire-50 px-3 py-1.5 rounded-lg border border-fire-100"
          >
            Reset to Current Real Time
          </button>
          <span className="text-[11px] text-stone-400 font-mono">Real time: Friday, 6:29 AM</span>
        </div>
      </div>

      {/* Adjust time slider simulation */}
      <div className="border-t border-brick-100 pt-5">
        <label className="text-xs font-bold text-stone-500 uppercase tracking-wider block mb-3 flex items-center gap-1.5">
          <Flame className="w-3.5 h-3.5 text-fire-500" />
          Visit Simulator — Drag to explore different times of week:
        </label>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <div className="flex justify-between text-xs font-semibold text-stone-600 mb-1">
              <span>Day: <strong className="text-stone-800">{DAYS_OF_WEEK[simulatedDay]}</strong></span>
              <span>Sun-Sat</span>
            </div>
            <input
              type="range"
              min="0"
              max="6"
              value={simulatedDay}
              onChange={(e) => onSetSimulation(parseInt(e.target.value), simulatedHour, simulatedMin)}
              id="day-slider"
              className="w-full h-1.5 bg-brick-200 rounded-lg appearance-none cursor-pointer accent-fire-600"
            />
          </div>

          <div>
            <div className="flex justify-between text-xs font-semibold text-stone-600 mb-1">
              <span>Hour: <strong className="text-stone-800">{formatTime(simulatedHour, 0).replace(':00', '')}</strong></span>
              <span>12 AM - 11 PM</span>
            </div>
            <input
              type="range"
              min="0"
              max="23"
              value={simulatedHour}
              onChange={(e) => onSetSimulation(simulatedDay, parseInt(e.target.value), simulatedMin)}
              id="hour-slider"
              className="w-full h-1.5 bg-brick-200 rounded-lg appearance-none cursor-pointer accent-fire-600"
            />
          </div>
        </div>

        {/* Quick buttons */}
        <div className="mt-4 flex flex-wrap gap-2">
          {presets.map((preset, idx) => (
            <button
              key={idx}
              onClick={() => onSetSimulation(preset.day, preset.hour, preset.min)}
              id={`preset-btn-${idx}`}
              className={`text-xs px-2.5 py-1.5 rounded-lg font-medium border transition-all ${
                simulatedDay === preset.day && simulatedHour === preset.hour
                  ? 'bg-stone-900 border-stone-900 text-white shadow-sm'
                  : 'bg-brick-100 hover:bg-brick-200 border-brick-200 text-stone-700'
              }`}
            >
              {preset.label}
            </button>
          ))}
        </div>
      </div>

      {/* Opening hours list for easy visual reference */}
      <div className="mt-5 grid grid-cols-5 gap-2 text-center text-[11px] bg-brick-50 rounded-xl p-3 border border-brick-100/50">
        <div>
          <span className="block font-bold text-stone-500 mb-1">TUE - WED</span>
          <span className="block font-mono text-stone-700">8 AM - 4 PM</span>
        </div>
        <div>
          <span className="block font-bold text-stone-500 mb-1">THURSDAY</span>
          <span className="block font-mono text-stone-700">8 AM - 8 PM</span>
        </div>
        <div>
          <span className="block font-bold text-stone-500 mb-1">FRIDAY</span>
          <span className="block font-mono text-stone-900 font-semibold">8 AM - 9 PM</span>
        </div>
        <div>
          <span className="block font-bold text-stone-500 mb-1">SATURDAY</span>
          <span className="block font-mono text-stone-700">9 AM - 4 PM</span>
        </div>
        <div className="opacity-60">
          <span className="block font-bold text-stone-400 mb-1">SUN - MON</span>
          <span className="block font-mono text-stone-400">Closed</span>
        </div>
      </div>
    </div>
  );
}
