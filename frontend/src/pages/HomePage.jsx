import { Link } from 'react-router-dom';
import {
  ArrowRight,
  BarChart3,
  CreditCard,
  Layers,
  MapPin,
  QrCode,
  ShieldCheck,
  Sparkles,
} from 'lucide-react';
import HealthStatusCard from '../components/HealthStatusCard';
import { useAuth } from '../context/AuthContext';

const highlights = [
  {
    icon: MapPin,
    color: 'bg-indigo-50 text-indigo-600 ring-indigo-100',
    title: 'Live Map & Slot Discovery',
    detail:
      'Search parking hubs by city or name, compare hourly rates, and inspect real-time bay availability.',
  },
  {
    icon: Layers,
    color: 'bg-emerald-50 text-emerald-600 ring-emerald-100',
    title: 'Floor & Bay Filtering',
    detail:
      'Filter bays by status, floor level, and vehicle type including Standard, EV Charging, Accessible, and Compact.',
  },
  {
    icon: QrCode,
    color: 'bg-amber-50 text-amber-600 ring-amber-100',
    title: 'Instant QR Parking Pass',
    detail:
      'Reserve a time window, complete instant demo checkout, and receive a scannable QR pass for gate check-in.',
  },
  {
    icon: BarChart3,
    color: 'bg-sky-50 text-sky-600 ring-sky-100',
    title: 'Admin Analytics & Simulator',
    detail:
      'Monitor occupancy trends, simulate live parking sensor traffic, and forecast demand in the admin dashboard.',
  },
];

const steps = [
  {
    step: '01',
    icon: MapPin,
    title: 'Choose a Parking Hub',
    desc: 'Browse interactive map pins and pick an available bay by floor and type.',
  },
  {
    step: '02',
    icon: CreditCard,
    title: 'Reserve & Demo Pay',
    desc: 'Enter your vehicle number, select your time window, and confirm with 1-click sandbox payment.',
  },
  {
    step: '03',
    icon: QrCode,
    title: 'Check In with QR',
    desc: 'Show your generated QR pass at entry and exit for instant verification.',
  },
];

function HomePage() {
  const { isAuthenticated, isAdmin } = useAuth();

  return (
    <div className="space-y-10">
      {/* Hero Banner */}
      <section className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-slate-900 via-brand-900 to-indigo-950 p-6 text-white shadow-lg sm:p-10">
        <div className="pointer-events-none absolute -top-24 -right-24 h-72 w-72 rounded-full bg-indigo-500/20 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-24 -left-24 h-72 w-72 rounded-full bg-emerald-500/15 blur-3xl" />

        <div className="relative grid gap-8 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-7">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-3 py-1 text-xs font-semibold tracking-wide text-indigo-200 ring-1 ring-white/15">
              <Sparkles className="h-3.5 w-3.5 text-emerald-400" />
              Real-Time Smart Parking Platform
            </span>

            <h1 className="font-display mt-4 text-3xl font-extrabold tracking-tight text-white sm:text-4xl lg:text-5xl">
              Find, reserve, and manage parking effortlessly
            </h1>

            <p className="mt-4 max-w-2xl text-sm leading-relaxed text-slate-300 sm:text-base">
              ParkSmart is a full-stack Smart Parking Management System with live
              slot tracking, interactive maps, QR pass verification, sandbox
              payments, and an admin analytics dashboard.
            </p>

            <div className="mt-7 flex flex-wrap gap-3">
              <Link
                to="/locations"
                className="inline-flex items-center gap-2 rounded-xl bg-white px-5 py-2.5 text-sm font-semibold text-slate-900 shadow-sm transition hover:bg-indigo-50"
              >
                Browse Parking Locations
                <ArrowRight className="h-4 w-4" />
              </Link>

              {isAdmin ? (
                <Link
                  to="/admin/dashboard"
                  className="inline-flex items-center gap-2 rounded-xl bg-white/10 px-5 py-2.5 text-sm font-semibold text-white ring-1 ring-white/20 transition hover:bg-white/20"
                >
                  Open Admin Dashboard
                </Link>
              ) : !isAuthenticated ? (
                <Link
                  to="/login"
                  className="inline-flex items-center gap-2 rounded-xl bg-white/10 px-5 py-2.5 text-sm font-semibold text-white ring-1 ring-white/20 transition hover:bg-white/20"
                >
                  Sign In / Demo Access
                </Link>
              ) : (
                <Link
                  to="/bookings"
                  className="inline-flex items-center gap-2 rounded-xl bg-white/10 px-5 py-2.5 text-sm font-semibold text-white ring-1 ring-white/20 transition hover:bg-white/20"
                >
                  View My Bookings
                </Link>
              )}
            </div>
          </div>

          {/* Quick Demo Credentials Card */}
          <div className="lg:col-span-5">
            <div className="rounded-xl border border-white/15 bg-white/10 p-5 backdrop-blur-md">
              <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-emerald-300">
                <ShieldCheck className="h-4 w-4" />
                Quick Demo Accounts
              </div>
              <p className="mt-1.5 text-xs text-slate-300">
                Use these seeded credentials on the login page to test both driver
                booking and admin management flows:
              </p>

              <div className="mt-4 space-y-2.5 text-xs">
                <div className="rounded-lg bg-slate-950/50 p-3 ring-1 ring-white/10">
                  <div className="font-semibold text-white">Driver Account</div>
                  <div className="mt-0.5 font-mono text-slate-300">
                    driver@parksmart.local &middot; Driver@123
                  </div>
                </div>
                <div className="rounded-lg bg-slate-950/50 p-3 ring-1 ring-white/10">
                  <div className="font-semibold text-white">Admin Account</div>
                  <div className="mt-0.5 font-mono text-slate-300">
                    admin@parksmart.local &middot; Admin@123
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="font-display text-lg font-bold text-slate-900">
            How ParkSmart Works
          </h2>
          <span className="text-xs font-medium text-slate-500">
            3 simple steps
          </span>
        </div>
        <div className="grid gap-4 md:grid-cols-3">
          {steps.map(({ step, icon: Icon, title, desc }) => (
            <div
              key={step}
              className="relative rounded-xl border border-slate-200/80 bg-white p-5 shadow-2xs"
            >
              <div className="flex items-center justify-between">
                <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-brand-50 text-brand-600">
                  <Icon className="h-4.5 w-4.5" />
                </div>
                <span className="font-display text-2xl font-extrabold text-slate-200">
                  {step}
                </span>
              </div>
              <h3 className="mt-3 text-sm font-semibold text-slate-900">
                {title}
              </h3>
              <p className="mt-1 text-xs leading-relaxed text-slate-600">
                {desc}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Feature Highlights */}
      <section className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {highlights.map(({ icon: Icon, color, title, detail }) => (
          <div
            key={title}
            className="rounded-xl border border-slate-200/80 bg-white p-5 shadow-2xs transition duration-200 hover:-translate-y-0.5 hover:border-brand-200 hover:shadow-md"
          >
            <div
              className={`flex h-10 w-10 items-center justify-center rounded-xl ring-1 ${color}`}
            >
              <Icon className="h-5 w-5" />
            </div>
            <h2 className="mt-3.5 text-sm font-semibold text-slate-900">
              {title}
            </h2>
            <p className="mt-1.5 text-xs leading-relaxed text-slate-600">
              {detail}
            </p>
          </div>
        ))}
      </section>

      <HealthStatusCard />
    </div>
  );
}

export default HomePage;
