import { useState, type FormEvent } from 'react';
import { useNavigate } from 'react-router-dom';
import { Breadcrumbs } from '../components/layout/Breadcrumbs';
import { apiPost, type AuthUser } from '../lib/api';

export function LoginPage() {
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError(null);
    setSubmitting(true);
    try {
      const res = await apiPost<{ user: AuthUser }>('/auth/login', { email, password });
      if (res.data.user.role === 'admin') {
        navigate('/admin');
      } else {
        navigate('/');
      }
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : 'Unable to sign in.');
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div>
      <section className="bg-executive-band border-b border-navy-800/80 py-12 text-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Breadcrumbs items={[{ label: 'Sign In' }]} />
          <h1 className="mt-5 text-3xl font-bold tracking-tight">Account Sign In</h1>
          <p className="mt-2 max-w-2xl text-sm text-slate-300">
            Authorized staff and registered users can sign in with their credentials.
          </p>
        </div>
      </section>

      <div className="mx-auto max-w-md px-4 py-14 sm:px-6">
        <div className="rounded-xl border border-slate-200 border-t-2 border-t-gold-400 bg-white p-6 shadow-sm sm:p-8">
          <h2 className="text-xl font-bold text-navy-950">Sign in</h2>

          {error && (
            <div
              role="alert"
              className="mt-4 rounded-lg border border-red-200 border-l-4 border-l-red-600 bg-red-50 px-4 py-3 text-sm text-red-900"
            >
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="mt-6 space-y-5">
            <div>
              <label htmlFor="login-email" className="block text-sm font-medium text-slate-700">
                Email Address
              </label>
              <input
                id="login-email"
                type="email"
                autoComplete="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="mt-1.5 w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm text-slate-900 transition-colors focus:border-navy-900 focus:outline-2 focus:outline-navy-900"
              />
            </div>

            <div>
              <label htmlFor="login-password" className="block text-sm font-medium text-slate-700">
                Password
              </label>
              <input
                id="login-password"
                type="password"
                autoComplete="current-password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="mt-1.5 w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm text-slate-900 transition-colors focus:border-navy-900 focus:outline-2 focus:outline-navy-900"
              />
            </div>

            <button
              type="submit"
              disabled={submitting}
              className="min-h-11 w-full rounded-lg bg-navy-950 px-4 py-2.5 text-sm font-semibold text-white transition-colors duration-200 motion-reduce:transition-none hover:bg-navy-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-navy-900 disabled:opacity-60"
            >
              {submitting ? 'Signing in…' : 'Sign In'}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
