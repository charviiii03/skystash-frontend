// src/pages/SignupPage.js
import React, { useState } from 'react';
import axios from 'axios';
import toast from 'react-hot-toast';
import { Link, useNavigate } from 'react-router-dom';

const SignupPage = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const res = await axios.post('http://localhost:3001/api/auth/signup', {
        email,
        password,
      });

      console.log('Signup successful:', res.data);
      toast.success('Account created! Please check your email to confirm.');
      navigate('/login'); // go to login after successful signup
    } catch (error) {
      console.error('Signup error:', error.response?.data?.error || error.message);
      toast.error(error.response?.data?.error || 'Signup failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    // px-4 ensures nice mobile padding so the card never touches edges
    <div className="min-h-screen flex items-center justify-center bg-background px-4">
      {/* Responsive card width: md gets wider like your login page */}
      <div className="w-full sm:max-w-md md:max-w-lg p-8 sm:p-10 space-y-8 bg-white rounded-2xl shadow-lg">
        <div className="text-center">
          {/* SkyStash logo */}
          <img src="/skystash-mark.svg" alt="SkyStash" className="mx-auto mb-3 h-12 w-12" />
          <h2 className="text-3xl font-bold text-text-primary">Create your SkyStash account</h2>
          <p className="mt-2 text-sm text-text-secondary">Start your journey with us today.</p>
        </div>

        <form onSubmit={handleSubmit} className="mt-8 space-y-5">
          <div className="space-y-2">
            <label htmlFor="email" className="text-sm font-medium text-text-primary">
              Email
            </label>
            <input
              id="email"
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="input-class h-12 text-base"
              placeholder="you@example.com"
              autoComplete="email"
            />
          </div>

          <div className="space-y-2">
            <label htmlFor="password" className="text-sm font-medium text-text-primary">
              Password
            </label>
            <input
              id="password"
              type="password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="input-class h-12 text-base"
              placeholder="••••••••"
              autoComplete="new-password"
            />
          </div>

          <div>
            {/* Cyan primary CTA identical to Login */}
            <button
              type="submit"
              disabled={loading}
              className="w-full rounded-xl bg-cyan-600 hover:bg-cyan-500 active:bg-cyan-700 text-white font-semibold py-3 transition-shadow shadow-sm hover:shadow-md focus:outline-none focus:ring-2 focus:ring-cyan-400 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {loading ? 'Creating account...' : 'Create account'}
            </button>
          </div>
        </form>

        <p className="mt-6 text-center text-sm text-text-secondary">
          Already have an account?{' '}
          <Link
            to="/login"
            className="font-medium text-cyan-600 hover:text-cyan-500 underline-offset-2 hover:underline"
          >
            Sign in
          </Link>
        </p>
      </div>
    </div>
  );
};

export default SignupPage;
