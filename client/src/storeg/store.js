import { create } from "zustand";

export const useStore = create((set) => ({
    cards: [],
    totalPrice: 0,
    count: 0,
    cartCards: [],

    fetchProducts: async () => {
        try {
            const response = await fetch("http://localhost:3030/data");
            const result = await response.json();
            set({ cards: result });
        } catch (error) {
            console.error(error);
        };
    },

    addToCart: (id) =>
        set((state) => {
            const productToAdd = state.cards.find((card) => card.id === id);

            return {
                cartCards: [...state.cartCards, productToAdd],
                count: state.count + 1,
                totalPrice: state.totalPrice + productToAdd.price,
            };
        }),

    removeFromCart: (id) =>
        set((state) => {
            const productToRemove = state.cards.find((card) => card.id === id);
            return {
                cartCards: state.cartCards.filter((card) => card.id !== id),
                count: state.count - 1,
                totalPrice: state.totalPrice - productToRemove.price,
            }
        }),

    clearCart: () =>
        set({
            cartCards: [],
            count: 0,
            totalPrice: 0,
        }),
}))
