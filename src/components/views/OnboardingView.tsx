import { useState } from 'react';
import { Eye, EyeOff } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { INSTITUTION_GROUPS } from '../../data/seed';
import { BrandLogoMark, VerifiedBadge } from '../BrandMark';

export function OnboardingView() {
  const { signIn, registerStudent, showToast } = useApp();

  const [tab, setTab] = useState<'login' | 'register'>('login');
  const [loginEmail, setLoginEmail] = useState('');
  const [loginPass, setLoginPass] = useState('');
  const [showPass, setShowPass] = useState(false);

  const [fullName, setFullName] = useState('');
  const [regEmail, setRegEmail] = useState('');
  const [institution, setInstitution] = useState('');
  const [campusZone, setCampusZone] = useState('North Core');
  const [department, setDepartment] = useState('');
  const [regPass, setRegPass] = useState('');

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    signIn(loginEmail);
  };

  const handleRegister = (e: React.FormEvent) => {
    e.preventDefault();
    registerStudent({
      fullName,
      email: regEmail,
      institution,
      campusZone,
      department,
    });
  };

  return (
    <div className="min-h-screen bg-surface text-on-surface font-body flex flex-col justify-center py-gutter-xl px-page-margin">
      <main className="w-full max-w-md mx-auto flex flex-col gap-gutter-lg">
        {/* Brand Identity Header */}
        <header className="flex flex-col items-center text-center gap-gutter-sm">
          <BrandLogoMark size="lg" />
          <div className="flex items-center gap-gutter-xs flex-wrap justify-center">
            <h1 className="font-headline text-headline-lg text-on-surface">Uni Konet</h1>
            <VerifiedBadge />
          </div>
          <p className="font-body text-body-md text-text-secondary text-pretty">
            Sign in or verify your student account to buy, sell, and recover lost items safely on
            campus.
          </p>
        </header>

        {/* Auth Card */}
        <section
          className="bg-surface-card border border-outline-variant rounded-lg p-gutter-lg flex flex-col gap-gutter-lg"
          aria-label="Student authentication"
        >
          {/* Tab Switcher */}
          <div
            className="grid grid-cols-2 gap-gutter-xs p-1 rounded bg-surface-muted border border-outline-variant"
            role="tablist"
          >
            <button
              type="button"
              role="tab"
              aria-selected={tab === 'login'}
              onClick={() => setTab('login')}
              className={`min-h-[40px] rounded font-label text-label-lg cursor-pointer transition-colors duration-150 ${
                tab === 'login'
                  ? 'bg-primary text-on-primary'
                  : 'text-on-surface-muted hover:bg-surface-card'
              }`}
            >
              Student Login
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={tab === 'register'}
              onClick={() => setTab('register')}
              className={`min-h-[40px] rounded font-label text-label-lg cursor-pointer transition-colors duration-150 ${
                tab === 'register'
                  ? 'bg-primary text-on-primary'
                  : 'text-on-surface-muted hover:bg-surface-card'
              }`}
            >
              Register
            </button>
          </div>

          {/* Login Panel */}
          {tab === 'login' && (
            <form onSubmit={handleLogin} className="flex flex-col gap-gutter-md">
              <label className="flex flex-col gap-gutter-xs">
                <span className="font-label text-label-lg text-on-surface">
                  JOSTUM Email or Username
                </span>
                <input
                  type="text"
                  required
                  value={loginEmail}
                  onChange={(e) => setLoginEmail(e.target.value)}
                  placeholder="e.g. terhemba@jostum.edu.ng"
                  className="w-full min-h-[44px] px-gutter-md py-gutter-sm rounded border border-outline-variant bg-surface-card text-on-surface placeholder:text-text-secondary font-body text-body-md focus:border-primary focus:ring-1 focus:ring-primary focus:outline-none"
                />
              </label>

              <label className="flex flex-col gap-gutter-xs">
                <span className="font-label text-label-lg text-on-surface">Password</span>
                <div className="relative flex items-center">
                  <input
                    type={showPass ? 'text' : 'password'}
                    required
                    value={loginPass}
                    onChange={(e) => setLoginPass(e.target.value)}
                    placeholder="Enter your password"
                    autoComplete="current-password"
                    className="w-full min-h-[44px] pl-gutter-md pr-12 py-gutter-sm rounded border border-outline-variant bg-surface-card text-on-surface placeholder:text-text-secondary font-body text-body-md focus:border-primary focus:ring-1 focus:ring-primary focus:outline-none"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPass((v) => !v)}
                    aria-label={showPass ? 'Hide password' : 'Show password'}
                    className="absolute right-1 w-10 h-10 inline-flex items-center justify-center text-text-secondary hover:text-primary cursor-pointer"
                  >
                    {showPass ? (
                      <EyeOff className="w-5 h-5" aria-hidden="true" />
                    ) : (
                      <Eye className="w-5 h-5" aria-hidden="true" />
                    )}
                  </button>
                </div>
              </label>

              <div className="flex items-center justify-between text-body-sm">
                <label className="inline-flex items-center gap-2 text-on-surface cursor-pointer">
                  <input
                    type="checkbox"
                    defaultChecked
                    className="rounded border-outline-variant accent-primary"
                  />
                  <span>Keep me signed in</span>
                </label>
                <button
                  type="button"
                  onClick={() => showToast('Password reset link sent to your campus email')}
                  className="font-label text-label-sm text-primary hover:underline cursor-pointer bg-transparent border-0 p-0"
                >
                  Forgot password?
                </button>
              </div>

              <button
                type="submit"
                className="w-full min-h-[48px] rounded bg-primary text-on-primary hover:bg-primary-hover font-label text-label-lg cursor-pointer transition-colors duration-150"
              >
                Sign In to Uni Konet
              </button>
            </form>
          )}

          {/* Register Panel */}
          {tab === 'register' && (
            <form onSubmit={handleRegister} className="flex flex-col gap-gutter-md">
              <label className="flex flex-col gap-gutter-xs">
                <span className="font-label text-label-lg text-on-surface">Full Name</span>
                <input
                  type="text"
                  required
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  placeholder="As on your student ID card"
                  className="w-full min-h-[44px] px-gutter-md py-gutter-sm rounded border border-outline-variant bg-surface-card text-on-surface placeholder:text-text-secondary font-body text-body-md focus:border-primary focus:ring-1 focus:ring-primary focus:outline-none"
                />
              </label>

              <label className="flex flex-col gap-gutter-xs">
                <span className="font-label text-label-lg text-on-surface">
                  Student Email or Username
                </span>
                <input
                  type="email"
                  required
                  value={regEmail}
                  onChange={(e) => setRegEmail(e.target.value)}
                  placeholder="name@university.edu.ng"
                  className="w-full min-h-[44px] px-gutter-md py-gutter-sm rounded border border-outline-variant bg-surface-card text-on-surface placeholder:text-text-secondary font-body text-body-md focus:border-primary focus:ring-1 focus:ring-primary focus:outline-none"
                />
              </label>

              <label className="flex flex-col gap-gutter-xs">
                <span className="font-label text-label-lg text-on-surface">
                  University / Polytechnic / College
                </span>
                <select
                  required
                  value={institution}
                  onChange={(e) => setInstitution(e.target.value)}
                  className="w-full min-h-[44px] px-gutter-md rounded border border-outline-variant bg-surface-card text-on-surface font-body text-body-md focus:border-primary focus:ring-1 focus:ring-primary focus:outline-none"
                >
                  <option value="">Select your institution...</option>
                  {INSTITUTION_GROUPS.map((group) => (
                    <optgroup key={group.label} label={group.label}>
                      {group.options.map((opt) => (
                        <option key={opt.value} value={opt.label}>
                          {opt.label}
                        </option>
                      ))}
                    </optgroup>
                  ))}
                </select>
              </label>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-sm">
                <label className="flex flex-col gap-gutter-xs">
                  <span className="font-label text-label-lg text-on-surface">Campus Zone</span>
                  <select
                    value={campusZone}
                    onChange={(e) => setCampusZone(e.target.value)}
                    className="w-full min-h-[44px] px-gutter-md rounded border border-outline-variant bg-surface-card text-on-surface font-body text-body-md focus:border-primary focus:ring-1 focus:ring-primary focus:outline-none"
                  >
                    <option value="North Core">North Core</option>
                    <option value="South Core">South Core</option>
                    <option value="Hostels">Hostels</option>
                  </select>
                </label>

                <label className="flex flex-col gap-gutter-xs">
                  <span className="font-label text-label-lg text-on-surface">Department</span>
                  <input
                    type="text"
                    required
                    value={department}
                    onChange={(e) => setDepartment(e.target.value)}
                    placeholder="e.g. Computer Sci."
                    className="w-full min-h-[44px] px-gutter-md py-gutter-sm rounded border border-outline-variant bg-surface-card text-on-surface placeholder:text-text-secondary font-body text-body-md focus:border-primary focus:ring-1 focus:ring-primary focus:outline-none"
                  />
                </label>
              </div>

              <label className="flex flex-col gap-gutter-xs">
                <span className="font-label text-label-lg text-on-surface">Create Password</span>
                <input
                  type="password"
                  required
                  minLength={8}
                  value={regPass}
                  onChange={(e) => setRegPass(e.target.value)}
                  placeholder="Minimum 8 characters"
                  autoComplete="new-password"
                  className="w-full min-h-[44px] px-gutter-md py-gutter-sm rounded border border-outline-variant bg-surface-card text-on-surface placeholder:text-text-secondary font-body text-body-md focus:border-primary focus:ring-1 focus:ring-primary focus:outline-none"
                />
              </label>

              <button
                type="submit"
                className="w-full min-h-[48px] rounded bg-primary text-on-primary hover:bg-primary-hover font-label text-label-lg cursor-pointer transition-colors duration-150"
              >
                Create Verified Student Account
              </button>
            </form>
          )}
        </section>
      </main>
    </div>
  );
}
