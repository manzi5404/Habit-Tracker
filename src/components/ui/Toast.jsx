import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useHabits } from '../../context/HabitContext';
import { Flame } from 'lucide-react';

export default function ToastContainer() {
  const { toasts } = useHabits();

  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col gap-3 pointer-events-none">
      <AnimatePresence>
        {toasts.map((toast) => (
          <motion.div
            key={toast.id}
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -20, scale: 0.95 }}
            transition={{ type: 'spring', damping: 25, stiffness: 300 }}
            className="bg-white border border-gray-100 shadow-lg shadow-gray-200/50 rounded-2xl px-5 py-4 flex items-center gap-3 min-w-[280px]"
          >
            <div className="w-10 h-10 rounded-full bg-orange-100 flex items-center justify-center shrink-0">
              <Flame className="w-5 h-5 text-orange-500" />
            </div>
            <div>
              <p className="text-sm font-semibold text-gray-900">{toast.message}</p>
              <p className="text-xs text-gray-500">Keep it up!</p>
            </div>
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  );
}
