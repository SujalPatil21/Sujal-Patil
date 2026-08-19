import { create } from 'zustand';

interface CursorState {
  isHovered: boolean;
  label: string | null;
  setHovered: (hovered: boolean, label?: string | null) => void;
}

export const useCursorStore = create<CursorState>((set) => ({
  isHovered: false,
  label: null,
  setHovered: (hovered, label = null) => set({ isHovered: hovered, label }),
}));
