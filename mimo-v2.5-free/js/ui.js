const UI = {
    els: {},

    init() {
        this.els.energy = document.getElementById('energy');
        this.els.eps = document.getElementById('eps');
        this.els.clickPower = document.getElementById('clickPower');
        this.els.totalClicks = document.getElementById('totalClicks');
        this.els.totalEarned = document.getElementById('totalEarned');
        this.els.clickUpgrades = document.getElementById('clickUpgrades');
        this.els.autoUpgrades = document.getElementById('autoUpgrades');
        this.els.milestoneSection = document.getElementById('milestoneSection');
        this.els.mineButton = document.getElementById('mineButton');
        this.els.resetBtn = document.getElementById('resetBtn');

        this.createStars();
        this.buildUpgrades();
        this.bindEvents();

        if (Game.state.milestoneUnlocked) this.showMilestone();
        this.render();
    },

    createStars() {
        const container = document.getElementById('stars');
        for (let i = 0; i < 120; i++) {
            const star = document.createElement('div');
            star.className = 'star';
            const size = Math.random() * 2 + 1;
            star.style.width = size + 'px';
            star.style.height = size + 'px';
            star.style.left = Math.random() * 100 + '%';
            star.style.top = Math.random() * 100 + '%';
            star.style.animationDelay = Math.random() * 3 + 's';
            star.style.animationDuration = (Math.random() * 2 + 2) + 's';
            container.appendChild(star);
        }
    },

    buildUpgrades() {
        Game.UPGRADES.forEach(u => {
            const card = this.createCard(u);
            if (u.type === 'click' || u.type === 'milestone') {
                this.els.clickUpgrades.appendChild(card);
            } else {
                this.els.autoUpgrades.appendChild(card);
            }
        });
    },

    createCard(upgrade) {
        const card = document.createElement('div');
        card.className = 'upgrade-card';
        card.dataset.id = upgrade.id;
        card.innerHTML = `
            <div class="upgrade-name">${upgrade.name}</div>
            <div class="upgrade-effect">${upgrade.desc}</div>
            <div class="upgrade-cost" data-cost></div>
            <div class="upgrade-owned" data-owned></div>
        `;
        card.addEventListener('click', (e) => {
            if (Game.buyUpgrade(upgrade)) {
                card.classList.add('purchased');
            }
        });
        return card;
    },

    render() {
        this.els.energy.textContent = this.format(Game.state.energy);
        const eps = Game.getEPS();
        this.els.eps.textContent = eps > 0 ? this.format(eps) + ' EPS' : '';
        this.els.clickPower.textContent = '+' + this.format(Game.getClickPower()) + ' per click';
        this.els.totalClicks.textContent = this.format(Game.state.totalClicks, true);
        this.els.totalEarned.textContent = this.format(Game.state.totalEarned);

        Game.UPGRADES.forEach(u => {
            const card = document.querySelector(`.upgrade-card[data-id="${u.id}"]`);
            if (!card) return;
            const cost = Game.getCost(u);
            const owned = Game.state.upgrades[u.id];
            const canAfford = Game.state.energy >= cost;
            const maxed = u.type === 'milestone' && Game.state.milestoneUnlocked;

            card.querySelector('[data-cost]').textContent = maxed ? 'UNLOCKED' : 'Cost: ' + this.format(cost);
            card.querySelector('[data-owned]').textContent = owned > 0 ? 'Owned: ' + owned : '';
            card.classList.toggle('locked', !canAfford && !maxed);
        });
    },

    showFloat(x, y, amount) {
        const el = document.createElement('div');
        el.className = 'click-float';
        el.textContent = '+' + this.format(amount);
        el.style.left = (x - 20) + 'px';
        el.style.top = (y - 20) + 'px';
        document.body.appendChild(el);
        setTimeout(() => el.remove(), 800);
    },

    showMilestone() {
        this.els.milestoneSection.style.display = 'block';
    },

    hideMilestone() {
        this.els.milestoneSection.style.display = 'none';
    },

    format(n, exact = false) {
        if (exact) {
            if (n >= 1e12) return (n / 1e12).toFixed(1) + 'T';
            if (n >= 1e9) return (n / 1e9).toFixed(1) + 'B';
            if (n >= 1e6) return (n / 1e6).toFixed(1) + 'M';
            if (n >= 1e3) return (n / 1e3).toFixed(1) + 'K';
            return Math.floor(n).toString();
        }
        if (n >= 1e12) return (n / 1e12).toFixed(2) + 'T';
        if (n >= 1e9) return (n / 1e9).toFixed(2) + 'B';
        if (n >= 1e6) return (n / 1e6).toFixed(2) + 'M';
        if (n >= 1e3) return (n / 1e3).toFixed(2) + 'K';
        return Math.floor(n).toString();
    },

    bindEvents() {
        this.els.mineButton.addEventListener('click', (e) => {
            Game.click(e.clientX, e.clientY);
        });

        this.els.resetBtn.addEventListener('click', () => {
            Game.reset();
        });

        document.addEventListener('keydown', (e) => {
            if (e.code === 'Space') {
                e.preventDefault();
                const rect = this.els.mineButton.getBoundingClientRect();
                Game.click(rect.left + rect.width / 2, rect.top + rect.height / 2);
            }
        });
    }
};

document.addEventListener('DOMContentLoaded', () => {
    Game.init();
    UI.init();
});
