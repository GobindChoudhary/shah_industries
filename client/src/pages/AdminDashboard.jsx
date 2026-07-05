import React, { useState, useEffect } from 'react';
import { RefreshCw, BarChart3, Package, MessageSquare, CheckSquare, Layers } from 'lucide-react';
import AdminLayout from '../components/AdminLayout';

export default function AdminDashboard() {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const fetchStats = async () => {
    setLoading(true);
    setError('');
    const token = localStorage.getItem('shah_admin_token');
    try {
      const res = await fetch('/api/analytics', {
        headers: {
          'Authorization': `Bearer ${token}`
        }
      });
      if (!res.ok) throw new Error('Failed to load dashboard metrics');
      const data = await res.json();
      setStats(data);
    } catch (err) {
      console.error(err);
      setError(err.message || 'System error');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchStats();
  }, []);

  return (
    <AdminLayout>
      <div className="space-y-8 font-sans">
        
        {/* Header bar */}
        <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-4">
          <div>
            <h1 className="font-serif text-3xl font-bold text-dark">Analytics Dashboard</h1>
            <p className="text-xs text-dark/50 font-medium uppercase tracking-wider mt-1">
              Real-time operational summary & leads indicators
            </p>
          </div>
          <button
            onClick={fetchStats}
            className="py-2.5 px-5 rounded-lg bg-white border border-dark/15 hover:border-primary text-dark hover:text-primary transition-all text-xs font-semibold uppercase tracking-wider flex items-center gap-2 self-start"
          >
            <RefreshCw className={`w-3.5 h-3.5 ${loading ? 'animate-spin' : ''}`} /> Refresh Metrics
          </button>
        </div>

        {/* Loading / Error States */}
        {loading && !stats ? (
          <div className="py-20 flex flex-col items-center justify-center gap-3">
            <RefreshCw className="w-10 h-10 text-primary animate-spin" />
            <span className="text-xs uppercase tracking-widest font-bold text-dark/50">Fetching Database Analytics...</span>
          </div>
        ) : error ? (
          <div className="p-4 bg-red-50 text-red-700 text-xs rounded-xl border border-red-200">
            {error}
          </div>
        ) : (
          /* Main Stats View */
          <div className="space-y-8 animate-fade-in">
            
            {/* Counts grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              
              {/* Product catalog */}
              <div className="bg-white p-6 rounded-2xl border border-dark/5 shadow-md flex items-center justify-between">
                <div className="space-y-2">
                  <span className="text-[10px] uppercase font-mono tracking-widest text-dark/40 font-bold block">Material Catalog</span>
                  <div className="text-4xl font-bold text-dark font-serif">{stats.totalProducts}</div>
                  <span className="text-[10px] text-primary font-semibold">Active SKUs Listed</span>
                </div>
                <div className="w-12 h-12 rounded-xl bg-primary/10 text-primary flex items-center justify-center shrink-0">
                  <Package className="w-6 h-6" />
                </div>
              </div>

              {/* Inquiries */}
              <div className="bg-white p-6 rounded-2xl border border-dark/5 shadow-md flex items-center justify-between">
                <div className="space-y-2">
                  <span className="text-[10px] uppercase font-mono tracking-widest text-dark/40 font-bold block">Total Leads</span>
                  <div className="text-4xl font-bold text-dark font-serif">{stats.totalLeads}</div>
                  <span className="text-[10px] text-accent font-semibold">Total Inquiries Logged</span>
                </div>
                <div className="w-12 h-12 rounded-xl bg-accent/15 text-accent flex items-center justify-center shrink-0">
                  <MessageSquare className="w-6 h-6" />
                </div>
              </div>

              {/* New Inquiry Requests */}
              <div className="bg-white p-6 rounded-2xl border border-dark/5 shadow-md flex items-center justify-between">
                <div className="space-y-2">
                  <span className="text-[10px] uppercase font-mono tracking-widest text-dark/40 font-bold block">Unread / New Leads</span>
                  <div className="text-4xl font-bold text-primary font-serif">{stats.newLeads}</div>
                  <span className="text-[10px] text-red-500 font-semibold animate-pulse">Needs Attention</span>
                </div>
                <div className="w-12 h-12 rounded-xl bg-red-50 text-red-600 flex items-center justify-center shrink-0">
                  <CheckSquare className="w-6 h-6" />
                </div>
              </div>

              {/* Database type */}
              <div className="bg-white p-6 rounded-2xl border border-dark/5 shadow-md flex items-center justify-between">
                <div className="space-y-2">
                  <span className="text-[10px] uppercase font-mono tracking-widest text-dark/40 font-bold block">Engine Mode</span>
                  <div className="text-2xl font-bold text-dark font-serif truncate max-w-[150px]">{stats.dbType}</div>
                  <span className="text-[10px] text-dark/50 font-mono">Status: Connected</span>
                </div>
                <div className="w-12 h-12 rounded-xl bg-dark/5 text-dark/60 flex items-center justify-center shrink-0">
                  <Layers className="w-6 h-6" />
                </div>
              </div>

            </div>

            {/* Breakdown sections grid */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              
              {/* Category distribution */}
              <div className="bg-white p-6 rounded-2xl border border-dark/5 shadow-md space-y-4">
                <h3 className="font-serif text-lg font-bold text-dark border-b border-dark/5 pb-3">Products Category Distribution</h3>
                <div className="space-y-3">
                  {Object.entries(stats.categoryBreakdown).map(([category, count]) => {
                    const percentage = Math.round((count / stats.totalProducts) * 100);
                    return (
                      <div key={category} className="space-y-1">
                        <div className="flex items-center justify-between text-xs font-semibold">
                          <span className="text-dark/70">{category}</span>
                          <span className="text-dark">{count} items ({percentage}%)</span>
                        </div>
                        <div className="w-full bg-cream h-2 rounded-full overflow-hidden">
                          <div className="bg-primary h-full rounded-full" style={{ width: `${percentage}%` }} />
                        </div>
                      </div>
                    );
                  })}
                  {Object.keys(stats.categoryBreakdown).length === 0 && (
                    <div className="text-xs text-dark/50 py-4 text-center">No categories seeded yet.</div>
                  )}
                </div>
              </div>

              {/* Lead sources breakdown */}
              <div className="bg-white p-6 rounded-2xl border border-dark/5 shadow-md space-y-4">
                <h3 className="font-serif text-lg font-bold text-dark border-b border-dark/5 pb-3">Leads User Profile Segmentation</h3>
                <div className="space-y-3">
                  {Object.entries(stats.leadSourceBreakdown).map(([type, count]) => {
                    const percentage = stats.totalLeads > 0 ? Math.round((count / stats.totalLeads) * 100) : 0;
                    return (
                      <div key={type} className="space-y-1">
                        <div className="flex items-center justify-between text-xs font-semibold">
                          <span className="text-dark/70">{type}</span>
                          <span className="text-dark">{count} leads ({percentage}%)</span>
                        </div>
                        <div className="w-full bg-cream h-2 rounded-full overflow-hidden">
                          <div className="bg-accent h-full rounded-full" style={{ width: `${percentage}%` }} />
                        </div>
                      </div>
                    );
                  })}
                  {Object.keys(stats.leadSourceBreakdown).length === 0 && (
                    <div className="text-xs text-dark/50 py-4 text-center">No leads received yet.</div>
                  )}
                </div>
              </div>

            </div>

          </div>
        )}

      </div>
    </AdminLayout>
  );
}
