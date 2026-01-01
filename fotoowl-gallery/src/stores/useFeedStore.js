// Zustand store for activity feed
import { create } from 'zustand';

const useFeedStore = create((set) => ({
  activities: [],
  filter: 'all',
  setActivities: (activities) => set({ activities }),
  addActivity: (activity) =>
    set((state) => ({ activities: [activity, ...state.activities] })),
  setFilter: (filter) => set({ filter }),
}));

export default useFeedStore;

