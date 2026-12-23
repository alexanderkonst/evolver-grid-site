// Backend-local mirror of the lunar cycle clock in
// src/modules/equilibrium/phasePlan.ts. Frontend source files are outside
// this function's deployment bundle, so keep the pure math here in sync.

const DAY_MS = 86_400_000;
const RAD = Math.PI / 180;
const J2000_JD = 2451545.0;
const UNIX_EPOCH_JD = 2440587.5;
const PHASE_DEG = 45;
const MINUTE_MS = 60_000;
const COARSE_STEP_MS = 3 * 60 * 60 * 1000;
const MAX_COARSE_STEPS = 280;
const PLANNING_INDEX = 6;

function deg360(x: number) {
  return ((x % 360) + 360) % 360;
}

function deltaTSeconds(yearApprox: number) {
  const y = yearApprox - 2005;
  return 62.92 + 0.32217 * y + 0.005589 * y * y;
}

function julianCenturiesTT(nowMs: number) {
  const jdUTC = nowMs / DAY_MS + UNIX_EPOCH_JD;
  const yearApprox = (jdUTC - J2000_JD) / 365.25 + 2000;
  const ttJd = jdUTC + deltaTSeconds(yearApprox) / 86400;
  return (ttJd - J2000_JD) / 36525;
}

function lunarElongationDeg(nowMs: number) {
  const T = julianCenturiesTT(nowMs);
  const D = deg360(297.8501921 + 445267.1114034 * T - 0.0018819 * T * T + (T * T * T) / 545868 - (T * T * T * T) / 113065000);
  const M = deg360(357.5291092 + 35999.0502909 * T - 0.0001536 * T * T + (T * T * T) / 24490000);
  const Mp = deg360(134.9633964 + 477198.8675055 * T + 0.0087414 * T * T + (T * T * T) / 69699 - (T * T * T * T) / 14712000);
  const F = deg360(93.272095 + 483202.0175233 * T - 0.0036539 * T * T - (T * T * T) / 3526000 + (T * T * T * T) / 863310000);
  const E = 1 - 0.002516 * T - 0.0000074 * T * T;
  const D_ = D * RAD, M_ = M * RAD, Mp_ = Mp * RAD, F_ = F * RAD;

  let dL = 0;
  dL += 6.288774 * Math.sin(Mp_);
  dL += 1.274027 * Math.sin(2 * D_ - Mp_);
  dL += 0.658314 * Math.sin(2 * D_);
  dL += 0.213618 * Math.sin(2 * Mp_);
  dL -= 0.185116 * Math.sin(M_) * E;
  dL -= 0.114332 * Math.sin(2 * F_);
  dL += 0.058793 * Math.sin(2 * D_ - 2 * Mp_);
  dL += 0.057066 * Math.sin(2 * D_ - M_ - Mp_) * E;
  dL += 0.053322 * Math.sin(2 * D_ + Mp_);
  dL += 0.045758 * Math.sin(2 * D_ - M_) * E;
  dL -= 0.040923 * Math.sin(M_ - Mp_) * E;
  dL -= 0.034720 * Math.sin(D_);
  dL -= 0.030383 * Math.sin(M_ + Mp_) * E;
  dL += 0.015327 * Math.sin(2 * D_ - 2 * F_);
  dL -= 0.012528 * Math.sin(Mp_ + 2 * F_);

  const sunEoC =
    (1.914602 - 0.004817 * T - 0.000014 * T * T) * Math.sin(M_) +
    (0.019993 - 0.000101 * T) * Math.sin(2 * M_) +
    0.000289 * Math.sin(3 * M_);

  return deg360(D + dL - sunEoC);
}

function segmentIndexAt(ms: number) {
  return Math.min(7, Math.floor(lunarElongationDeg(ms) / PHASE_DEG));
}

export function cycleStartMs(nowMs: number): number {
  const isPlanning = (t: number) => segmentIndexAt(t) === PLANNING_INDEX;

  let hi = nowMs;
  let guard = 0;
  while (!isPlanning(hi) && guard++ < MAX_COARSE_STEPS) hi -= COARSE_STEP_MS;

  let lo = hi - COARSE_STEP_MS;
  guard = 0;
  while (isPlanning(lo) && guard++ < MAX_COARSE_STEPS) {
    hi = lo;
    lo -= COARSE_STEP_MS;
  }

  let loM = Math.floor(lo / MINUTE_MS);
  let hiM = Math.ceil(hi / MINUTE_MS);
  if (!isPlanning(hiM * MINUTE_MS)) hiM = Math.floor(hi / MINUTE_MS);
  while (hiM - loM > 1) {
    const mid = Math.floor((loM + hiM) / 2);
    if (isPlanning(mid * MINUTE_MS)) hiM = mid;
    else loM = mid;
  }
  return hiM * MINUTE_MS;
}
