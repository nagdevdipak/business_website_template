import { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { NoticeBanner } from '../components/common/NoticeBanner';
import { Breadcrumbs } from '../components/layout/Breadcrumbs';
import { apiGet, apiPost, type AuthUser, type DashboardCounts } from '../lib/api';

type LoadState =
  | { status: 'loading' }
  | { status: 'ready'; user: AuthUser; counts: DashboardCounts }
  | { status: 'error'; message: string };

const COUNT_LABELS: { key: keyof DashboardCounts; label: string }[] = [
  { key: 'pages', label: 'Pages' },
  { key: 'blogs', label: 'Blogs' },
  { key: 'news', label: 'News Articles' },
  { key: 'books', label: 'Books' },
  { key: 'orders', label: 'Orders' },
  { key: 'events', label: 'Events / Webinars' },
  { key: 'coachingEnquiries', label: 'Coaching Enquiries' },
  { key: 'tourEnquiries', label: 'Tour Enquiries' },
  { key: 'contactEnquiries', label: 'Contact Enquiries' },
  { key: 'jobs', label: 'Job Openings' },
  { key: 'jobApplications', label: 'Job Applications' },
  { key: 'users', label: 'Users' },
];

export function AdminDashboardPage() {
  const navigate = useNavigate();
  const [state, setState] = useState<LoadState>({ status: 'loading' });

  useEffect(() => {
    const controller = new AbortController();
    Promise.all([
      apiGet<{ user: AuthUser }>('/auth/me', controller.signal),
      apiGet<{ counts: DashboardCounts }>('/admin/dashboard', controller.signal),
    ])
      .then(([meRes, dashRes]) => {
        setState({ status: 'ready', user: meRes.data.user, counts: dashRes.data.counts });
      })
      .catch((err: unknown) => {
        if (controller.signal.aborted) return;
        setState({
          status: 'error',
          message: err instanceof Error ? err.message : 'Unable to load admin dashboard.',
        });
      });

    return () => controller.abort();
  }, []);

  async function handleLogout() {
    await apiPost('/auth/logout').catch(() => undefined);
    navigate('/login');
  }

  return (
    <div>
      <section className="bg-executive-band border-b border-navy-800/80 py-12 text-white">
        <div className="mx-auto flex max-w-7xl flex-col gap-4 px-4 sm:flex-row sm:items-end sm:justify-between sm:px-6 lg:px-8">
          <div>
            <Breadcrumbs items={[{ label: 'Admin Dashboard' }]} />
            <h1 className="mt-4 text-3xl font-bold tracking-tight">Admin Dashboard</h1>
            <p className="mt-2 text-sm text-slate-300">
              Live database counts and protected administrative overview.
            </p>
          </div>
          {state.status === 'ready' && (
            <button
              type="button"
              onClick={handleLogout}
              className="min-h-10 w-fit rounded-lg border border-slate-400/70 px-4 py-2 text-sm font-semibold text-white transition-colors hover:border-gold-300 hover:bg-navy-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold-300"
            >
              Sign Out ({state.user.name})
            </button>
          )}
        </div>
      </section>

      <div className="mx-auto max-w-7xl space-y-8 px-4 py-12 sm:px-6 lg:px-8">
        {state.status === 'loading' && (
          <p className="text-sm text-slate-600">Loading administrator dashboard…</p>
        )}

        {state.status === 'error' && (
          <div className="space-y-4">
            <NoticeBanner variant="warning" title="Access restricted:">
              {state.message} Sign in with an administrator account to view dashboard data.
            </NoticeBanner>
            <Link
              to="/login"
              className="inline-flex min-h-10 items-center rounded-lg bg-navy-950 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-navy-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-navy-900"
            >
              Go to Sign In
            </Link>
          </div>
        )}

        {state.status === 'ready' && (
          <>
            <NoticeBanner title="Real database values only:">
              Every metric below is fetched directly from{' '}
              <code className="rounded bg-slate-100 px-1.5 py-0.5 text-xs font-medium text-navy-950">
                /api/v1/admin/dashboard
              </code>
              .
            </NoticeBanner>

            <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
              {COUNT_LABELS.map(({ key, label }) => (
                <div
                  key={key}
                  className="rounded-xl border border-slate-200 border-t-2 border-t-gold-400/70 bg-white p-5 shadow-2xs"
                >
                  <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                    {label}
                  </p>
                  <p className="mt-2 text-3xl font-bold text-navy-950">{state.counts[key]}</p>
                </div>
              ))}
            </div>
          </>
        )}
      </div>
    </div>
  );
}
