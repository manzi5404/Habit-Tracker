import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { useHabits } from '../context/HabitContext';
import { Sparkles, TrendingUp, AlertCircle, Brain, Target, Zap } from 'lucide-react';
import InsightCard from '../components/ui/InsightCard';

export default function AIInsights() {
  const { habits } = useHabits();
  const [isGenerating, setIsGenerating] = useState(true);

  // Mock generation delay
  useEffect(() => {
    const timer = setTimeout(() => {
      setIsGenerating(false);
    }, 2000);
    return () => clearTimeout(timer);
  }, []);

  // Generate dynamic mock insights based on actual habits
  const topHabit = habits.length > 0 ? habits.reduce((prev, current) => (prev.streak > current.streak ? prev : current)) : null;
  const strugglingHabit = habits.length > 0 ? habits.find(h => h.streak === 0 && !h.completedToday) : null;
  const consistencyScore = habits.length > 0 ? Math.round((habits.filter(h => h.completedToday).length / habits.length) * 100) : 0;

  let advice = "Build your first habit to receive personalized Momentum AI suggestions.";
  if (habits.length > 0 && consistencyScore === 100) {
    advice = "Perfect consistency detected. Your momentum is unstoppable. Consider adding a new macro-goal to challenge yourself further.";
  } else if (habits.length > 0 && consistencyScore < 50) {
    advice = "Momentum is slipping slightly today. Try focusing on just ONE habit to get the ball rolling. Success breeds success.";
  } else if (habits.length > 0) {
    advice = "You're building solid momentum! Try doing your remaining habits right after an existing well-established routine to create habit stacking.";
  }

  if (isGenerating) {
    return (
      <div className="max-w-4xl mx-auto flex flex-col items-center justify-center min-h-[60vh]">
        <motion.div
          animate={{ scale: [1, 1.1, 1], rotate: [0, 5, -5, 0] }}
          transition={{ repeat: Infinity, duration: 2 }}
          className="w-20 h-20 bg-gradient-to-br from-fuchsia-500 to-purple-600 rounded-2xl shadow-xl shadow-fuchsia-500/30 flex items-center justify-center mb-8"
        >
          <Sparkles className="w-10 h-10 text-white" />
        </motion.div>
        <div className="flex items-center gap-3 text-2xl font-bold bg-gradient-to-r from-fuchsia-700 to-purple-500 bg-clip-text text-transparent">
          Analyzing your momentum
          <motion.span animate={{ opacity: [0, 1, 0] }} transition={{ repeat: Infinity, duration: 1.5 }}>...</motion.span>
        </div>
        <p className="text-gray-500 font-medium mt-2">Looking for hidden patterns in your routine.</p>
      </div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      className="max-w-4xl mx-auto"
    >
      <div className="mb-10 text-center select-none">
        <div className="inline-flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-fuchsia-50 to-purple-50 border border-fuchsia-100 rounded-full text-fuchsia-700 font-bold text-sm mb-4">
          <Sparkles className="w-4 h-4" /> Momentum AI Report
        </div>
        <h1 className="text-4xl font-bold text-gray-900 tracking-tight">Your Actionable Insights</h1>
        <p className="text-gray-500 mt-2 font-medium">Data-driven analysis of your current routine</p>
      </div>

      {habits.length === 0 ? (
        <div className="text-center py-16 bg-white border border-dashed border-gray-200 rounded-3xl">
          <Brain className="w-12 h-12 text-gray-300 mx-auto mb-4" />
          <p className="text-gray-500 font-medium">Add some habits first so Momentum AI can analyze your routine!</p>
        </div>
      ) : (
        <div className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <InsightCard 
              delay={0.1}
              icon={Target}
              title={`Consistency Score: ${consistencyScore}%`}
              detail={consistencyScore > 50 ? "You're displaying a high level of daily discipline. Keep up the rhythm!" : "Your rhythm is fragmented right now. Establishing a consistent schedule will raise this score."}
            />
            {topHabit && (
              <InsightCard 
                delay={0.2}
                icon={TrendingUp}
                title="Strongest Vector"
                detail={`Your habit "${topHabit.name}" is your strongest pillar with a ${topHabit.streak}-day streak. You've clearly formed a deep neurological pathway here.`}
              />
            )}
            {strugglingHabit && (
              <InsightCard 
                delay={0.3}
                icon={AlertCircle}
                title="Friction Detected"
                detail={`"${strugglingHabit.name}" is struggling to take hold. AI Suggestion: Scale the difficulty of this down by 50% tomorrow just to get a single repetition done.`}
              />
            )}
            <InsightCard 
              delay={0.4}
              icon={Zap}
              title="Momentum Protocol"
              detail={advice}
            />
          </div>
          
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.6 }}
            className="p-8 bg-gradient-to-br from-fuchsia-600 to-purple-800 rounded-3xl text-white shadow-xl shadow-fuchsia-900/20"
          >
            <div className="flex items-center gap-3 mb-4">
              <Brain className="w-6 h-6 text-fuchsia-200" />
              <h3 className="text-xl font-bold">Deep Neural Synthesis</h3>
            </div>
            <p className="text-fuchsia-50 leading-relaxed">
              Based on your overall {habits.length} tracked habits, your cognitive load is balanced. The algorithm notes that categorizing tasks helps establish micro-routines. You are on track to form permanent lifestyle changes if you maintain this trajectory for another 14 days without skipping twice in a row.
            </p>
          </motion.div>
        </div>
      )}
    </motion.div>
  );
}
