export const SAVE_KEY = 'save_gemma_4_12b_Q4_K_M';

export function saveGame(state) {
    localStorage.setItem(SAVE_KEY, JSON.stringify(state));
}

export function loadGame() {
    const saved = localStorage.getItem(SAVE_KEY);
    return saved ? JSON.parse(saved) : null;
}
