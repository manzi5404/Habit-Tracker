import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useHabits } from '../context/HabitContext';
import StatsCard from '../components/ui/StatsCard';
import HabitCard from '../components/ui/HabitCard';
import Modal from '../components/ui/Modal';
import { Target, CheckCircle2, Flame, Plus, Sparkles } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function Dashboard() {
  const { habits, addHabit, toggleComplete, stats } = useHabits();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [newHabitName, setNewHabitName] = useState('');
  const [newHabitCategory, setNewHabitCategory] = useState('');

  const handleAddSubmit = (e) => {
    e.preventDefault();
    if (newHabitName.trim()) {
      addHabit(newHabitName.trim(), newHabitCategory.trim() || 'General');
      setNewHabitName('');
      setNewHabitCategory('');
      setIsModalOpen(false);
    }
  };

  const progressPercentage = stats.totalHabits > 0 
    ? Math.round((stats.completedToday / stats.totalHabits) * 100) 
    : 0;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      className="max-w-6xl mx-auto"
    >
      <div className="flex flex-col md:flex-row md:items-center justify-between mb-8 gap-4">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 tracking-tight">Today's Progress</h1>
          <p className="text-gray-500 mt-1">Keep the momentum going!</p>
        </div>
        <button
          onClick={() => setIsModalOpen(true)}
          className="inline-flex items-center justify-center gap-2 px-5 py-3 bg-indigo-600 text-white rounded-xl hover:bg-indigo-700 font-semibold transition-all hover:shadow-lg hover:shadow-indigo-200 active:scale-95"
        >
          <Plus className="w-5 h-5" />
          Add Habit
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
        <StatsCard 
          title="Total Habits" 
          value={stats.totalHabits} 
          icon={Target}
          colorClass="text-blue-600 bg-blue-50 border-blue-100"
        />
        <StatsCard 
          title="Completed Today" 
          value={stats.completedToday} 
          icon={CheckCircle2}
          colorClass="text-emerald-600 bg-emerald-50 border-emerald-100"
        />
        <StatsCard 
          title="Current Best Streak" 
          value={`${stats.currentStreak} Days`} 
          icon={Flame}
          colorClass="text-orange-600 bg-orange-50 border-orange-100"
        />
      </div>

      <div className="bg-white rounded-3xl p-6 md:p-8 border border-gray-100 shadow-sm mb-10">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="flex-1">
            <div className="flex items-center justify-between mb-2">
              <h2 className="text-lg font-bold text-gray-900">Daily Completion</h2>
              <span className="text-indigo-600 font-bold">{progressPercentage}%</span>
            </div>
            <div className="w-full bg-gray-100 rounded-full h-4 overflow-hidden shadow-inner">
              <motion.div 
                className="bg-indigo-600 h-4 rounded-full"
                initial={{ width: 0 }}
                animate={{ width: `${progressPercentage}%` }}
                transition={{ duration: 1, ease: 'easeOut' }}
              />
            </div>
          </div>
          
          <div className="md:w-64 shrink-0 bg-gradient-to-br from-fuchsia-50 to-purple-50 border border-fuchsia-100 rounded-2xl p-4 flex flex-col justify-center">
            <div className="flex items-center gap-2 mb-2">
              <Sparkles className="w-4 h-4 text-fuchsia-600" />
              <span className="text-xs font-bold text-fuchsia-800 uppercase tracking-wider">AI Insight</span>
            </div>
            <p className="text-sm text-gray-700 font-medium mb-3">
              {stats.completedToday === 0 ? "Momentum relies on the first step. Complete just one habit to get rolling." : "You're building momentum. Check your detailed analysis."}
            </p>
            <Link to="/insights" className="text-xs font-bold text-fuchsia-600 hover:text-fuchsia-700 transition-colors uppercase tracking-wider">View Full Report &rarr;</Link>
          </div>
        </div>
      </div>

      <div className="mb-8">
        <h2 className="text-xl font-bold text-gray-900 mb-6">Your Habits for Today</h2>
        {habits.length === 0 ? (
          <div className="text-center py-16 bg-white border border-dashed border-gray-200 rounded-3xl">
            <Target className="w-12 h-12 text-gray-300 mx-auto mb-4" />
            <p className="text-gray-500 font-medium">No habits tracking yet. Add one to get started!</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {habits.map(habit => (
              <HabitCard 
                key={habit.id} 
                habit={habit} 
                onToggle={toggleComplete} 
              />
            ))}
          </div>
        )}
      </div>

      <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} title="Create New Habit">
        <form onSubmit={handleAddSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-1.5">Habit Name</label>
            <input 
              type="text" 
              autoFocus
              value={newHabitName}
              onChange={(e) => setNewHabitName(e.target.value)}
              className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition-colors"
              placeholder="e.g. Read 20 pages"
              required
            />
          </div>
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-1.5">Category <span className="text-gray-400 font-normal">(optional)</span></label>
            <input 
              type="text" 
              value={newHabitCategory}
              onChange={(e) => setNewHabitCategory(e.target.value)}
              className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition-colors"
              placeholder="e.g. Learning"
            />
          </div>
          <div className="pt-4 flex gap-3">
            <button 
              type="button"
              onClick={() => setIsModalOpen(false)}
              className="flex-1 px-4 py-3 rounded-xl font-semibold text-gray-600 bg-gray-50 border border-gray-200 hover:bg-gray-100 transition-colors"
            >
              Cancel
            </button>
            <button 
              type="submit"
              className="flex-1 px-4 py-3 rounded-xl font-semibold text-white bg-indigo-600 hover:bg-indigo-700 transition-colors shadow-sm"
            >
              Save Habit
            </button>
          </div>
        </form>
      </Modal>
    </motion.div>
  );
}
