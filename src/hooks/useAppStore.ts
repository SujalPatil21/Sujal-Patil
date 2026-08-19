import { create } from 'zustand';

interface AppState {
  sceneState: 'landing' | 'transitioning' | 'universe';
  activeDestination: string | null;
  setSceneState: (val: 'landing' | 'transitioning' | 'universe') => void;
  setActiveDestination: (dest: string | null) => void;
}

export const useAppStore = create<AppState>((set) => ({
  sceneState: 'landing',
  activeDestination: null,
  setSceneState: (val) => set({ sceneState: val }),
  setActiveDestination: (dest) => set({ activeDestination: dest }),
}));
