import React from 'react';
import { motion } from 'framer-motion';

export default function InsightCard({ title, detail, icon: Icon, delay = 0 }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay, duration: 0.5 }}
      whileHover={{ y: -4, scale: 1.01 }}
      className="relative p-6 bg-white rounded-3xl border border-gray-100 shadow-sm overflow-hidden group"
    >
      <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-fuchsia-500/10 to-purple-500/10 rounded-bl-full -z-10 group-hover:scale-110 transition-transform duration-500" />
      
      <div className="flex items-start gap-4">
        <div className="flex-shrink-0 w-12 h-12 rounded-2xl bg-gradient-to-br from-fuchsia-100 to-purple-100 flex items-center justify-center border border-fuchsia-200">
          <Icon className="w-6 h-6 text-fuchsia-600" />
        </div>
        <div>
          <h3 className="font-bold text-gray-900 text-lg mb-1">{title}</h3>
          <p className="text-gray-600 text-sm leading-relaxed">{detail}</p>
        </div>
      </div>
    </motion.div>
  );
}
