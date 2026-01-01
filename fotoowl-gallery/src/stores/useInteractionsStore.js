// Zustand store for reactions/comments
import { create } from 'zustand';

const useInteractionsStore = create((set) => ({
  reactions: {}, // { imageId: { emoji: count } }
  comments: {}, // { imageId: [comments] }
  addReaction: (imageId, emoji) =>
    set((state) => ({
      reactions: {
        ...state.reactions,
        [imageId]: {
          ...state.reactions[imageId],
          [emoji]: (state.reactions[imageId]?.[emoji] || 0) + 1,
        },
      },
    })),
  addComment: (imageId, comment) =>
    set((state) => ({
      comments: {
        ...state.comments,
        [imageId]: [...(state.comments[imageId] || []), comment],
      },
    })),
}));

export default useInteractionsStore;

