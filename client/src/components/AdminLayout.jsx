import React, { useEffect, useState } from 'react';
import { useNavigate, NavLink, Link } from 'react-router-dom';
import { BarChart3, Package, MessageSquare, LogOut, ArrowLeft, Menu, X, Shield } from 'lucide-react';

export default function AdminLayout({ children }) {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(true);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [adminName, setAdminName] = useState('');

  useEffect(() => {
    const checkAuth = async () => {
      const token = localStorage.getItem('shah_admin_token');
      if (!token) {
        navigate('/admin/login');
        return;
      }

      try {
        const res = await fetch('/api/auth/verify', {
          headers: {
            'Authorization': `Bearer ${token}`
          }
        });

        if (!res.ok) {
          localStorage.removeItem('shah_admin_token');
          localStorage.removeItem('shah_admin_user');
          navigate('/admin/login');
        } else {
          const data = await res.json();
          setAdminName(data.user?.username || 'Admin');
          setLoading(false);
        }
      } catch (err) {
        console.error(err);
        localStorage.removeItem('shah_admin_token');
        navigate('/admin/login');
      }
    };

    checkAuth();
  }, [navigate]);

  const handleLogout = () => {
    localStorage.removeItem('shah_admin_token');
    localStorage.removeItem('shah_admin_user');
    navigate('/admin/login');
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-cream flex flex-col items-center justify-center font-sans gap-3">
        <div className="w-10 h-10 border-4 border-primary border-t-transparent rounded-full animate-spin" />
        <span className="text-sm text-dark/70 font-semibold uppercase tracking-widest">Verifying Admin Access...</span>
      </div>
    );
  }

  const menuItems = [
    { name: 'Dashboard Analytics', path: '/admin', icon: <BarChart3 className="w-4 h-4" /> },
    { name: 'Manage Products', path: '/admin/products', icon: <Package className="w-4 h-4" /> },
    { name: 'Manage Leads', path: '/admin/leads', icon: <MessageSquare className="w-4 h-4" /> }
  ];

  return (
    <div className="min-h-screen bg-cream flex flex-col lg:flex-row font-sans">
      
      {/* Mobile Sidebar Toggle Header */}
      <header className="lg:hidden bg-dark text-white px-6 py-4 flex items-center justify-between border-b border-white/10">
        <Link to="/admin" className="flex items-center gap-2">
          <Shield className="w-5 h-5 text-accent" />
          <span className="font-serif font-bold text-lg uppercase tracking-wider">Shah Control</span>
        </Link>
        <button onClick={() => setSidebarOpen(!sidebarOpen)} className="p-1">
          {sidebarOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </header>

      {/* Admin Sidebar */}
      <aside 
        className={`bg-dark text-white w-full lg:w-72 shrink-0 border-r border-white/5 flex flex-col justify-between fixed lg:sticky top-0 h-screen z-30 transition-transform duration-300 lg:translate-x-0 ${
          sidebarOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'
        }`}
      >
        <div className="flex flex-col">
          {/* Sidebar Header */}
          <div className="px-6 py-8 border-b border-white/5 flex items-center justify-between">
            <div className="flex flex-col">
              <span className="font-serif text-xl font-bold tracking-widest uppercase">
                Shah <span className="text-accent">Industries</span>
              </span>
              <span className="text-[9px] uppercase tracking-widest text-white/50 font-semibold mt-1">
                Admin Panel v1.0
              </span>
            </div>
            <button onClick={() => setSidebarOpen(false)} className="lg:hidden p-1">
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Logged in Info */}
          <div className="px-6 py-4 bg-white/5 flex items-center gap-3 border-b border-white/5">
            <div className="w-8 h-8 rounded-full bg-accent/20 flex items-center justify-center text-accent font-bold uppercase">
              {adminName[0]}
            </div>
            <div>
              <div className="text-xs text-white/80 font-semibold">Welcome, {adminName}</div>
              <div className="text-[10px] text-white/40 uppercase tracking-widest font-bold">System Administrator</div>
            </div>
          </div>

          {/* Navigation Items */}
          <nav className="p-4 space-y-2.5">
            {menuItems.map((item) => (
              <NavLink
                key={item.name}
                to={item.path}
                end={item.path === '/admin'}
                onClick={() => setSidebarOpen(false)}
                className={({ isActive }) =>
                  `flex items-center gap-3 py-3 px-4 rounded-lg text-xs font-semibold uppercase tracking-wider transition-all ${
                    isActive 
                      ? 'bg-primary text-white shadow-md border-l-4 border-accent' 
                      : 'text-white/60 hover:text-white hover:bg-white/5'
                  }`
                }
              >
                {item.icon}
                <span>{item.name}</span>
              </NavLink>
            ))}
          </nav>
        </div>

        {/* Sidebar Footer Actions */}
        <div className="p-4 border-t border-white/5 space-y-2">
          <Link
            to="/"
            className="flex items-center gap-3 py-2.5 px-4 rounded-lg text-xs font-medium text-white/50 hover:text-white transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Return to Website</span>
          </Link>
          <button
            onClick={handleLogout}
            className="w-full flex items-center gap-3 py-2.5 px-4 rounded-lg text-xs font-semibold uppercase tracking-wider text-red-400 hover:bg-red-950/20 hover:text-red-300 transition-colors"
          >
            <LogOut className="w-4 h-4" />
            <span>Secure Logout</span>
          </button>
        </div>
      </aside>

      {/* Main Content Area */}
      <main className="flex-1 min-w-0 p-6 sm:p-8 md:p-10 lg:h-screen lg:overflow-y-auto">
        {children}
      </main>

    </div>
  );
}
