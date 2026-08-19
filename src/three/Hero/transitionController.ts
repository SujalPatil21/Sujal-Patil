/**
 * Central transition controller — module-level mutable state.
 *
 * A GSAP timeline drives `transition.progress` from 0→1 after ENTER is clicked.
 * Both the DOM layer and the 3D layer (useFrame) read these values directly.
 * No React state updates per frame.
 */

import gsap from 'gsap';
import { useAppStore } from '../../hooks/useAppStore';

export const transition = {
  /** Normalized progress 0→1, driven by GSAP timeline */
  progress: 0,
  /** True once the timeline has finished and navigation is pending */
  isComplete: false,
  /** True once the transition has started */
  hasStarted: false,
  /** Respect prefers-reduced-motion */
  prefersReducedMotion: false,
};

let timeline: gsap.core.Timeline | null = null;
let onCompleteCallback: (() => void) | null = null;

/**
 * Start the cinematic transition. Safe to call multiple times —
 * duplicate calls are ignored.
 * @param onComplete Called when the timeline finishes (use for navigation).
 */
export function startTransition(onComplete?: () => void) {
  if (transition.hasStarted || transition.isComplete) return;

  const { setSceneState } = useAppStore.getState();
  setSceneState('transitioning');
  transition.hasStarted = true;
  onCompleteCallback = onComplete ?? null;

  const totalDuration = transition.prefersReducedMotion ? 3 : 6;

  timeline = gsap.timeline({
    onComplete: () => {
      transition.isComplete = true;
      onCompleteCallback?.();
    },
  });

  timeline.to(transition, {
    progress: 1,
    duration: totalDuration,
    ease: 'power2.inOut',
  });
}

/** Reset transition state — call when returning to the landing page. */
export function resetTransition() {
  if (timeline) {
    timeline.kill();
    timeline = null;
  }
  transition.progress = 0;
  transition.isComplete = false;
  transition.hasStarted = false;
  onCompleteCallback = null;
}

// ─── Rotation speed curve ───────────────────────────────────────

const IDLE_SPEED = 0.05;
const PEAK_SPEED = 0.28;

export function getGalaxyRotationSpeed(progress: number): number {
  if (progress < 0.15) return IDLE_SPEED;
  if (progress < 0.55) {
    const t = (progress - 0.15) / 0.4;
    return IDLE_SPEED + (PEAK_SPEED - IDLE_SPEED) * t * t;
  }
  const t = (progress - 0.55) / 0.45;
  return PEAK_SPEED + t * 0.06;
}

// ─── Camera interpolation ───────────────────────────────────────

export function getCameraZ(progress: number): number {
  if (progress < 0.15) return 5;
  const t = (progress - 0.15) / 0.85;
  const ease = t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2;
  return 5 + ease * -80;
}

export function getCameraFov(progress: number): number {
  if (progress < 0.15) return 50;
  const t = (progress - 0.15) / 0.85;
  const ease = t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2;
  return 50 + ease * 50; // 50 → 100
}

// ─── Star velocity multiplier ───────────────────────────────────

export function getStarSpeedMultiplier(progress: number): number {
  if (progress < 0.15) return 1;
  const t = Math.min(1, (progress - 0.15) / 0.7);
  return 1 + t * 14;
}

// ─── Reduced-motion helpers ─────────────────────────────────────

export function getReducedMotionCameraZ(progress: number): number {
  if (progress < 0.2) return 5;
  const t = (progress - 0.2) / 0.8;
  return 5 + t * -30;
}

export function getReducedMotionCameraFov(progress: number): number {
  if (progress < 0.2) return 50;
  const t = (progress - 0.2) / 0.8;
  return 50 + t * 15; // 50 → 65
}

// ─── Smooth interpolation helper ────────────────────────────────

export function dampLerp(current: number, target: number, lambda: number, delta: number): number {
  const factor = 1 - Math.exp(-lambda * delta);
  return current + (target - current) * factor;
}
