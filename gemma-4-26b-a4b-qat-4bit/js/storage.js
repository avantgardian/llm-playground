const STORAGE_KEY = 'save_gemma_4_26b_a4b_qat_4bit';

export const Storage = {
    save(gameState) {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(gameState));
    },

    load() {
        const saved = localStorage.getItem(STORAGE_KEY);
        return saved ? JSON.parse(saved) : null;
    },

    clear() {
        localStorage.removeItem(STORAGE_KEY);
    }
};
