// Zustand store for images
import { create } from 'zustand';

const useImagesStore = create((set) => ({
  images: [],
  loading: false,
  error: null,
  setImages: (images) => set({ images }),
  addImage: (image) => set((state) => ({ images: [...state.images, image] })),
  setLoading: (loading) => set({ loading }),
  setError: (error) => set({ error }),
}));

export default useImagesStore;

