import { saveGame, loadGame } from './storage.js';

export const DATA = {
    drill: { name: "Drill Upgrade", baseCost: 10, power: 1, type: 'click' },
    plasmaCutter: { name: "Plasma Cutter", baseCost: 50, power: 5, type: 'click' },
    quantumExtractor: { name: "Quantum Extractor", baseCost: 250, power: 25, type: 'click' },
    solarPanel: { name: "Solar Panel", baseCost: 100, power: 1, type: 'auto' },
    miningDrone: { name: "Mining Drone", baseCost: 1000, power: 5, type: 'auto' },
    orbitalStation: { name: "Orbital Station", baseCost: 10000, power: 25, type: 'auto' },
    dysonSwarm: { name: "Dyson Swarm", baseCost: 100000, power: 100, type: 'auto' },
    fleetExpansion: { name: "Fleet Expansion", baseCost: 1000000, special: true }
};

let state = {
    energy: 0,
    counts: {}, // Tracks count of each upgrade
    lastTick: Date.now()
};

// Initialize counts if no save found
if (loadGame()) {
    const loaded = loadGame();
    state.energy = loaded.energy;
    state.counts = loaded.counts;
} else {
    Object.keys(DATA).forEach(key => {
        state.counts[key] = 0;
    });
}

export const gameState = state;

export function getClickPower() {
    let power = 0;
    const clickUpgrades = ['drill', 'plasmaCutter', 'quantumExtractor'];
    clickUpgrades.forEach(id => {
        power += state.counts[id] * DATA[id].power;
    });
    return power + 1; // Base 1
}

export function getAutoIncome() {
    let income = 0;
    const autoUpgrades = ['solarPanel', 'miningDrone', 'orbitalStation', 'dysonSwarm'];
    autoUpgrades.forEach(id => {
        income += state.counts[id] * DATA[id].power;
    });
    return income;
}

export function getUpgradeCost(id) {
    const data = DATA[id];
    const count = state.counts[id];
    return Math.floor(data.baseCost * Math.pow(1.5, count));
}

export function handleAction(action, id) {
    if (action === 'click') {
        state.energy += getClickPower();
    } else if (action === 'purchase') {
        const cost = getUpgradeCost(id);
        if (state.energy >= cost) {
            state.energy -= cost;
            state.counts[id]++;
        }
    }
}

export function update() {
    const now = Date.now();
    const delta = (now - state.lastTick) / 1000;
    state.energy += getAutoIncome() * delta;
    state.lastTick = now;
}

// Auto-save every 10 seconds
setInterval(() => {
    saveGame(state);
}, 10000);

export function formatNumber(num) {
    if (num < 1000) return num.toFixed(1);
    if (num < 1000000) return (num / 1000).toFixed(1) + 'K';
    return (num / 1000000).toFixed(2) + 'M';
}
