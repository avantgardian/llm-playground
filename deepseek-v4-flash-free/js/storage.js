const SAVE_KEY = 'save_deepseek_v4_flash_free';

const Storage = {
    save(state) {
        try {
            const data = {
                energy: state.energy,
                upgrades: state.upgrades,
                totalClicks: state.totalClicks,
                fleetUnlocked: state.fleetUnlocked,
                savedAt: Date.now()
            };
            localStorage.setItem(SAVE_KEY, JSON.stringify(data));
        } catch (e) {
            console.warn('Save failed:', e);
        }
    },

    load() {
        try {
            const raw = localStorage.getItem(SAVE_KEY);
            if (!raw) return null;
            return JSON.parse(raw);
        } catch (e) {
            console.warn('Load failed:', e);
            return null;
        }
    },

    clear() {
        localStorage.removeItem(SAVE_KEY);
    }
};
