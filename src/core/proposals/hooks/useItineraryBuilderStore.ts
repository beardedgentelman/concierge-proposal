import { create } from 'zustand';
import { persist } from 'zustand/middleware';

import { ProposalItemDraft } from '@/core/proposals/types/proposal';

interface ItineraryBuilderState {
  selectedReservationId: string | null;
  selectedMemberId: string | null;
  checkIn: string | null;
  checkOut: string | null;
  title: string;
  notes: string;
  items: ProposalItemDraft[];
  setReservation: (reservationId: string, memberId: string, checkIn: string, checkOut: string) => void;
  setTitle: (title: string) => void;
  setNotes: (notes: string) => void;
  addItem: (item: ProposalItemDraft) => void;
  removeItem: (id: string) => void;
  updateItem: (id: string, updates: Partial<ProposalItemDraft>) => void;
  reorderItems: (activeId: string, overId: string) => void;
  loadProposal: (data: { title: string; notes: string; items: ProposalItemDraft[] }) => void;
  reset: () => void;
}

export const useItineraryBuilderStore = create<ItineraryBuilderState>()(
  persist(
    (set) => ({
      selectedReservationId: null,
      selectedMemberId: null,
      checkIn: null,
      checkOut: null,
      title: '',
      notes: '',
      items: [],
      setReservation: (reservationId, memberId, checkIn, checkOut) =>
        set({ selectedReservationId: reservationId, selectedMemberId: memberId, checkIn, checkOut }),
      setTitle: (title) => set({ title }),
      setNotes: (notes) => set({ notes }),
      addItem: (item) => set((state) => ({ items: [...state.items, item] })),
      removeItem: (id) =>
        set((state) => ({ items: state.items.filter((item) => item.id !== id) })),
      updateItem: (id, updates) =>
        set((state) => ({
          items: state.items.map((item) => (item.id === id ? { ...item, ...updates } : item)),
        })),
      reorderItems: (activeId, overId) =>
        set((state) => {
          const oldIndex = state.items.findIndex((item) => item.id === activeId);
          const newIndex = state.items.findIndex((item) => item.id === overId);
          if (oldIndex === -1 || newIndex === -1) return state;
          const newItems = [...state.items];
          const [moved] = newItems.splice(oldIndex, 1);
          newItems.splice(newIndex, 0, moved);
          return { items: newItems };
        }),
      loadProposal: ({ title, notes, items }) =>
        set({ title, notes: notes || '', items }),
      reset: () =>
        set({
          selectedReservationId: null,
          selectedMemberId: null,
          checkIn: null,
          checkOut: null,
          title: '',
          notes: '',
          items: [],
        }),
    }),
    { name: 'itinerary-builder' },
  ),
);
