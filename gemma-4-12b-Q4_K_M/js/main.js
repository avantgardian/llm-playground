// --- Storage Logic ---
const SAVE_KEY = 'save_gemma_4_12b_Q4_K_M';

function saveGame(state) {
    localStorage.setItem(SAVE_KEY, JSON.stringify(state));
}

function loadGame() {
    const saved = localStorage.getItem(SAVE_KEY);
    return saved ? JSON.parse(saved) : null;
}

// --- Game Logic ---
const DATA = {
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
    counts: {},
    lastTick: Date.now()
};

// Initial Load
const savedData = loadGame();
if (savedData) {
    state.energy = savedData.energy;
    state.counts = savedData.counts;
} else {
    Object.keys(DATA).forEach(key => {
        state.counts[key] = 0;
    });
}

function getClickPower() {
    let power = 0;
    const clickUpgrades = ['drill', 'plasmaCutter', 'quantumExtractor'];
    clickUpgrades.forEach(id => {
        power += state.counts[id] * DATA[id].power;
    });
    return power + 1;
}

function getAutoIncome() {
    let income = 0;
    const autoUpgrades = ['solarPanel', 'miningDrone', 'orbitalStation', 'dysonSwarm'];
    autoUpgrades.forEach(id => {
        income += state.counts[id] * DATA[id].power;
    });
    return income;
}

function getUpgradeCost(id) {
    const data = DATA[id];
    const count = state.counts[id];
    return Math.floor(data.baseCost * Math.pow(1.5, count));
}

function handleAction(action, id) {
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

function update() {
    const now = Date.now();
    const delta = (now - state.lastTick) / 1000;
    state.energy += getAutoIncome() * delta;
    state.lastTick = now;
}

setInterval(() => {
    saveGame(state);
}, 10000);

function formatNumber(num) {
    if (num < 1000) return num.toFixed(1);
    if (num < 1000000) return (num / 1000).toFixed(1) + 'K';
    return (num / 1000000).toFixed(2) + 'M';
}

// --- UI Logic ---
const energyDisplay = document.getElementById('energy-display');
const perSecondDisplay = document.getElementById('per-second');
const perClickDisplay = document.getElementById('per-click');
const clickTarget = document.getElementById('click-target');
const upgradeContainer = document.getElementById('upgrades-container');

function updateUI() {
    energyDisplay.textContent = `Energy: ${formatNumber(state.energy)}`;
    perSecondDisplay.textContent = `Generation: ${formatNumber(getAutoIncome())}/s`;
    perClickDisplay.textContent = `Power: ${formatNumber(getClickPower())}/click`;

    Object.keys(DATA).forEach(id => {
        const card = document.getElementById(`card-${id}`);
        if (card) {
            const cost = getUpgradeCost(id);
            const button = card.querySelector('button');
            const nameEl = card.querySelector('.upgrade-name');
            const countEl = card.querySelector('.upgrade-count');

            if (nameEl) nameEl.textContent = DATA[id].name;
            if (countEl) countEl.textContent = `(${state.counts[id]})`;
            
            const costText = cost > 1000 ? formatNumber(cost) : cost;
            button.textContent = `Buy (${costText})`;
            button.disabled = state.energy < cost;
        }
    });
}

clickTarget.addEventListener('click', () => {
    handleAction('click');
    updateUI();
});

function init() {
    Object.keys(DATA).forEach(id => {
        const card = document.createElement('div');
        card.className = 'upgrade-card';
        card.id = `card-${id}`;
        card.innerHTML = `
            <div class="upgrade-name"></div>
            <div class="upgrade-count"></div>
            <p>Cost: <span class="cost-val"></span></p>
            <button></button>
        `;
        upgradeContainer.appendChild(card);
    });

    setInterval(() => {
        update();
        updateUI();
    }, 100);
    
    updateUI();
}

document.addEventListener('click', (e) => {
    if (e.target.tagName === 'BUTTON') {
        const card = e.target.closest('.upgrade-card');
        const id = card.id.replace('card-', '');
        handleAction('purchase', id);
        updateUI();
    }
});

init();
