import { useRef, useEffect, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import gsap from 'gsap';
import { useAppStore } from '../hooks/useAppStore';
import { transition, startTransition, resetTransition } from '../three/Hero/transitionController';

export default function Landing() {
  const navigate = useNavigate();
  const { sceneState, setSceneState } = useAppStore();
  const textContainerRef = useRef<HTMLDivElement>(null);
  const buttonContainerRef = useRef<HTMLDivElement>(null);

  // ── Reset transition state when returning to landing ──
  useEffect(() => {
    resetTransition();
  }, []);

  // ── Detect reduced motion ──
  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    transition.prefersReducedMotion = mq.matches;
    const handler = (e: MediaQueryListEvent) => { transition.prefersReducedMotion = e.matches; };
    mq.addEventListener('change', handler);
    return () => mq.removeEventListener('change', handler);
  }, []);

  // ── Watch for transition start → fade out hero text ──
  useEffect(() => {
    if (sceneState !== 'transitioning') return;

    const fadeDuration = transition.prefersReducedMotion ? 1 : 2;

    if (textContainerRef.current) {
      gsap.to(textContainerRef.current, {
        opacity: 0,
        y: -60,
        duration: fadeDuration,
        ease: 'power2.inOut',
      });
    }
    if (buttonContainerRef.current) {
      gsap.to(buttonContainerRef.current, {
        opacity: 0,
        duration: fadeDuration * 0.5,
        ease: 'power2.inOut',
      });
    }
  }, [sceneState]);

  const handleEnter = useCallback(() => {
    startTransition(() => {
      navigate('/universe');
      setSceneState('universe');
    });
  }, [navigate, setSceneState]);

  return (
    <section className="relative h-screen w-full flex flex-col items-center overflow-hidden">
      <div className="relative z-10 flex flex-col items-center text-center w-full h-full">

        <div ref={textContainerRef} className="flex flex-col items-center" style={{ marginTop: '15vh' }}>
          <h1 className="text-5xl md:text-7xl lg:text-8xl font-display font-bold tracking-tight text-[#F5F3EE] drop-shadow-lg">
            SUJAL PATIL
          </h1>
          <h2 className="text-xl md:text-2xl font-mono tracking-[0.2em] mt-6 text-[#B9C2E2]">
            SOFTWARE ENGINEER
          </h2>

          <div className="mt-12">
            <p className="font-mono text-sm md:text-base tracking-widest text-[#64DCEB] max-w-md mx-auto leading-loose opacity-90">
              BUILDING SYSTEMS <br />
              THAT SCALE
            </p>
          </div>
        </div>

        <div className="flex-1" />

        <div ref={buttonContainerRef} className="mb-[14vh]">
          <button
            onClick={handleEnter}
            disabled={transition.hasStarted}
            className="group relative px-10 py-4 overflow-hidden border border-[#63E6F2]/30 bg-transparent rounded-sm cursor-pointer transition-all duration-500 hover:border-[#63E6F2]/80 hover:bg-[#63E6F2]/5 hover:shadow-[0_0_25px_rgba(99,230,242,0.1)] disabled:opacity-30 disabled:cursor-default"
          >
            <span className="relative z-10 font-mono tracking-[0.3em] text-sm text-[#63E6F2]/70 transition-colors duration-300 group-hover:text-[#63E6F2]">
              [ ENTER ]
            </span>
          </button>
        </div>
      </div>
    </section>
  );
}
