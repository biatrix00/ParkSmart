import { Link } from 'react-router-dom';
import { Clock, MapPin, ArrowRight } from 'lucide-react';

function LocationCard({ location }) {
  const summary = location.slotSummary || {
    total: 0,
    available: 0,
    occupied: 0,
    reserved: 0,
    maintenance: 0,
  };
  const availabilityPct =
    summary.total > 0 ? Math.round((summary.available / summary.total) * 100) : 0;

  const barColor =
    availabilityPct >= 40
      ? 'bg-emerald-500'
      : availabilityPct >= 15
        ? 'bg-amber-500'
        : 'bg-rose-500';

  return (
    <article className="group flex flex-col justify-between rounded-2xl border border-slate-200/90 bg-white p-5 shadow-2xs transition duration-200 hover:-translate-y-0.5 hover:border-brand-200 hover:shadow-md">
      <div>
        <div className="flex items-start justify-between gap-3">
          <div>
            <h2 className="font-display text-base font-bold text-slate-900 transition group-hover:text-brand-700">
              {location.name}
            </h2>
            <p className="mt-1 flex items-center gap-1.5 text-xs text-slate-500">
              <MapPin className="h-3.5 w-3.5 shrink-0 text-slate-400" />
              <span>
                {location.address}, {location.city}
              </span>
            </p>
          </div>

          <span className="shrink-0 rounded-xl bg-brand-50 px-3 py-1 text-xs font-bold text-brand-700 ring-1 ring-brand-100">
            ₹{Number(location.hourlyRate).toFixed(0)}/hr
          </span>
        </div>

        {location.description && (
          <p className="mt-3 line-clamp-2 text-xs leading-relaxed text-slate-600">
            {location.description}
          </p>
        )}

        <div className="mt-4 rounded-xl bg-slate-50/80 p-3 ring-1 ring-slate-100">
          <div className="flex items-center justify-between text-xs">
            <span className="font-semibold text-slate-700">
              {summary.available} of {summary.total} slots free
            </span>
            <span className="font-semibold text-slate-600">{availabilityPct}%</span>
          </div>
          <div className="mt-2 h-2 w-full overflow-hidden rounded-full bg-slate-200/70">
            <div
              className={`h-full rounded-full transition-all duration-300 ${barColor}`}
              style={{ width: `${availabilityPct}%` }}
            />
          </div>

          <div className="mt-2.5 flex flex-wrap gap-3 text-[11px] font-medium text-slate-600">
            <span className="flex items-center gap-1.5">
              <span className="h-2 w-2 rounded-full bg-emerald-500" />
              {summary.available} free
            </span>
            <span className="flex items-center gap-1.5">
              <span className="h-2 w-2 rounded-full bg-rose-500" />
              {summary.occupied} occupied
            </span>
            <span className="flex items-center gap-1.5">
              <span className="h-2 w-2 rounded-full bg-amber-500" />
              {summary.reserved} reserved
            </span>
          </div>
        </div>
      </div>

      <div className="mt-4 flex items-center justify-between border-t border-slate-100 pt-3.5">
        <span className="flex items-center gap-1.5 text-xs text-slate-500">
          <Clock className="h-3.5 w-3.5 text-slate-400" />
          {location.operatingHours}
          {typeof location.distanceKm === 'number' && (
            <span className="rounded-md bg-slate-100 px-1.5 py-0.5 font-semibold text-slate-700">
              {location.distanceKm.toFixed(1)} km
            </span>
          )}
        </span>

        <Link
          to={`/locations/${location.id}`}
          className="inline-flex items-center gap-1.5 rounded-lg bg-brand-50 px-3 py-1.5 text-xs font-semibold text-brand-700 transition hover:bg-brand-600 hover:text-white"
        >
          View Slots
          <ArrowRight className="h-3.5 w-3.5" />
        </Link>
      </div>
    </article>
  );
}

export default LocationCard;
