import storage from './storage.js';

export const gameState = {
    energy: 0,
    clickPower: 1,
    totalEnergyEarned: 0,
    milestoneReached: false,
    upgrades: [
        { id: 0, name: 'Drill Upgrade', cost: 10, baseCost: 10, multiplier: 1.5, power: 1, type: 'click', count: 0 },
        { id: 1, name: 'Plasma Cutter', cost: 100, baseCost: 100, multiplier: 1.5, power: 5, type: 'click', count: 0 },
        { id: 2, name: 'Quantum Extractor', cost: 1000, baseCost: 1000, multiplier: 1.5, power: 25, type: 'click', count: 0 },
        { id: 3, name: 'Solar Panel', cost: 50, baseCost: 50, multiplier: 1.5, power: 1, type: 'auto', count: 0 },
        { id: 4, name: 'Mining Drone', cost: 500, baseCost: 500, multiplier: 1.5, power: 5, type: 'auto', count: 0 },
        { id: 5, name: 'Orbital Station', cost: 5000, baseCost: 5000, multiplier: 1.5, power: 25, type: 'auto', count: 0 },
        { id: 6, name: 'Dyson Swarm', cost: 50000, baseCost: 50000, multiplier: 1.5, power: 100, type: 'auto', count: 0 },
        { id: 7, name: 'Fleet Expansion', cost: 1000000, baseCost: 1000000, multiplier: 1.5, power: 0, type: 'milestone', count: 0 }
    ]
};

export const formatNumber = (num) => {
    if (num >= 1000000) return (num / 1000000).toFixed(1) + 'M';
    if (num >= 1000) return (num / 1000).toFixed(1) + 'K';
    return Math.floor(num);
};

export const initGame = () => {
    const saved = storage.load();
    if (saved) {
        gameState.energy = saved.energy;
        gameState.clickPower = saved.clickPower;
        gameState.totalEnergyEarned = saved.totalEnergyEarned;
        gameState.milestoneReached = saved.milestoneReached;
        gameState.upgrades = saved.upgrades;
    }

    // Calculate initial clickPower if not explicitly saved properly
    gameState.clickPower = 1 + (gameState.upgrades[0].count * gameState.upgrades[0].power) +
                            (gameState.upgrades[1].count * gameState.upgrades[1].power) +
                            (gameState.upgrades[2].count * gameState.upgrades[2].power);

    // Update costs based on counts
    gameState.upgrades.forEach(u => {
        if (u.type !== 'milestone') {
            u.cost = Math.floor(u.baseCost * Math.pow(u.multiplier, u.count));
        }
    });

    storage.autoSave(gameState);
};

export const handleClick = () => {
    gameState.energy += gameState.clickPower;
    gameState.totalEnergyEarned += gameState.clickPower;
};

export const buyUpgrade = (id) => {
    const upgrade = gameState.upgrades[id];
    if (gameState.energy >= upgrade.cost) {
        gameState.energy -= upgrade.cost;
        upgrade.count++;
        
        if (upgrade.type === 'click') {
            gameState.clickPower += upgrade.power;
        }
        
        if (upgrade.type === 'milestone') {
            gameState.milestoneReached = true;
        }

        if (upgrade.type !== 'milestone') {
            upgrade.cost = Math.floor(upgrade.baseCost * Math.pow(upgrade.multiplier, upgrade.count));
        }
        
        return true;
    }
    return false;
};

export const getPassiveIncome = () => {
    return gameState.upgrades
        .filter(u => u.type === 'auto')
        .reduce((total, u) => total + (u.count * u.power), 0);
};

export const saveGame = () => {
    storage.save(gameState);
};
