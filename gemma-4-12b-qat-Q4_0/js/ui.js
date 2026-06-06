import { gameState, handleClick, buyUpgrade, getPassiveIncome, formatNumber } from './game.js';
import { saveGame } from './storage.js';

const energyDisplay = document.getElementById('energy-count');
const incomeDisplay = document.getElementById('income-count');
const clickTarget = document.getElementById('click-target');
const upgradesContainer = document.getElementById('upgrades-container');
const milestoneMessage = document.getElementById('milestone-message');

const initUI = () => {
    // Render Upgrades
    gameState.upgrades.forEach(upgrade => {
        const card = document.createElement('div');
        card.className = 'upgrade-card';
        card.innerHTML = `
            <div class="upgrade-info">
                <div class="upgrade-name">${upgrade.name}</div>
                <div class="upgrade-cost">Cost: ${formatNumber(upgrade.cost)}</div>
            </div>
            <div class="upgrade-count">${upgrade.count}</div>
        `;
        
        card.onclick = () => {
            if (buyUpgrade(upgrade.id)) {
                updateUI();
            }
        };
        upgradesContainer.appendChild(card);
    });

    // Initial UI Update
    updateUI();

    // Click Listener
    clickTarget.addEventListener('click', () => {
        handleClick();
        updateUI();
    });

    // Game Loop
    setInterval(() => {
        const income = getPassiveIncome();
        gameState.energy += income;
        updateUI();
    }, 1000);

    // Auto Save
    setInterval(saveGame, 10000);
    
    // Save on close
    window.addEventListener('beforeunload', saveGame);
};

const updateUI = () => {
    energyDisplay.innerText = formatNumber(gameState.energy);
    incomeDisplay.innerText = formatNumber(getPassiveIncome());

    // Update Upgrade Cards
    const cards = upgradesContainer.querySelectorAll('.upgrade-card');
    gameState.upgrades.forEach((upgrade, index) => {
        if (cards[index]) {
            const costEl = cards[index].querySelector('.upgrade-cost');
            const countEl = cards[index].querySelector('.upgrade-count');
            costEl.innerText = `Cost: ${formatNumber(upgrade.cost)}`;
            countEl.innerText = upgrade.count;
            
            // Visual feedback for affordability
            if (gameState.energy >= upgrade.cost) {
                cards[index].style.borderColor = '#00d4ff';
            } else {
                cards[index].style.borderColor = 'transparent';
            }
        }
    });

    if (gameState.milestoneReached) {
        milestoneMessage.innerText = "FLEET EXPANSION COMPLETE - THE STARS ARE YOURS";
    }
};

// Start Game
import { initGame } from './game.js';
initGame();
initUI();
