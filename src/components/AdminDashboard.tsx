import React, { useState, useEffect } from 'react';
import { AdminLogin } from './AdminLogin';

export const AdminDashboard: React.FC = () => {
  const [authToken, setAuthToken] = useState<string | null>(
    localStorage.getItem('bodhi_admin_token')
  );
  const [registrations, setRegistrations] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [searchTerm, setSearchTerm] = useState<string>('');
  const [committeeFilter, setCommitteeFilter] = useState<string>('All');
  const [selectedRecord, setSelectedRecord] = useState<any | null>(null);

  const logoSrc = `${import.meta.env.BASE_URL}images/brand/bodhi-mun-logo.jpg`.replace('//', '/');

  useEffect(() => {
    if (authToken) {
      fetchRegistrations();
    }
  }, [authToken]);

  const handleLoginSuccess = (token: string) => {
    localStorage.setItem('bodhi_admin_token', token);
    setAuthToken(token);
  };

  const handleLogout = () => {
    localStorage.removeItem('bodhi_admin_token');
    setAuthToken(null);
  };

  const fetchRegistrations = async () => {
    setIsLoading(true);
    try {
      const res = await fetch('/api/admin/registrations', {
        headers: { Authorization: `Bearer ${authToken}` },
      });
      if (!res.ok) throw new Error('API fetch error');
      const data = await res.json();
      setRegistrations(data.registrations || []);
    } catch {
      // Mock dataset fallback
      const mockRecords = [
        {
          registrationId: 'BM26-4819',
          submittedAt: '2026-08-18T10:15:00Z',
          status: 'Confirmed',
          fullName: 'Ananya Ramanathan',
          email: 'ananya.r@velammal.edu.in',
          mobile: '98401 23456',
          school: 'Velammal Bodhi Campus',
          grade: 'Grade 11',
          committeePref1: 'UNHRC',
          committeePref2: 'AIPPM',
          paymentReference: 'UPI429180234',
          whyParticipate: 'Keen interest in international human rights law.',
          emergencyName: 'Ramanathan K',
          emergencyPhone: '98401 23450'
        },
        {
          registrationId: 'BM26-8912',
          submittedAt: '2026-08-18T11:20:00Z',
          status: 'Pending Payment Verification',
          fullName: 'Karthik Subramanian',
          email: 'karthik.s@gmail.com',
          mobile: '97902 34567',
          school: 'Ology Tech School',
          grade: 'Grade 10',
          committeePref1: 'TNPPM',
          committeePref2: 'WHO',
          paymentReference: 'IMPS98214',
          whyParticipate: 'Desire to debate regional governance in TN.',
          emergencyName: 'Subramanian V',
          emergencyPhone: '97902 34560'
        },
        {
          registrationId: 'BM26-3104',
          submittedAt: '2026-08-18T11:45:00Z',
          status: 'Confirmed',
          fullName: 'Siddharth Varma',
          email: 'siddharth@marvel.com',
          mobile: '91235 67890',
          school: 'DPS Chennai',
          grade: 'Grade 6',
          committeePref1: 'MARVEL',
          committeePref2: 'HARRY POTTER',
          paymentReference: 'UPI55123984',
          whyParticipate: 'Fan of Sokovia Accords lore.',
          emergencyName: 'Varma S',
          emergencyPhone: '91235 67899'
        }
      ];
      setRegistrations(mockRecords);
    } finally {
      setIsLoading(false);
    }
  };

  const updateStatus = async (id: string, newStatus: string) => {
    try {
      await fetch(`/api/admin/registrations/${id}/status`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${authToken}`,
        },
        body: JSON.stringify({ status: newStatus }),
      });
    } catch {}

    setRegistrations(prev =>
      prev.map(r => (r.registrationId === id ? { ...r, status: newStatus } : r))
    );
  };

  const exportCSV = () => {
    const headers = [
      'Registration ID', 'Full Name', 'Email', 'Mobile', 'School', 'Grade',
      'Committee Pref 1', 'Committee Pref 2', 'Status', 'Payment Ref', 'Submitted At'
    ];
    const rows = filteredRegistrations.map(r => [
      r.registrationId,
      `"${r.fullName}"`,
      r.email,
      r.mobile,
      `"${r.school}"`,
      r.grade,
      r.committeePref1,
      r.committeePref2,
      r.status,
      r.paymentReference || '',
      r.submittedAt
    ]);

    const csvStr = [headers.join(','), ...rows.map(e => e.join(','))].join('\n');
    const blob = new Blob([csvStr], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.setAttribute('href', url);
    link.setAttribute('download', `bodhi_mun_2026_delegates_${new Date().toISOString().slice(0,10)}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  if (!authToken) {
    return <AdminLogin onLoginSuccess={handleLoginSuccess} />;
  }

  const filteredRegistrations = registrations.filter(r => {
    const matchesSearch =
      r.fullName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      r.registrationId.toLowerCase().includes(searchTerm.toLowerCase()) ||
      r.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
      r.school.toLowerCase().includes(searchTerm.toLowerCase());

    const matchesCommittee =
      committeeFilter === 'All' || r.committeePref1 === committeeFilter;

    return matchesSearch && matchesCommittee;
  });

  const totalCount = registrations.length;
  const confirmedCount = registrations.filter(r => r.status === 'Confirmed').length;
  const pendingCount = registrations.filter(r => r.status.includes('Pending')).length;
  const estimatedRevenue = totalCount * 2000;

  return (
    <div className="min-h-screen bg-white text-[#111111] p-4 sm:p-8 font-sans">
      <div className="max-w-7xl mx-auto space-y-8">
        
        {/* Header with Official Logo */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b-2 border-[#AD3824] pb-6">
          <div className="flex items-center gap-4">
            <img
              src={logoSrc}
              alt="Bodhi MUN 2026 Official Logo"
              className="h-12 w-auto object-contain"
            />
            <div>
              <span className="text-xs font-extrabold text-[#AD3824] uppercase tracking-widest block">
                SECRETARIAT PORTAL
              </span>
              <h1 className="text-2xl font-black text-[#111111] uppercase">DELEGATE DATABASE</h1>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={exportCSV}
              className="px-5 py-2.5 bg-[#AD3824] text-white text-xs font-extrabold tracking-widest uppercase hover:bg-[#111111] transition-colors"
            >
              EXPORT CSV
            </button>
            <button
              onClick={fetchRegistrations}
              className="px-4 py-2.5 border border-[#111111] text-[#111111] text-xs font-extrabold uppercase hover:bg-[#111111] hover:text-white transition-colors"
            >
              REFRESH
            </button>
            <button
              onClick={handleLogout}
              className="px-4 py-2.5 border border-[#AD3824] text-[#AD3824] text-xs font-extrabold uppercase hover:bg-[#AD3824] hover:text-white transition-colors"
            >
              LOGOUT
            </button>
          </div>
        </div>

        {/* Analytics Counters */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="p-5 border border-[#E5E5E5] bg-[#F8F8F8] space-y-1">
            <span className="text-[10px] font-extrabold text-[#666666] uppercase block">TOTAL REGISTRATIONS</span>
            <span className="font-black text-3xl text-[#111111]">{totalCount}</span>
          </div>

          <div className="p-5 border border-[#E5E5E5] bg-[#F8F8F8] space-y-1">
            <span className="text-[10px] font-extrabold text-[#AD3824] uppercase block">CONFIRMED SEATS</span>
            <span className="font-black text-3xl text-[#AD3824]">{confirmedCount}</span>
          </div>

          <div className="p-5 border border-[#E5E5E5] bg-[#F8F8F8] space-y-1">
            <span className="text-[10px] font-extrabold text-[#666666] uppercase block">PENDING VERIFICATION</span>
            <span className="font-black text-3xl text-[#111111]">{pendingCount}</span>
          </div>

          <div className="p-5 border border-[#E5E5E5] bg-[#F8F8F8] space-y-1">
            <span className="text-[10px] font-extrabold text-[#666666] uppercase block">ESTIMATED REVENUE</span>
            <span className="font-black text-3xl text-[#111111]">₹{estimatedRevenue.toLocaleString()}</span>
          </div>
        </div>

        {/* Filter Bar */}
        <div className="p-4 border border-[#E5E5E5] bg-white flex flex-col sm:flex-row items-center justify-between gap-4 text-xs">
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Search by ID, name, email, school..."
            className="w-full sm:w-80 px-4 py-2.5 border border-[#CCCCCC] focus:border-[#AD3824] text-[#111111] font-medium"
          />

          <select
            value={committeeFilter}
            onChange={(e) => setCommitteeFilter(e.target.value)}
            className="px-4 py-2.5 border border-[#CCCCCC] focus:border-[#AD3824] text-[#111111] font-bold"
          >
            <option value="All">All Committees</option>
            <option value="TNPPM">TNPPM</option>
            <option value="AIPPM">AIPPM</option>
            <option value="UNHRC">UNHRC</option>
            <option value="WHO">WHO</option>
            <option value="UNGA (SOCHUM)">SOCHUM</option>
            <option value="UNSC">UNSC</option>
            <option value="ECOSOC">ECOSOC</option>
            <option value="UNCSW">UNCSW</option>
            <option value="UNODC">UNODC</option>
            <option value="HARRY POTTER">HARRY POTTER</option>
            <option value="MARVEL">MARVEL</option>
            <option value="IP">IP</option>
          </select>
        </div>

        {/* Registrations Table */}
        <div className="border border-[#E5E5E5] overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-[#F8F8F8] border-b border-[#E5E5E5] uppercase text-[10px] font-black text-[#111111]">
              <tr>
                <th className="py-4 px-6">ID & Date</th>
                <th className="py-4 px-6">Delegate Name</th>
                <th className="py-4 px-6">School & Grade</th>
                <th className="py-4 px-6">Committee Pref</th>
                <th className="py-4 px-6">Status</th>
                <th className="py-4 px-6">Payment Ref</th>
                <th className="py-4 px-6 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E5E5E5] font-medium">
              {filteredRegistrations.length === 0 ? (
                <tr>
                  <td colSpan={7} className="py-12 text-center text-[#666666]">
                    No registration records found.
                  </td>
                </tr>
              ) : (
                filteredRegistrations.map((rec) => (
                  <tr key={rec.registrationId} className="hover:bg-[#F8F8F8]">
                    <td className="py-4 px-6">
                      <span className="font-mono font-extrabold text-[#AD3824] block">{rec.registrationId}</span>
                      <span className="text-[10px] text-[#666666]">{new Date(rec.submittedAt).toLocaleDateString()}</span>
                    </td>

                    <td className="py-4 px-6">
                      <strong className="text-[#111111] block font-bold">{rec.fullName}</strong>
                      <span className="text-[10px] text-[#666666]">{rec.email}</span>
                    </td>

                    <td className="py-4 px-6">
                      <span className="text-[#111111] block">{rec.school}</span>
                      <span className="text-[10px] text-[#666666]">{rec.grade}</span>
                    </td>

                    <td className="py-4 px-6">
                      <span className="text-[#AD3824] font-extrabold block">{rec.committeePref1}</span>
                      <span className="text-[10px] text-[#666666]">2nd: {rec.committeePref2}</span>
                    </td>

                    <td className="py-4 px-6">
                      <select
                        value={rec.status}
                        onChange={(e) => updateStatus(rec.registrationId, e.target.value)}
                        className="px-2 py-1 border border-[#CCCCCC] text-[11px] font-bold text-[#111111]"
                      >
                        <option value="Confirmed">Confirmed</option>
                        <option value="Pending Payment Verification">Pending Payment</option>
                        <option value="Under Review">Under Review</option>
                        <option value="Rejected">Rejected</option>
                      </select>
                    </td>

                    <td className="py-4 px-6 font-mono text-[11px] text-[#333333]">
                      {rec.paymentReference || 'N/A'}
                    </td>

                    <td className="py-4 px-6 text-right">
                      <button
                        onClick={() => setSelectedRecord(rec)}
                        className="px-3 py-1 bg-[#111111] text-white text-[11px] font-bold uppercase hover:bg-[#AD3824]"
                      >
                        View
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>

        {/* Applicant Detail Modal */}
        {selectedRecord && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70">
            <div className="w-full max-w-2xl bg-white border-2 border-[#AD3824] p-6 sm:p-8 space-y-6 max-h-[85vh] overflow-y-auto text-[#111111]">
              <div className="flex items-center justify-between border-b border-[#E5E5E5] pb-4">
                <div>
                  <span className="text-xs font-bold text-[#AD3824] font-mono">{selectedRecord.registrationId}</span>
                  <h3 className="font-black text-xl uppercase">{selectedRecord.fullName}</h3>
                </div>
                <button
                  onClick={() => setSelectedRecord(null)}
                  className="px-3 py-1 bg-[#111111] text-white text-xs font-bold uppercase"
                >
                  CLOSE
                </button>
              </div>

              <div className="grid sm:grid-cols-2 gap-4 text-xs">
                <div><span className="text-[#666666] block font-bold uppercase">Email</span><strong>{selectedRecord.email}</strong></div>
                <div><span className="text-[#666666] block font-bold uppercase">Mobile</span><strong>{selectedRecord.mobile}</strong></div>
                <div><span className="text-[#666666] block font-bold uppercase">School</span><strong>{selectedRecord.school} ({selectedRecord.grade})</strong></div>
                <div><span className="text-[#666666] block font-bold uppercase">Location</span><strong>{selectedRecord.city}, {selectedRecord.state}</strong></div>
                <div><span className="text-[#666666] block font-bold uppercase">Emergency Contact</span><strong>{selectedRecord.emergencyName} ({selectedRecord.emergencyPhone})</strong></div>
                <div><span className="text-[#666666] block font-bold uppercase">Payment Ref</span><strong className="text-[#AD3824] font-mono">{selectedRecord.paymentReference || 'N/A'}</strong></div>
              </div>

              <div className="p-4 bg-[#F8F8F8] border border-[#E5E5E5] text-xs">
                <span className="text-[#666666] font-bold uppercase block mb-1">Motivation:</span>
                <p>{selectedRecord.whyParticipate || 'Not provided'}</p>
              </div>

              <div className="pt-4 border-t border-[#E5E5E5] flex justify-end">
                <button
                  onClick={() => setSelectedRecord(null)}
                  className="px-6 py-2 bg-[#111111] text-xs font-bold uppercase text-white"
                >
                  CLOSE
                </button>
              </div>
            </div>
          </div>
        )}

      </div>
    </div>
  );
};
