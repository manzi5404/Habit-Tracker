import React from 'react';
import { motion } from 'framer-motion';
import { useHabits } from '../context/HabitContext';
import { CheckSquare, Flame, Tag } from 'lucide-react';

export default function HabitManagement() {
  const { habits } = useHabits();

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      className="max-w-4xl mx-auto"
    >
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 tracking-tight">All Habits</h1>
        <p className="text-gray-500 mt-1">Manage all your tracked habits</p>
      </div>

      <div className="bg-white rounded-3xl border border-gray-100 shadow-sm overflow-hidden">
        {habits.length === 0 ? (
          <div className="p-8 text-center text-gray-500">No habits found.</div>
        ) : (
          <div className="divide-y divide-gray-50">
            {habits.map(habit => (
              <div key={habit.id} className="p-5 sm:px-8 py-5 flex items-center justify-between hover:bg-gray-50 transition-colors group">
                <div className="flex items-center gap-4">
                  <div className={`w-12 h-12 rounded-2xl flex items-center justify-center shrink-0 border ${habit.completedToday ? 'bg-emerald-50 text-emerald-600 border-emerald-100' : 'bg-indigo-50 text-indigo-600 border-indigo-100'}`}>
                    <CheckSquare className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-gray-900 group-hover:text-indigo-900 transition-colors">{habit.name}</h3>
                    <div className="flex items-center gap-3 mt-1 text-sm text-gray-500">
                      <span className="flex items-center gap-1"><Tag className="w-4 h-4" /> {habit.category}</span>
                      <span className="flex items-center gap-1 font-semibold text-orange-600 bg-orange-50 px-2 py-0.5 rounded-md border border-orange-100"><Flame className="w-3.5 h-3.5" /> {habit.streak} streak</span>
                    </div>
                  </div>
                </div>
                
                <div className="hidden sm:block text-right">
                  <span className={`inline-flex items-center px-2.5 py-1 rounded-full text-xs font-semibold ${habit.completedToday ? 'bg-emerald-100 text-emerald-800' : 'bg-gray-100 text-gray-800'}`}>
                    {habit.completedToday ? 'Done Today' : 'Pending'}
                  </span>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </motion.div>
  );
}
