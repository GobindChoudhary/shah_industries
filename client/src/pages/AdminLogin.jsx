import React, { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { Shield, Lock, User, AlertCircle, RefreshCw } from 'lucide-react';

export default function AdminLogin() {
  const navigate = useNavigate();
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    // If already logged in, go straight to admin dashboard
    const token = localStorage.getItem('shah_admin_token');
    if (token) {
      navigate('/admin');
    }
  }, [navigate]);

  const handleLogin = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      const response = await fetch('/api/auth/login', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({ username, password })
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || 'Invalid username or password');
      }

      // Success
      localStorage.setItem('shah_admin_token', data.token);
      localStorage.setItem('shah_admin_user', JSON.stringify(data.user));
      navigate('/admin');
    } catch (err) {
      console.error(err);
      setError(err.message || 'Server connection failed.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-cream flex items-center justify-center p-4 font-sans">
      <div className="w-full max-w-md bg-white rounded-3xl border border-dark/5 shadow-2xl p-8 space-y-8">
        
        {/* Header */}
        <div className="text-center space-y-3">
          <div className="w-14 h-14 rounded-2xl bg-primary text-accent flex items-center justify-center mx-auto shadow-md">
            <Shield className="w-8 h-8" />
          </div>
          <div className="space-y-1">
            <h1 className="font-serif text-2xl sm:text-3xl font-bold text-dark">
              Shah Control Suite
            </h1>
            <p className="text-xs text-dark/50 uppercase tracking-widest font-semibold font-mono">
              Secure Administrative Login
            </p>
          </div>
        </div>

        {/* Credentials reminder for evaluation */}
        <div className="p-3 bg-primary/5 border border-primary/10 rounded-xl text-[11px] text-dark/70 leading-relaxed font-semibold">
          💡 <strong>Demo Credentials:</strong> Username <code className="bg-white px-1.5 py-0.5 rounded border">admin</code> / Password <code className="bg-white px-1.5 py-0.5 rounded border">admin123</code> (Auto-seeded).
        </div>

        {error && (
          <div className="p-3.5 bg-red-50 border border-red-200 text-red-700 text-xs rounded-lg flex items-center gap-2.5">
            <AlertCircle className="w-4 h-4 shrink-0" />
            <span>{error}</span>
          </div>
        )}

        {/* Form */}
        <form onSubmit={handleLogin} className="space-y-5">
          <div className="space-y-1.5">
            <label className="text-xs font-bold uppercase tracking-wider text-dark/80 block">Username</label>
            <div className="relative">
              <input
                type="text"
                required
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                placeholder="admin"
                className="w-full text-sm pl-10 pr-4 py-3 rounded-lg border border-dark/15 focus:outline-none focus:border-primary transition-colors bg-cream/40"
              />
              <User className="w-4 h-4 text-dark/30 absolute left-3.5 top-1/2 transform -translate-y-1/2" />
            </div>
          </div>

          <div className="space-y-1.5">
            <label className="text-xs font-bold uppercase tracking-wider text-dark/80 block">Security Password</label>
            <div className="relative">
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••••••"
                className="w-full text-sm pl-10 pr-4 py-3 rounded-lg border border-dark/15 focus:outline-none focus:border-primary transition-colors bg-cream/40"
              />
              <Lock className="w-4 h-4 text-dark/30 absolute left-3.5 top-1/2 transform -translate-y-1/2" />
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full py-3 px-6 rounded-lg bg-primary hover:bg-primary/95 text-white font-bold text-xs uppercase tracking-widest flex items-center justify-center gap-2 border border-accent/20 transition-all shadow-md disabled:opacity-50"
          >
            {loading ? (
              <>
                <RefreshCw className="w-4 h-4 animate-spin" /> Authenticating...
              </>
            ) : (
              'Verify & Access'
            )}
          </button>
        </form>

        <div className="text-center pt-2">
          <Link to="/" className="text-xs font-medium text-dark/50 hover:text-primary transition-colors">
            ← Return to public website
          </Link>
        </div>

      </div>
    </div>
  );
}
