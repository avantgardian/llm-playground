import { gameState, getClickPower, getAutoIncome, getUpgradeCost, handleAction, update, formatNumber, DATA } from './game.js';

const energyDisplay = document.getElementById('energy-display');
const perSecondDisplay = document.getElementById('per-second');
const perClickDisplay = document.getElementById('per-click');
const clickTarget = document.getElementById('click-target');
const upgradeContainer = document.getElementById('upgrades-container');

function updateUI() {
    energyDisplay.textContent = `Energy: ${formatNumber(gameState.energy)}`;
    perSecondDisplay.textContent = `Generation: ${formatNumber(getAutoIncome())}/s`;
    perClickDisplay.textContent = `Power: ${formatNumber(getClickPower())}/click`;

    // Update upgrades
    Object.keys(DATA).forEach(id => {
        const card = document.getElementById(`card-${id}`);
        if (card) {
            const cost = getUpgradeCost(id);
            const button = card.querySelector('button');
            const nameEl = card.querySelector('.upgrade-name');
            const countEl = card.querySelector('.upgrade-count');

            // Note: name and count might be static or dynamic
            if (nameEl) nameEl.textContent = DATA[id].name;
            if (countEl) countEl.textContent = `(${gameState.counts[id]})`;
            
            const costText = cost > 1000 ? formatNumber(cost) : cost;
            button.textContent = `Buy (${costText})`;
            button.disabled = gameState.energy < cost;
        }
    });
}

clickTarget.addEventListener('click', () => {
    handleAction('click');
    updateUI();
});

// Initialization of the UI elements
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

    // Main loop
    setInterval(() => {
        update();
        updateUI();
    }, 100);
}

// Handle purchase via event delegation or specific listeners
document.addEventListener('click', (e) => {
    if (e.target.tagName === 'BUTTON') {
        const card = e.target.closest('.upgrade-card');
        const id = card.id.replace('card-', '');
        handleAction('purchase', id);
        updateUI();
    }
});

init();
