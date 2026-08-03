import { create } from "zustand";

const useNotificationStore = create((set) => ({
  notification: null,

  showNotification: (data) => {
    set({
      notification: {
        id: Date.now(),
        duration: 3000,
        ...data,
      },
    });

    setTimeout(() => {
      set({ notification: null });
    }, data.duration || 3000);
  },

  hideNotification: () => {
    set({ notification: null });
  },
}));

export default useNotificationStore;