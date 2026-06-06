import { UPGRADE_CONFIG, getUpgradeCost } from './config.js';

export const UI = {
    init(game) {
        this.game = game;
        this.energyEl = document.getElementById('energy-count');
        this.epsEl = document.getElementById('eps-count');
        this.clickTarget = document.getElementById('click-target');
        this.clickUpgradesList = document.getElementById('click-upgrades');
        this.autoUpgradesList = document.getElementById('auto-upgrades');
        this.milestoneSection = document.getElementById('milestone-section');
        this.milestonesList = document.getElementById('milestones');
        this.resetBtn = document.getElementById('reset-btn');

        this.clickTarget.addEventListener('click', () => this.game.click());
        this.resetBtn.addEventListener('click', () => this.game.reset());

        this.renderUpgradeMenus();
        this.update();
    },

    formatNumber(num) {
        if (num >= 1000000) return (num / 1000000).toFixed(1) + 'M';
        if (num >= 1000) return (num / 1000).toFixed(1) + 'K';
        return Math.floor(num).toString();
    },

    renderUpgradeMenus() {
        this.clickUpgradesList.innerHTML = '';
        UPGRADE_CONFIG.click.forEach(u => {
            const card = this.createUpgradeCard(u);
            this.clickUpgradesList.appendChild(card);
        });

        this.autoUpgradesList.innerHTML = '';
        UPGRADE_CONFIG.auto.forEach(u => {
            const card = this.createUpgradeCard(u);
            this.autoUpgradesList.appendChild(card);
        });
    },

    createUpgradeCard(upgrade) {
        const card = document.createElement('div');
        card.className = 'upgrade-card';
        card.id = `upgrade-${upgrade.id}`;
        
        const count = this.game.getState().upgrades[upgrade.id] || 0;
        const cost = getUpgradeCost(upgrade, count);
        
        card.innerHTML = `
            <span class="count">${count}</span>
            <h3>${upgrade.name}</h3>
            <p>${upgrade.power ? `+${upgrade.power} energy/click` : `+${upgrade.eps} EPS`}</p>
            <p class="cost">${this.formatNumber(cost)} Energy</p>
        `;

        card.addEventListener('click', () => this.game.buyUpgrade(upgrade.id));
        return card;
    },

    update() {
        const state = this.game.getState();
        this.energyEl.innerText = this.formatNumber(state.energy);
        this.epsEl.innerText = this.formatNumber(state.eps);

        // Update Upgrade Cards
        [...UPGRADE_CONFIG.click, ...UPGRADE_CONFIG.auto].forEach(u => {
            const card = document.getElementById(`upgrade-${u.id}`);
            if (card) {
                const cost = getUpgradeCost(u, state.upgrades[u.id]);
                const count = state.upgrades[u.id];
                card.querySelector('.count').innerText = count;
                card.querySelector('.cost').innerText = `${this.formatNumber(cost)} Energy`;
                
                if (state.energy >= cost) {
                    card.classList.add('can-afford');
                    card.classList.remove('disabled');
                } else {
                    card.classList.remove('can-afford');
                    card.classList.add('disabled');
                }
            }
        });

        // Milestone visibility
        if (state.milestones.length > 0) {
            this.milestoneSection.classList.remove('hidden');
            if (this.milestonesList.innerHTML === '') {
                this.renderMilestones();
            }
        }
    },

    renderMilestones() {
        const state = this.game.getState();
        this.milestonesList.innerHTML = '';
        state.milestones.forEach(mId => {
            const m = UPGRADE_CONFIG.milestones.find(m => m.id === mId);
            if (m) {
                const card = document.createElement('div');
                card.className = 'upgrade-card';
                card.innerHTML = `<h3>${m.name}</h3><p>${m.description}</p>`;
                this.milestonesList.appendChild(card);
            }
        });
    },

    showMilestone(m) {
        this.renderMilestones();
    }
};
