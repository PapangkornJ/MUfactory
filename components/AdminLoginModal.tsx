'use client';

import React, { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { Lock, X, User, Eye, EyeOff, LogIn } from 'lucide-react';
import { useStore } from '@/lib/store-context';

export function AdminLoginModal() {
  const router = useRouter();
  const { isAdminModalOpen, setIsAdminModalOpen, loginAdmin } = useStore();
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [showPass, setShowPass] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (new URLSearchParams(window.location.search).get('login') === '1') {
      setIsAdminModalOpen(true);
    }
  }, [setIsAdminModalOpen]);

  if (!isAdminModalOpen) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!username.trim() || !password.trim()) {
      setError('กรุณากรอกชื่อผู้ใช้และรหัสผ่านให้ครบถ้วน');
      return;
    }
    setError('');
    setLoading(true);
    const result = await loginAdmin(username, password);
    setLoading(false);
    if (!result.ok) {
      setError(result.error || 'เข้าสู่ระบบไม่สำเร็จ');
      return;
    }
    setPassword('');
    setIsAdminModalOpen(false);
    router.push('/admin/inventory');
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div
        className="absolute inset-0 bg-black/75 backdrop-blur-sm"
        onClick={() => setIsAdminModalOpen(false)}
      />
      <div className="relative w-full max-w-md bg-dark-surface-container border border-dark-outline-variant rounded-xl shadow-2xl overflow-hidden">
        <div className="flex items-center justify-between px-6 py-4 border-b border-dark-outline-variant bg-dark-surface-container-low">
          <div>
            <div className="text-[11px] font-display tracking-wider text-accent">
              MU-FAC BACK OFFICE
            </div>
            <h2 className="font-display text-lg font-bold text-dark-on-surface flex items-center gap-2 mt-0.5">
              <Lock className="w-4 h-4 text-dark-primary" />
              เข้าสู่ระบบหลังบ้าน
            </h2>
          </div>
          <button
            type="button"
            onClick={() => setIsAdminModalOpen(false)}
            className="p-1.5 text-dark-on-surface-variant hover:text-dark-on-surface"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          <div>
            <label className="block text-xs font-medium text-dark-on-surface-variant mb-1.5">
              ชื่อผู้ใช้ (Username)
            </label>
            <div className="relative">
              <User className="w-4 h-4 text-dark-on-surface-variant absolute left-3 top-3" />
              <input
                type="text"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                className="w-full h-10 pl-9 pr-3 rounded-lg bg-dark-surface border border-dark-outline-variant text-sm text-dark-on-surface focus:outline-none focus:border-dark-primary"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-medium text-dark-on-surface-variant mb-1.5">
              รหัสผ่าน (Password)
            </label>
            <div className="relative">
              <Lock className="w-4 h-4 text-dark-on-surface-variant absolute left-3 top-3" />
              <input
                type={showPass ? 'text' : 'password'}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full h-10 pl-9 pr-10 rounded-lg bg-dark-surface border border-dark-outline-variant text-sm text-dark-on-surface focus:outline-none focus:border-dark-primary"
              />
              <button
                type="button"
                onClick={() => setShowPass((v) => !v)}
                className="absolute right-3 top-3 text-dark-on-surface-variant hover:text-dark-on-surface"
              >
                {showPass ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
              </button>
            </div>
          </div>

          {error && <p className="text-xs text-dark-error">{error}</p>}

          <button
            type="submit"
            disabled={loading}
            className="disabled:opacity-60 w-full h-11 rounded-lg bg-dark-primary text-dark-on-primary font-display font-semibold text-sm flex items-center justify-center gap-2 hover:bg-red-700 transition-colors"
          >
            <LogIn className="w-4 h-4" />
            เข้าสู่ระบบหลังบ้าน
          </button>

        </form>
      </div>
    </div>
  );
}
