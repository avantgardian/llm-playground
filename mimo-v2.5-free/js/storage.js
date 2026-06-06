const Storage = {
    KEY: 'save_mimo_v2_5_free',

    save(state) {
        try {
            localStorage.setItem(this.KEY, JSON.stringify(state));
        } catch (e) {
            console.warn('Failed to save:', e);
        }
    },

    load() {
        try {
            const data = localStorage.getItem(this.KEY);
            return data ? JSON.parse(data) : null;
        } catch (e) {
            console.warn('Failed to load:', e);
            return null;
        }
    },

    clear() {
        localStorage.removeItem(this.KEY);
    }
};
