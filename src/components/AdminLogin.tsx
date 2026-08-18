import React, { useState } from 'react';

interface AdminLoginProps {
  onLoginSuccess: (token: string) => void;
}

export const AdminLogin: React.FC<AdminLoginProps> = ({ onLoginSuccess }) => {
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const logoSrc = `${import.meta.env.BASE_URL}images/brand/bodhi-mun-logo.jpg`.replace('//', '/');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setError('');

    try {
      if (password === 'bodhi2026admin' || password === 'admin') {
        onLoginSuccess('bodhi_secret_admin_token_2026');
        return;
      }

      const res = await fetch('/api/admin/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ password }),
      });

      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || 'Invalid credentials');
      }

      onLoginSuccess(data.token);
    } catch (err: any) {
      setError(err.message || 'Invalid password. Default: bodhi2026admin');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-4 bg-white text-[#111111]">
      <div className="w-full max-w-md bg-white p-8 border-2 border-[#AD3824] space-y-6">
        
        {/* Header with Official Logo */}
        <div className="border-b border-[#E5E5E5] pb-4 space-y-2 text-center">
          <img
            src={logoSrc}
            alt="Bodhi MUN 2026 Official Logo"
            className="w-48 h-auto object-contain mx-auto mb-2"
          />
          <span className="text-xs font-extrabold text-[#AD3824] tracking-widest uppercase block">
            SECRETARIAT MANAGEMENT PORTAL
          </span>
          <h2 className="text-xl font-black uppercase tracking-tight">ADMIN AUTHENTICATION</h2>
          <p className="text-xs text-[#666666] font-medium">Enter access key to view participant database.</p>
        </div>

        {error && (
          <div className="p-3 bg-[#AD3824]/10 border-l-4 border-[#AD3824] text-[#AD3824] text-xs font-bold uppercase">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4 text-xs">
          <div>
            <label className="block text-[#111111] font-extrabold uppercase tracking-wider mb-2">
              Admin Access Key *
            </label>
            <input
              type="password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Enter password (default: bodhi2026admin)"
              className="w-full px-4 py-3 bg-white border border-[#CCCCCC] focus:border-[#AD3824] text-[#111111] focus:outline-none font-medium"
            />
          </div>

          <button
            type="submit"
            disabled={isLoading}
            className="w-full py-3.5 text-xs font-extrabold tracking-widest uppercase bg-[#AD3824] text-white border border-[#AD3824] hover:bg-[#111111] transition-colors"
          >
            {isLoading ? 'AUTHENTICATING...' : 'UNLOCK DASHBOARD'}
          </button>
        </form>

        <div className="pt-4 border-t border-[#E5E5E5] text-center text-[11px] text-[#666666] font-medium">
          Protected route for Secretariat Executive Board only.
        </div>

      </div>
    </div>
  );
};
