import React, { createContext, useContext, useState, useEffect } from 'react';

const HabitContext = createContext();

export function HabitProvider({ children }) {
  const [habits, setHabits] = useState([]);
  const [toasts, setToasts] = useState([]);

  // Fetch habits from the backend API
  useEffect(() => {
    fetch('http://localhost:3000/api/habits')
      .then(res => res.json())
      .then(data => {
        if (Array.isArray(data)) setHabits(data);
      })
      .catch(err => console.error("Could not fetch habits from backend:", err));
  }, []);

  const addHabit = async (name, category) => {
    try {
      const res = await fetch('http://localhost:3000/api/habits', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, category: category || 'General' })
      });
      if (res.ok) {
        const newHabit = await res.json();
        setHabits([...habits, newHabit]);
      }
    } catch(err) {
      console.error("Failed to add habit", err);
    }
  };

  const toggleComplete = async (id) => {
    const habitToToggle = habits.find(h => h.id === id);
    if (!habitToToggle) return;

    // Optimistic UI update for immediate snapping
    const newlyCompleted = !habitToToggle.completedToday;
    const newStreak = newlyCompleted ? habitToToggle.streak + 1 : Math.max(0, habitToToggle.streak - 1);

    setHabits(habits.map(habit => {
      if (habit.id === id) {
        if (newlyCompleted && newStreak > 0 && newStreak % 3 === 0) {
          addToast(`🔥 ${newStreak}-day streak on ${habit.name}!`);
        } else if (newlyCompleted) {
          addToast(`Great job completing: ${habit.name}!`);
        }
        return { ...habit, completedToday: newlyCompleted, streak: newStreak };
      }
      return habit;
    }));

    try {
      await fetch(`http://localhost:3000/api/habits/${id}/toggle`, {
        method: 'POST'
      });
    } catch(error) {
      console.error("Backend toggle sync failed", error);
    }
  };

  const addToast = (message) => {
    const id = Date.now().toString();
    setToasts(prev => [...prev, { id, message }]);
    setTimeout(() => {
      setToasts(prev => prev.filter(t => t.id !== id));
    }, 3000);
  };

  const totalHabits = habits.length;
  const completedToday = habits.filter(h => h.completedToday).length;
  const currentStreak = habits.reduce((max, h) => Math.max(max, h.streak), 0);

  return (
    <HabitContext.Provider value={{
      habits,
      addHabit,
      toggleComplete,
      toasts,
      stats: { totalHabits, completedToday, currentStreak }
    }}>
      {children}
    </HabitContext.Provider>
  );
}

export function useHabits() {
  return useContext(HabitContext);
}
