// Device tiering for mobile-3d-perf budget enforcement.
// See skills/mobile-3d-perf.md for the budget targets per tier.

export type Tier = 'low' | 'mid' | 'high';

export function detectTier(): Tier {
  if (typeof navigator === 'undefined') return 'high'; // SSR safe default

  const ua = navigator.userAgent;
  const isMobile = /Mobi|Android|iPhone|iPad/i.test(ua);
  const cores = navigator.hardwareConcurrency || 4;
  // @ts-expect-error deviceMemory non-standard
  const memory = (navigator.deviceMemory as number | undefined) ?? 4;

  if (isMobile && (cores <= 4 || memory <= 2)) return 'low';
  if (isMobile) return 'mid';
  if (cores >= 8 && memory >= 8) return 'high';
  return 'mid';
}

export const tierBudget = {
  low: { dpr: 1, shadows: false, postprocessing: false, particleCap: 500 },
  mid: { dpr: 1.5, shadows: true, postprocessing: true, particleCap: 2000 },
  high: { dpr: 2, shadows: true, postprocessing: true, particleCap: 5000 },
} as const;
