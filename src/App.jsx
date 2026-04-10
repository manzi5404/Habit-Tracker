import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { HabitProvider } from './context/HabitContext';
import Layout from './components/layout/Layout';
import Dashboard from './pages/Dashboard';
import HabitManagement from './pages/HabitManagement';
import AIInsights from './pages/AIInsights';
import Login from './pages/Auth/Login';
import Signup from './pages/Auth/Signup';

function App() {
  return (
    <HabitProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<Signup />} />
          <Route path="/" element={<Layout />}>
            <Route index element={<Dashboard />} />
            <Route path="habits" element={<HabitManagement />} />
            <Route path="insights" element={<AIInsights />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </HabitProvider>
  );
}

export default App;
