import { Storage } from './storage.js';
import { UI } from './ui.js';
import { UPGRADE_CONFIG, getUpgradeCost } from './config.js';

let gameState = {
    energy: 0,
    clickPower: 1,
    eps: 0,
    upgrades: {
        drill: 0,
        plasma: 0,
        quantum: 0,
        solar: 0,
        drone: 0,
        station: 0,
        swarm: 0,
    },
    milestones: []
};

function calculateCosts() {
    let currentClickPower = 1;
    UPGRADE_CONFIG.click.forEach(u => {
        currentClickPower += u.power * gameState.upgrades[u.id];
    });
    gameState.clickPower = currentClickPower;

    let currentEPS = 0;
    UPGRADE_CONFIG.auto.forEach(u => {
        currentEPS += u.eps * gameState.upgrades[u.id];
    });
    gameState.eps = currentEPS;
}

export const Game = {
    getState() {
        return gameState;
    },
    init() {
        const saved = Storage.load();
        if (saved) {
            gameState = { ...gameState, ...saved };
        }
        calculateCosts();
        UI.init(this);
        this.startLoops();
    },

    click() {
        gameState.energy += gameState.clickPower;
        calculateCosts();
        UI.update();
    },

    buyUpgrade(id) {
        const upgrade = [...UPGRADE_CONFIG.click, ...UPGRADE_CONFIG.auto].find(u => u.id === id);
        if (!upgrade) return;

        const cost = getUpgradeCost(upgrade, gameState.upgrades[id]);
        if (gameState.energy >= cost) {
            gameState.energy -= cost;
            gameState.upgrades[id]++;
            calculateCosts();
            UI.update();
        }
    },

    checkMilestones() {
        UPGRADE_CONFIG.milestones.forEach(m => {
            if (gameState.energy >= m.threshold && !gameState.milestones.includes(m.id)) {
                gameState.milestones.push(m.id);
                UI.showMilestone(m);
            }
        });
    },

    startLoops() {
        setInterval(() => {
            gameState.energy += gameState.eps / 10;
            calculateCosts();
            UI.update();
            this.checkMilestones();
        }, 100);

        setInterval(() => {
            Storage.save(gameState);
        }, 10000);
    },

    reset() {
        Storage.clear();
        location.reload();
    }
};

Game.init();
