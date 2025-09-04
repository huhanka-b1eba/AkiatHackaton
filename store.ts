import { create } from 'zustand';

type Store = {
    count: number;
    increase: () => void;
    decrease: () => void;
};

const useStore = create<Store>((set) => ({
    count: 0,
    increase: () => set((state) => ({ count: state.count + 1 })),
    decrease: () => set((state) => ({ count: state.count - 1 })),
}));

export default useStore;
