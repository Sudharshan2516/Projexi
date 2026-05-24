import { Users, Search } from 'lucide-react';

export function FindClients() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold" style={{ color: '#ffffff' }}>Find Clients</h1>
        <p style={{ color: '#94a3b8' }}>Discover and connect with potential clients for your products.</p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="card p-6 flex flex-col items-center text-center gap-3">
          <div className="w-12 h-12 rounded-xl flex items-center justify-center" style={{ background: 'linear-gradient(135deg, rgba(236,72,153,0.3), rgba(124,58,237,0.2))' }}>
            <Users size={22} style={{ color: '#f472b6' }} />
          </div>
          <h3 className="font-semibold" style={{ color: '#ffffff' }}>Client Directory</h3>
          <p className="text-sm" style={{ color: '#94a3b8' }}>Browse entrepreneurs and investors looking for products like yours.</p>
        </div>
        <div className="card p-6 flex flex-col items-center text-center gap-3">
          <div className="w-12 h-12 rounded-xl flex items-center justify-center" style={{ background: 'linear-gradient(135deg, rgba(6,182,212,0.3), rgba(16,185,129,0.2))' }}>
            <Search size={22} style={{ color: '#67e8f9' }} />
          </div>
          <h3 className="font-semibold" style={{ color: '#ffffff' }}>Filters & Outreach</h3>
          <p className="text-sm" style={{ color: '#94a3b8' }}>Filter by industry, budget, and location to reach the right clients.</p>
        </div>
      </div>
    </div>
  );
}
