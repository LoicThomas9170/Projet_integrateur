import React, { useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

interface CustomCalendarProps {
  mode?: 'single' | 'range';
  selected?: Date | { from: Date; to?: Date };
  onSelect?: (date: Date | { from: Date; to?: Date } | undefined) => void;
}

export function CustomCalendar({ mode = 'range', selected, onSelect }: CustomCalendarProps) {
  const [currentMonth, setCurrentMonth] = useState(new Date());

  const daysOfWeek = ['Lu', 'Ma', 'Me', 'Je', 'Ve', 'Sa', 'Di'];
  
  const getDaysInMonth = (date: Date) => {
    const year = date.getFullYear();
    const month = date.getMonth();
    const firstDay = new Date(year, month, 1);
    const lastDay = new Date(year, month + 1, 0);
    const daysInMonth = lastDay.getDate();
    
    // Get the day of week for the first day (0 = Sunday, 1 = Monday, etc.)
    let firstDayOfWeek = firstDay.getDay();
    // Convert Sunday (0) to 7 to make Monday = 1
    firstDayOfWeek = firstDayOfWeek === 0 ? 7 : firstDayOfWeek;
    
    const days: (number | null)[] = [];
    
    // Add empty cells for days before the first day of the month
    for (let i = 1; i < firstDayOfWeek; i++) {
      days.push(null);
    }
    
    // Add all days of the month
    for (let i = 1; i <= daysInMonth; i++) {
      days.push(i);
    }
    
    return days;
  };

  const days = getDaysInMonth(currentMonth);

  const previousMonth = () => {
    setCurrentMonth(new Date(currentMonth.getFullYear(), currentMonth.getMonth() - 1));
  };

  const nextMonth = () => {
    setCurrentMonth(new Date(currentMonth.getFullYear(), currentMonth.getMonth() + 1));
  };

  const handleDateClick = (day: number) => {
    const clickedDate = new Date(currentMonth.getFullYear(), currentMonth.getMonth(), day);
    
    if (mode === 'single') {
      onSelect?.(clickedDate);
    } else if (mode === 'range') {
      if (!selected || typeof selected === 'object' && 'from' in selected && selected.to) {
        // Start new range
        onSelect?.({ from: clickedDate, to: undefined });
      } else if (typeof selected === 'object' && 'from' in selected && !selected.to) {
        // Complete the range
        if (clickedDate >= selected.from) {
          onSelect?.({ from: selected.from, to: clickedDate });
        } else {
          onSelect?.({ from: clickedDate, to: selected.from });
        }
      }
    }
  };

  const isSelected = (day: number) => {
    const date = new Date(currentMonth.getFullYear(), currentMonth.getMonth(), day);
    
    if (mode === 'single' && selected instanceof Date) {
      return date.toDateString() === selected.toDateString();
    } else if (mode === 'range' && selected && typeof selected === 'object' && 'from' in selected) {
      if (!selected.to) {
        return date.toDateString() === selected.from.toDateString();
      }
      return date >= selected.from && date <= selected.to;
    }
    return false;
  };

  const isToday = (day: number) => {
    const date = new Date(currentMonth.getFullYear(), currentMonth.getMonth(), day);
    const today = new Date();
    return date.toDateString() === today.toDateString();
  };

  const monthNames = [
    'Janvier', 'Février', 'Mars', 'Avril', 'Mai', 'Juin',
    'Juillet', 'Août', 'Septembre', 'Octobre', 'Novembre', 'Décembre'
  ];

  return (
    <div className="p-3">
      {/* Header */}
      <div className="flex justify-center items-center mb-4 relative">
        <button
          onClick={previousMonth}
          className="absolute left-1 p-1 hover:bg-gray-100 rounded-md transition-colors"
        >
          <ChevronLeft className="w-4 h-4" />
        </button>
        
        <div className="font-medium text-sm">
          {monthNames[currentMonth.getMonth()]} {currentMonth.getFullYear()}
        </div>
        
        <button
          onClick={nextMonth}
          className="absolute right-1 p-1 hover:bg-gray-100 rounded-md transition-colors"
        >
          <ChevronRight className="w-4 h-4" />
        </button>
      </div>

      {/* Days of week header */}
      <div className="grid grid-cols-7 gap-0 mb-2">
        {daysOfWeek.map((day) => (
          <div
            key={day}
            className="text-center text-xs text-gray-500 font-normal h-8 flex items-center justify-center"
          >
            {day}
          </div>
        ))}
      </div>

      {/* Calendar grid */}
      <div className="grid grid-cols-7 gap-0">
        {days.map((day, index) => (
          <div key={index} className="flex items-center justify-center p-0">
            {day ? (
              <button
                onClick={() => handleDateClick(day)}
                className={`
                  w-8 h-8 flex items-center justify-center rounded-md text-sm
                  transition-colors
                  ${isSelected(day) 
                    ? 'bg-blue-600 text-white hover:bg-blue-700' 
                    : isToday(day)
                    ? 'bg-gray-100 text-gray-900'
                    : 'hover:bg-gray-100 text-gray-900'
                  }
                `}
              >
                {day}
              </button>
            ) : (
              <div className="w-8 h-8" />
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
