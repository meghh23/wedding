'use client';

import { useCallback, useEffect, useMemo, useState } from 'react';
import type { RsvpRecord, RsvpSummary } from '@/lib/db';

type Filter = 'all' | 'Yes' | 'No';
type SortDir = 'asc' | 'desc';

export default function AdminPage() {
  const [authed, setAuthed] = useState<boolean | null>(null);
  const [password, setPassword] = useState('');
  const [loginError, setLoginError] = useState('');
  const [records, setRecords] = useState<RsvpRecord[]>([]);
  const [summary, setSummary] = useState<RsvpSummary | null>(null);
  const [search, setSearch] = useState('');
  const [filter, setFilter] = useState<Filter>('all');
  const [sortDir, setSortDir] = useState<SortDir>('desc');
  const [loading, setLoading] = useState(false);

  const fetchData = useCallback(async () => {
    setLoading(true);
    try {
      const res = await fetch('/api/admin/rsvps');
      if (res.status === 401) {
        setAuthed(false);
        return;
      }
      const data = await res.json();
      setRecords(data.records);
      setSummary(data.summary);
      setAuthed(true);
    } catch {
      setAuthed(false);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchData();
  }, [fetchData]);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoginError('');
    const res = await fetch('/api/admin/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ password }),
    });
    if (!res.ok) {
      setLoginError('Invalid password');
      return;
    }
    await fetchData();
  };

  const handleLogout = async () => {
    await fetch('/api/admin/logout', { method: 'POST' });
    setAuthed(false);
    setRecords([]);
    setSummary(null);
  };

  const filtered = useMemo(() => {
    let list = [...records];
    if (filter !== 'all') list = list.filter((r) => r.status === filter);
    if (search.trim()) {
      const q = search.toLowerCase();
      list = list.filter((r) => r.name.toLowerCase().includes(q));
    }
    list.sort((a, b) => {
      const ta = new Date(a.timestamp).getTime();
      const tb = new Date(b.timestamp).getTime();
      return sortDir === 'desc' ? tb - ta : ta - tb;
    });
    return list;
  }, [records, filter, search, sortDir]);

  if (authed === null) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#0b0f1a] text-[#f5f1e8]">
        <p className="text-sm tracking-widest uppercase opacity-50">Loading…</p>
      </div>
    );
  }

  if (!authed) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#0b0f1a] px-6">
        <form onSubmit={handleLogin} className="w-full max-w-sm space-y-6">
          <h1 className="font-serif text-3xl text-[#d4af37]">Admin Access</h1>
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Enter password"
            className="w-full border-b border-[#d4af37]/30 bg-transparent py-3 text-[#f5f1e8] outline-none focus:border-[#d4af37]"
          />
          {loginError && <p className="text-sm text-red-400">{loginError}</p>}
          <button
            type="submit"
            className="w-full border border-[#d4af37]/50 py-3 text-sm tracking-[0.2em] uppercase text-[#d4af37] hover:bg-[#d4af37]/10"
          >
            Enter Dashboard
          </button>
        </form>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#0b0f1a] px-4 py-10 text-[#f5f1e8] sm:px-8">
      <div className="mx-auto max-w-6xl">
        <header className="mb-10 flex flex-wrap items-center justify-between gap-4">
          <h1 className="font-serif text-3xl text-[#d4af37]">RSVP Dashboard</h1>
          <div className="flex gap-3">
            <a
              href="/api/admin/rsvps?format=csv"
              className="border border-[#d4af37]/40 px-4 py-2 text-xs tracking-wider uppercase text-[#d4af37] hover:bg-[#d4af37]/10"
            >
              Export CSV
            </a>
            <button
              type="button"
              onClick={handleLogout}
              className="border border-[#f5f1e8]/20 px-4 py-2 text-xs tracking-wider uppercase opacity-70 hover:opacity-100"
            >
              Logout
            </button>
          </div>
        </header>

        {summary && (
          <div className="mb-8 grid grid-cols-2 gap-4 sm:grid-cols-4">
            {[
              { label: 'Total RSVPs', value: summary.totalRsvps },
              { label: 'Attending', value: summary.attending },
              { label: 'Not Attending', value: summary.notAttending },
              { label: 'Total Guests Expected', value: summary.totalGuestsExpected },
            ].map((item) => (
              <div key={item.label} className="rounded border border-[#d4af37]/20 bg-[#141b2d] p-4">
                <p className="text-xs uppercase tracking-wider text-[#f5f1e8]/50">{item.label}</p>
                <p className="mt-1 font-serif text-3xl text-[#d4af37]">{item.value}</p>
              </div>
            ))}
          </div>
        )}

        <div className="mb-6 flex flex-wrap gap-4">
          <input
            type="search"
            placeholder="Search guest by name…"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="flex-1 border-b border-[#d4af37]/30 bg-transparent py-2 text-sm outline-none focus:border-[#d4af37] min-w-[200px]"
          />
          <select
            value={filter}
            onChange={(e) => setFilter(e.target.value as Filter)}
            className="border border-[#d4af37]/30 bg-[#141b2d] px-3 py-2 text-sm"
          >
            <option value="all">All</option>
            <option value="Yes">Attending</option>
            <option value="No">Not Attending</option>
          </select>
          <button
            type="button"
            onClick={() => setSortDir((d) => (d === 'desc' ? 'asc' : 'desc'))}
            className="border border-[#d4af37]/30 px-4 py-2 text-xs uppercase tracking-wider text-[#d4af37]"
          >
            Sort by time {sortDir === 'desc' ? '↓' : '↑'}
          </button>
          <button
            type="button"
            onClick={fetchData}
            disabled={loading}
            className="border border-[#d4af37]/30 px-4 py-2 text-xs uppercase tracking-wider opacity-70 hover:opacity-100"
          >
            Refresh
          </button>
        </div>

        <div className="overflow-x-auto rounded border border-[#d4af37]/15">
          <table className="w-full min-w-[600px] text-left text-sm">
            <thead className="border-b border-[#d4af37]/20 bg-[#141b2d] text-xs uppercase tracking-wider text-[#f5f1e8]/50">
              <tr>
                <th className="px-4 py-3">Name</th>
                <th className="px-4 py-3">Guests</th>
                <th className="px-4 py-3">Attendance</th>
                <th className="px-4 py-3">Submission Time</th>
              </tr>
            </thead>
            <tbody>
              {filtered.length === 0 ? (
                <tr>
                  <td colSpan={4} className="px-4 py-8 text-center opacity-50">
                    No RSVPs yet
                  </td>
                </tr>
              ) : (
                filtered.map((r) => (
                  <tr key={r.id} className="border-b border-[#d4af37]/10 hover:bg-[#141b2d]/50">
                    <td className="px-4 py-3">{r.name}</td>
                    <td className="px-4 py-3">{r.guests}</td>
                    <td className="px-4 py-3">
                      <span
                        className={`inline-block rounded px-2 py-0.5 text-xs ${
                          r.status === 'Yes'
                            ? 'bg-green-900/40 text-green-300'
                            : 'bg-red-900/40 text-red-300'
                        }`}
                      >
                        {r.status}
                      </span>
                    </td>
                    <td className="px-4 py-3 opacity-70">
                      {new Date(r.timestamp).toLocaleString()}
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
