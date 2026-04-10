import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Check } from 'lucide-react';
import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

function cn(...inputs) {
  return twMerge(clsx(inputs));
}

export default function HabitCard({ habit, onToggle }) {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ y: -2 }}
      className={cn(
        "bg-white rounded-2xl p-5 border transition-all duration-300 shadow-sm flex items-center gap-5 cursor-pointer group",
        habit.completedToday 
          ? "border-emerald-200 shadow-emerald-100/50 bg-emerald-50/10" 
          : "border-gray-100 hover:border-indigo-100 hover:shadow-indigo-100/50"
      )}
      onClick={() => onToggle(habit.id)}
    >
      <button 
        className={cn(
          "relative w-8 h-8 rounded-full flex items-center justify-center border-2 transition-all duration-300 shrink-0",
          habit.completedToday 
            ? "border-emerald-500 bg-emerald-500 text-white" 
            : "border-gray-300 group-hover:border-indigo-400 bg-gray-50/50 group-hover:bg-indigo-50"
        )}
      >
        <AnimatePresence mode="wait" initial={false}>
          {habit.completedToday && (
            <motion.div
              initial={{ scale: 0, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0, opacity: 0 }}
              transition={{ type: "spring", stiffness: 300, damping: 20 }}
            >
              <Check className="w-4 h-4" strokeWidth={3} />
            </motion.div>
          )}
        </AnimatePresence>
      </button>

      <div className="flex-1">
        <h3 className={cn(
          "font-semibold text-base transition-colors",
          habit.completedToday ? "text-gray-900 line-through decoration-gray-300" : "text-gray-900 group-hover:text-indigo-900"
        )}>
          {habit.name}
        </h3>
        <p className="text-sm text-gray-500 mt-0.5">{habit.category}</p>
      </div>

      <div className="shrink-0 text-right">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-orange-50 text-orange-700 rounded-lg font-medium text-sm border border-orange-100">
          <span>🔥</span>
          {habit.streak}
        </div>
      </div>
    </motion.div>
  );
}

