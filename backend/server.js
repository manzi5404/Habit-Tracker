import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import { PrismaClient } from '@prisma/client';

dotenv.config();

const app = express();
const prisma = new PrismaClient();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());

// Ensure a dummy user exists for now (since we're transitioning from mock -> real)
async function getDummyUser() {
  let user = await prisma.user.findFirst();
  if (!user) {
    user = await prisma.user.create({
      data: {
        name: 'Demo User',
        email: 'demo@momentum.app',
        password: 'hashed_password_mock',
      }
    });
  }
  return user;
}

// ---------------------------
// ROUTES
// ---------------------------

// Get all habits (including streak calculation via logs)
app.get('/api/habits', async (req, res) => {
  try {
    const user = await getDummyUser();
    
    // Fetch all habits and their associated logs
    const habitsData = await prisma.habit.findMany({
      where: { userId: user.id },
      include: {
        logs: {
          orderBy: { date: 'desc' }
        }
      }
    });

    // We must format the response to match our Frontend Context structure:
    // { id, name, category, completedToday, streak }
    
    const todayStr = new Date().toISOString().split('T')[0];

    const formattedHabits = habitsData.map(habit => {
      let streak = 0;
      let completedToday = false;
      let currentDate = new Date();
      currentDate.setHours(0,0,0,0);
      
      const logDates = habit.logs.map(log => log.date.getTime());
      
      // Calculate active Streak backwards
      let checkDate = new Date(currentDate);
      
      // Check if today is logged
      if (logDates.includes(checkDate.getTime())) {
        completedToday = true;
        streak++;
        checkDate.setDate(checkDate.getDate() - 1);
      } else {
        // If not logged today, maybe the streak is still alive from yesterday
        checkDate.setDate(checkDate.getDate() - 1);
      }
      
      // Count backwards sequentially
      while (logDates.includes(checkDate.getTime())) {
        streak++;
        checkDate.setDate(checkDate.getDate() - 1);
      }

      return {
        id: habit.id,
        name: habit.name,
        category: habit.category,
        completedToday,
        streak
      };
    });

    res.json(formattedHabits);
  } catch (error) {
    console.error("Error fetching habits", error);
    res.status(500).json({ error: "Server Error" });
  }
});

// Create a new Habit
app.post('/api/habits', async (req, res) => {
  try {
    const { name, category } = req.body;
    const user = await getDummyUser();
    
    const newHabit = await prisma.habit.create({
      data: {
        name,
        category,
        userId: user.id
      }
    });
    
    res.status(201).json({
      id: newHabit.id,
      name: newHabit.name,
      category: newHabit.category,
      completedToday: false,
      streak: 0
    });
  } catch (error) {
    console.error("Error creating habit", error);
    res.status(500).json({ error: "Server Error" });
  }
});

// Toggle Habit Completion (Insert/Delete Log for Today)
app.post('/api/habits/:id/toggle', async (req, res) => {
  try {
    const { id } = req.params;
    const today = new Date();
    today.setHours(0,0,0,0);

    // Check if it's already logged today
    const existingLog = await prisma.habitLog.findFirst({
      where: {
        habitId: id,
        date: today
      }
    });

    if (existingLog) {
      // Un-complete it
      await prisma.habitLog.delete({
        where: { id: existingLog.id }
      });
      res.json({ status: 'uncompleted' });
    } else {
      // Complete it
      await prisma.habitLog.create({
        data: {
          habitId: id,
          date: today
        }
      });
      res.json({ status: 'completed' });
    }
  } catch (error) {
    console.error("Error toggling habit", error);
    res.status(500).json({ error: "Server Error" });
  }
});

app.listen(PORT, () => {
  console.log(`Backend server is vibrating correctly on http://localhost:${PORT}`);
});
