import { create } from 'zustand';

export type CursorType = 'default' | 'hover' | 'view' | 'drag' | 'text';

interface CursorStore {
  cursorType: CursorType;
  isVisible: boolean;
  setCursorType: (type: CursorType) => void;
  setVisible: (v: boolean) => void;
}

export const useCursorStore = create<CursorStore>((set) => ({
  cursorType: 'default',
  isVisible: false,
  setCursorType: (type) => set({ cursorType: type }),
  setVisible: (v) => set({ isVisible: v }),
}));
