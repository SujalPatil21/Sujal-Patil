import { useThree, useFrame } from '@react-three/fiber';
import { useRef } from 'react';
import * as THREE from 'three';
import {
  transition,
  getCameraZ,
  getCameraFov,
  getReducedMotionCameraZ,
  getReducedMotionCameraFov,
  dampLerp,
} from './transitionController';

export default function HeroCamera() {
  const { camera, pointer } = useThree();
  const currentFov = useRef(50);
  const lastFovUpdate = useRef(0);

  useFrame((_, delta) => {
    const p = transition.progress;
    const isReduced = transition.prefersReducedMotion;

    const targetZ = isReduced
      ? getReducedMotionCameraZ(p)
      : getCameraZ(p);

    const targetFov = isReduced
      ? getReducedMotionCameraFov(p)
      : getCameraFov(p);

    // Idle parallax
    const parallaxStrength = Math.max(0, 1 - p * 2.5);
    const idleX = pointer.x * 2.0 * parallaxStrength;
    const idleY = pointer.y * 2.0 * parallaxStrength;

    const cam = camera.position;
    cam.x = dampLerp(cam.x, idleX, 3, delta);
    cam.y = dampLerp(cam.y, idleY, 3, delta);
    cam.z = dampLerp(cam.z, targetZ, p < 0.15 ? 3 : 2, delta);

    // FOV — only update projection matrix when change exceeds threshold
    if (camera instanceof THREE.PerspectiveCamera) {
      const newFov = dampLerp(currentFov.current, targetFov, 2, delta);
      const deltaFov = Math.abs(newFov - currentFov.current);
      if (deltaFov > 0.01) {
        currentFov.current = newFov;
        camera.fov = currentFov.current;
        camera.updateProjectionMatrix();
      }
    }

    // Look target — lock to galaxy when idle, track camera during transition
    const lookZ = THREE.MathUtils.lerp(-35, -100, Math.min(1, p * 1.2));
    const lookX = idleX * 0.25;
    const lookY = idleY * 0.25;
    camera.lookAt(lookX, lookY, lookZ);
  });

  return null;
}
