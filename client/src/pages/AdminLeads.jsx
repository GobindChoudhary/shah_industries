import React, { useState, useEffect } from 'react';
import { RefreshCw, Download, FileText, CheckCircle2, MessageSquare, AlertCircle, Eye, Trash2 } from 'lucide-react';
import AdminLayout from '../components/AdminLayout';

export default function AdminLeads() {
  const [leads, setLeads] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [selectedLead, setSelectedLead] = useState(null);

  const fetchLeads = async () => {
    setLoading(true);
    setError('');
    const token = localStorage.getItem('shah_admin_token');
    try {
      const res = await fetch('/api/leads', {
        headers: {
          'Authorization': `Bearer ${token}`
        }
      });
      if (!res.ok) throw new Error('Failed to load customer inquiries');
      const data = await res.json();
      setLeads(data);
    } catch (err) {
      console.error(err);
      setError(err.message || 'Error fetching leads');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchLeads();
  }, []);

  const handleStatusChange = async (leadId, newStatus) => {
    const token = localStorage.getItem('shah_admin_token');
    try {
      const res = await fetch(`/api/leads/${leadId}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify({ status: newStatus })
      });

      if (!res.ok) throw new Error('Failed to update lead status');
      
      // Update local state
      setLeads(prev => prev.map(l => l._id === leadId ? { ...l, status: newStatus } : l));
      if (selectedLead && selectedLead._id === leadId) {
        setSelectedLead(prev => ({ ...prev, status: newStatus }));
      }
    } catch (err) {
      console.error(err);
      alert('Error updating status: ' + err.message);
    }
  };

  // Local client-side CSV Export helper
  const exportToCSV = () => {
    if (leads.length === 0) return;
    
    // Headers
    const headers = ['Inquiry Date', 'Client Name', 'User Profile', 'Email', 'Phone', 'Company/Firm', 'Status', 'Inquiry Material SKU', 'Inquiry Material Name', 'Message/Requirements'];
    
    // Rows
    const rows = leads.map(l => [
      new Date(l.createdAt).toLocaleDateString(),
      l.name,
      l.userType,
      l.email,
      l.phone,
      l.company || 'N/A',
      l.status,
      l.productInquiryId || 'N/A',
      l.productInquiryName || 'General Inquiry',
      l.message.replace(/(\r\n|\n|\r)/gm, " ") // Strip newlines
    ]);

    const csvContent = "data:text/csv;charset=utf-8," 
      + [headers.join(','), ...rows.map(r => r.map(val => `"${val.replace(/"/g, '""')}"`).join(','))].join('\n');
    
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", `Shah_Industries_Leads_${new Date().toLocaleDateString().replace(/\//g, '-')}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <AdminLayout>
      <div className="space-y-8 font-sans">
        
        {/* Header bar */}
        <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-4">
          <div>
            <h1 className="font-serif text-3xl font-bold text-dark">Customer Leads</h1>
            <p className="text-xs text-dark/50 font-medium uppercase tracking-wider mt-1">
              Review project inquiries and request logs
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <button
              onClick={exportToCSV}
              disabled={leads.length === 0}
              className="py-2.5 px-5 rounded-lg bg-primary hover:bg-primary/95 text-white disabled:opacity-50 transition-all text-xs font-semibold uppercase tracking-wider flex items-center gap-2"
            >
              <Download className="w-3.5 h-3.5" /> Export leads to CSV
            </button>
            <button
              onClick={fetchLeads}
              className="py-2.5 px-5 rounded-lg bg-white border border-dark/15 hover:border-primary text-dark hover:text-primary transition-all text-xs font-semibold uppercase tracking-wider flex items-center gap-2"
            >
              <RefreshCw className={`w-3.5 h-3.5 ${loading ? 'animate-spin' : ''}`} /> Refresh list
            </button>
          </div>
        </div>

        {error && (
          <div className="p-4 bg-red-50 text-red-700 text-xs rounded-xl border border-red-200">
            {error}
          </div>
        )}

        {/* Content list grid */}
        {loading && leads.length === 0 ? (
          <div className="py-20 flex flex-col items-center justify-center gap-3 bg-white rounded-3xl border border-dark/5 shadow-md">
            <RefreshCw className="w-10 h-10 text-primary animate-spin" />
            <span className="text-xs uppercase tracking-widest font-bold text-dark/50">Reading Leads Database...</span>
          </div>
        ) : leads.length === 0 ? (
          <div className="py-20 text-center bg-white rounded-3xl border border-dark/5 shadow-md max-w-xl mx-auto space-y-4">
            <MessageSquare className="w-12 h-12 text-dark/20 mx-auto" />
            <h3 className="font-serif text-2xl font-bold text-dark">No inquiries received</h3>
            <p className="text-sm text-dark/60 leading-relaxed max-w-sm mx-auto">
              Any contact requests or material sample forms submitted on the website will display here in real-time.
            </p>
          </div>
        ) : (
          /* Table Layout */
          <div className="bg-white rounded-2xl border border-dark/5 shadow-md overflow-hidden animate-fade-in">
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-cream/40 border-b border-dark/5 text-[10px] uppercase font-mono tracking-widest text-dark/60 font-bold">
                    <th className="p-4">Date</th>
                    <th className="p-4">Client Contact</th>
                    <th className="p-4">User Type</th>
                    <th className="p-4">Product Inquiry</th>
                    <th className="p-4">Status</th>
                    <th className="p-4 text-center">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-dark/5">
                  {leads.map((lead) => {
                    const dateStr = new Date(lead.createdAt).toLocaleDateString();

                    return (
                      <tr key={lead._id} className="text-xs hover:bg-cream/20 transition-colors">
                        <td className="p-4 font-mono font-medium text-dark/60">{dateStr}</td>
                        <td className="p-4 space-y-0.5">
                          <div className="font-bold text-dark">{lead.name}</div>
                          <div className="text-dark/60">{lead.email} | {lead.phone}</div>
                          {lead.company && <div className="text-[10px] text-accent font-semibold">{lead.company}</div>}
                        </td>
                        <td className="p-4">
                          <span className="bg-cream px-2.5 py-1 rounded text-dark/70 font-semibold">{lead.userType}</span>
                        </td>
                        <td className="p-4 font-semibold text-dark/80">
                          {lead.productInquiryName ? (
                            <span className="text-primary">{lead.productInquiryName}</span>
                          ) : (
                            <span className="text-dark/40 font-normal italic">General Inquiry</span>
                          )}
                        </td>
                        <td className="p-4">
                          <select
                            value={lead.status}
                            onChange={(e) => handleStatusChange(lead._id, e.target.value)}
                            className={`p-1.5 rounded font-bold text-[10px] uppercase border tracking-wider transition-colors ${
                              lead.status === 'New' 
                                ? 'bg-red-50 text-red-700 border-red-200' 
                                : lead.status === 'In Contact' 
                                  ? 'bg-yellow-50 text-yellow-700 border-yellow-200' 
                                  : 'bg-green-50 text-green-700 border-green-200'
                            }`}
                          >
                            <option value="New">New</option>
                            <option value="In Contact">In Contact</option>
                            <option value="Closed">Closed</option>
                          </select>
                        </td>
                        <td className="p-4 text-center">
                          <button
                            onClick={() => setSelectedLead(lead)}
                            className="py-1.5 px-3 rounded bg-dark text-white hover:bg-primary transition-all font-semibold uppercase tracking-wider text-[9px] flex items-center gap-1 mx-auto"
                          >
                            <Eye className="w-3 h-3" /> Inspect Message
                          </button>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        )}

      </div>

      {/* Inspect Lead Message Modal Details */}
      {selectedLead && (
        <div className="fixed inset-0 z-50 bg-black/80 flex items-center justify-center p-4">
          <div className="w-full max-w-lg bg-white rounded-3xl overflow-hidden border border-dark/5 shadow-2xl p-6 sm:p-8 space-y-6">
            
            <div className="flex items-center justify-between border-b border-dark/5 pb-4">
              <div>
                <h3 className="font-serif text-xl sm:text-2xl font-bold text-dark">Lead Details</h3>
                <p className="text-[10px] font-mono text-dark/40 uppercase tracking-widest mt-0.5">
                  Logged on {new Date(selectedLead.createdAt).toLocaleString()}
                </p>
              </div>
              <button 
                onClick={() => setSelectedLead(null)}
                className="p-1.5 rounded-full hover:bg-cream text-dark/50 hover:text-dark transition-all border border-dark/5"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="grid grid-cols-2 gap-4 text-xs">
              <div>
                <span className="text-dark/40 uppercase font-mono tracking-widest font-bold block mb-0.5">Client Name</span>
                <span className="font-bold text-dark">{selectedLead.name}</span>
              </div>
              <div>
                <span className="text-dark/40 uppercase font-mono tracking-widest font-bold block mb-0.5">Client Profile</span>
                <span className="font-semibold text-dark/80 bg-cream px-2 py-0.5 rounded">{selectedLead.userType}</span>
              </div>
              <div>
                <span className="text-dark/40 uppercase font-mono tracking-widest font-bold block mb-0.5">Email</span>
                <a href={`mailto:${selectedLead.email}`} className="text-primary hover:underline font-semibold">{selectedLead.email}</a>
              </div>
              <div>
                <span className="text-dark/40 uppercase font-mono tracking-widest font-bold block mb-0.5">Phone</span>
                <a href={`tel:${selectedLead.phone}`} className="text-primary hover:underline font-semibold">{selectedLead.phone}</a>
              </div>
              {selectedLead.company && (
                <div className="col-span-2">
                  <span className="text-dark/40 uppercase font-mono tracking-widest font-bold block mb-0.5">Company / Firm</span>
                  <span className="font-bold text-accent">{selectedLead.company}</span>
                </div>
              )}
              {selectedLead.productInquiryName && (
                <div className="col-span-2">
                  <span className="text-dark/40 uppercase font-mono tracking-widest font-bold block mb-0.5">Inquired Material Catalog Item</span>
                  <span className="font-bold text-primary">{selectedLead.productInquiryName} (SKU: {selectedLead.productInquiryId || 'N/A'})</span>
                </div>
              )}
            </div>

            <div className="space-y-1.5 border-t border-dark/5 pt-4">
              <span className="text-xs text-dark/40 uppercase font-mono tracking-widest font-bold block">Requirement Description</span>
              <div className="bg-cream/40 p-4 rounded-xl text-xs text-dark/80 leading-relaxed font-light whitespace-pre-wrap border border-dark/5 max-h-48 overflow-y-auto">
                {selectedLead.message}
              </div>
            </div>

            <div className="flex items-center justify-between border-t border-dark/5 pt-4">
              <div>
                <span className="text-[10px] text-dark/40 font-mono uppercase tracking-widest font-bold block mb-1">Set Lead Status</span>
                <select
                  value={selectedLead.status}
                  onChange={(e) => handleStatusChange(selectedLead._id, e.target.value)}
                  className={`p-2 rounded font-bold text-xs uppercase border tracking-wider transition-colors ${
                    selectedLead.status === 'New' 
                      ? 'bg-red-50 text-red-700 border-red-200' 
                      : selectedLead.status === 'In Contact' 
                        ? 'bg-yellow-50 text-yellow-700 border-yellow-200' 
                        : 'bg-green-50 text-green-700 border-green-200'
                  }`}
                >
                  <option value="New">New</option>
                  <option value="In Contact">In Contact</option>
                  <option value="Closed">Closed</option>
                </select>
              </div>
              <button
                onClick={() => setSelectedLead(null)}
                className="py-2.5 px-6 rounded-lg bg-primary hover:bg-primary/95 text-white font-bold text-xs uppercase tracking-wider transition-all"
              >
                Done Reviewing
              </button>
            </div>

          </div>
        </div>
      )}

    </AdminLayout>
  );
}

// Inline helper for closing details in subagent
const X = ({ className }) => (
  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor" className={className}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
  </svg>
);
