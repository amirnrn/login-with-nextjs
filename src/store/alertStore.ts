import { create } from "zustand";

interface AlertState {
    queue: string[];
    pushAlert: (message: string) => void;
    popAlert: () => void;
}

export const useAlertStore = create<AlertState>((set, get) => ({
    queue: [],
    pushAlert: (message) => {
        const { queue } = get();
        if (!queue.includes(message)) {
            set({ queue: [...queue, message] });
        }
    },
    popAlert: () => {
        const { queue } = get();
        set({ queue: queue.slice(1) }); // removes the first element
    },
}));
