import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Activity } from 'lucide-react';

export default function Login() {
  const navigate = useNavigate();

  const handleLogin = (e) => {
    e.preventDefault();
    // Pure UI mockup, immediately redirect to app dashboard
    navigate('/');
  };

  return (
    <div className="min-h-[100vh] flex bg-gray-50">
      <div className="flex-1 flex flex-col justify-center px-4 sm:px-6 lg:flex-none lg:px-20 xl:px-24">
        <motion.div 
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="mx-auto w-full max-w-sm lg:w-[350px]"
        >
          <div>
            <div className="flex items-center gap-2 mb-8">
              <div className="p-2.5 bg-indigo-600 rounded-xl">
                <Activity className="w-6 h-6 text-white" />
              </div>
              <h1 className="text-2xl font-bold bg-gradient-to-r from-indigo-700 to-indigo-500 bg-clip-text text-transparent">Momentum</h1>
            </div>
            <h2 className="text-3xl font-bold tracking-tight text-gray-900">Sign in</h2>
            <p className="mt-2 text-sm text-gray-600">
              New here?{' '}
              <Link to="/signup" className="font-semibold text-indigo-600 hover:text-indigo-500 transition-colors">
                Create an account
              </Link>
            </p>
          </div>

          <div className="mt-8">
            <form onSubmit={handleLogin} className="space-y-5">
              <div>
                <label className="block text-sm font-semibold text-gray-900 mb-1.5">Email address</label>
                <input
                  type="email"
                  required
                  autoComplete="email"
                  className="block w-full rounded-xl border border-gray-200 px-4 py-3 text-gray-900 placeholder-gray-400 focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm focus:outline-none focus:ring-2 focus:ring-opacity-20 transition-all font-medium"
                  placeholder="you@example.com"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-900 mb-1.5">Password</label>
                <input
                  type="password"
                  required
                  autoComplete="current-password"
                  className="block w-full rounded-xl border border-gray-200 px-4 py-3 text-gray-900 placeholder-gray-400 focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm focus:outline-none focus:ring-2 focus:ring-opacity-20 transition-all font-medium"
                  placeholder="••••••••"
                />
              </div>

              <div className="flex items-center justify-between mt-2">
                <div className="flex items-center">
                  <input
                    id="remember-me"
                    name="remember-me"
                    type="checkbox"
                    className="h-4 w-4 rounded border-gray-300 text-indigo-600 focus:ring-indigo-500"
                  />
                  <label htmlFor="remember-me" className="ml-2 block text-sm text-gray-900">
                    Remember me
                  </label>
                </div>
                <div className="text-sm">
                  <a href="#" className="font-semibold text-indigo-600 hover:text-indigo-500">
                    Forgot password?
                  </a>
                </div>
              </div>

              <div>
                <button
                  type="submit"
                  className="flex w-full justify-center rounded-xl bg-indigo-600 px-4 py-3 text-sm font-semibold text-white shadow-sm hover:bg-indigo-700 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600 transition-all active:scale-95"
                >
                  Sign in
                </button>
              </div>
            </form>
          </div>
        </motion.div>
      </div>
      
      {/* Visual Side */}
      <div className="relative hidden w-0 flex-1 lg:block bg-indigo-50">
        <div className="absolute inset-0 h-full w-full object-cover flex items-center justify-center">
           <div className="p-16 text-center">
             <div className="inline-flex p-4 rounded-3xl bg-white shadow-2xl shadow-indigo-200/50 mb-8 border border-white">
                <Activity className="w-16 h-16 text-indigo-600" />
             </div>
             <h2 className="text-4xl font-bold text-indigo-900 mb-4 tracking-tight">Build better habits.</h2>
             <p className="text-xl text-indigo-700 font-medium">Small, consistent steps lead to massive momentum.</p>
           </div>
        </div>
      </div>
    </div>
  );
}
