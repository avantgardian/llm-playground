const COST_MULTIPLIER = 1.5;

const game = {
    energy: 0,
    clickPower: 1,
    eps: 0,
    fleetUnlocked: false,
    purchased: {}
};

const UPGRADES = [
    {
        id: 'drill',
        name: 'Drill Upgrade',
        desc: '+1 energy per click',
        baseCost: 10,
        effect: () => { game.clickPower += 1; },
        costLabel: () => `+1/click`,
        type: 'click'
    },
    {
        id: 'plasma',
        name: 'Plasma Cutter',
        desc: '+5 energy per click',
        baseCost: 100,
        effect: () => { game.clickPower += 5; },
        costLabel: () => `+5/click`,
        type: 'click'
    },
    {
        id: 'quantum',
        name: 'Quantum Extractor',
        desc: '+25 energy per click',
        baseCost: 1000,
        effect: () => { game.clickPower += 25; },
        costLabel: () => `+25/click`,
        type: 'click'
    },
    {
        id: 'solar',
        name: 'Solar Panel',
        desc: '1 energy per second',
        baseCost: 50,
        effect: () => { game.eps += 1; },
        costLabel: () => `+1/s`,
        type: 'auto'
    },
    {
        id: 'drone',
        name: 'Mining Drone',
        desc: '5 energy per second',
        baseCost: 300,
        effect: () => { game.eps += 5; },
        costLabel: () => `+5/s`,
        type: 'auto'
    },
    {
        id: 'station',
        name: 'Orbital Station',
        desc: '25 energy per second',
        baseCost: 2000,
        effect: () => { game.eps += 25; },
        costLabel: () => `+25/s`,
        type: 'auto'
    },
    {
        id: 'dyson',
        name: 'Dyson Swarm',
        desc: '100 energy per second',
        baseCost: 10000,
        effect: () => { game.eps += 100; },
        costLabel: () => `+100/s`,
        type: 'auto'
    },
    {
        id: 'fleet',
        name: 'Fleet Expansion',
        desc: 'Unlock the void beyond',
        baseCost: 50000,
        effect: () => { game.fleetUnlocked = true; },
        costLabel: () => `milestone`,
        type: 'prestige',
        once: true
    }
];

UPGRADES.forEach(u => { game.purchased[u.id] = 0; });

function getUpgradeCost(upgrade) {
    const count = game.purchased[upgrade.id];
    return Math.floor(upgrade.baseCost * Math.pow(COST_MULTIPLIER, count));
}

function buyUpgrade(upgradeId) {
    const upgrade = UPGRADES.find(u => u.id === upgradeId);
    if (!upgrade) return false;

    if (upgrade.once && game.purchased[upgradeId] >= 1) return false;

    const cost = getUpgradeCost(upgrade);
    if (game.energy < cost) return false;

    game.energy -= cost;
    game.purchased[upgradeId]++;
    upgrade.effect();
    return true;
}

function handleClick(e) {
    game.energy += game.clickPower;
    ui.spawnParticle(e, game.clickPower);
    ui.update();
}

function tick() {
    if (game.eps > 0) {
        game.energy += game.eps;
        ui.update();
    }
}

game.handleClick = handleClick;
game.tick = tick;

setInterval(tick, 1000);
