import { Link } from 'react-router-dom';

const routes = [
  { to: '/hero-blank', label: 'Hero — blank canvas', note: 'Starting point for drills.' },
  { to: '/material-study', label: 'Material study', note: 'Daily 30-min drill scaffold.' },
  { to: '/scroll-demo', label: 'Scroll demo', note: 'Lenis + scroll-driven scene.' },
];

export default function HomeRoute() {
  return (
    <main className="min-h-screen flex items-center justify-center p-8">
      <div className="max-w-2xl w-full">
        <h1 className="font-display text-5xl md:text-7xl tracking-tight leading-none mb-4">
          Atelier
        </h1>
        <p className="text-neutral-400 mb-12 text-lg">
          A 3D craft system. Pair-mode, not autopilot. Designed to keep your taste
          sharp while you ship.
        </p>

        <ul className="space-y-2">
          {routes.map((r) => (
            <li key={r.to}>
              <Link
                to={r.to}
                className="block py-4 px-5 rounded-lg border border-neutral-800 hover:border-neutral-500 transition-colors"
              >
                <div className="font-mono text-sm text-neutral-500 mb-1">{r.to}</div>
                <div className="font-medium">{r.label}</div>
                <div className="text-sm text-neutral-500">{r.note}</div>
              </Link>
            </li>
          ))}
        </ul>

        <p className="mt-12 text-sm text-neutral-600 font-mono">
          From Claude Code in <code>atelier-3d/</code>: try <code>/drill</code> or{' '}
          <code>/build3d</code>.
        </p>
      </div>
    </main>
  );
}
