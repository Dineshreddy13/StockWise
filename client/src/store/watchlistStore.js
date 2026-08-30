import { create } from "zustand";
import { getWatchlist, addToWatchlist, removeFromWatchlist } from "@/lib/actions/watchlist.actions";

export const useWatchlistStore = create((set, get) => ({
  watchlist: [],
  loading: true,

  fetchWatchlist: async () => {
    set({ loading: true });
    const list = await getWatchlist();
    set({ watchlist: list || [], loading: false });
  },

  isInWatchlist: (symbol) => {
    return get().watchlist.some((item) => item.symbol === symbol.toUpperCase());
  },

  addStock: async ({ symbol, company }) => {
    const result = await addToWatchlist({ symbol, company });
    if (result?.success) {
      set((state) => ({
        watchlist: [...state.watchlist, { symbol: symbol.toUpperCase(), company }],
      }));
    }
    return result;
  },

  removeStock: async (symbol) => {
    const result = await removeFromWatchlist(symbol);
    if (result?.success) {
      set((state) => ({
        watchlist: state.watchlist.filter(
          (item) => item.symbol !== symbol.toUpperCase()
        ),
      }));
    }
    return result;
  },
}));
