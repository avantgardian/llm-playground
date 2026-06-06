const UI = {
    formatNumber(n) {
        if (n < 1000) return Math.floor(n).toString();
        const suffixes = ['', 'K', 'M', 'B', 'T', 'Qa', 'Qi'];
        const tier = Math.min(Math.floor(Math.log10(Math.max(n, 1)) / 3), suffixes.length - 1);
        const suffix = suffixes[tier];
        const scale = Math.pow(10, tier * 3);
        const scaled = n / scale;
        if (scaled < 10) return scaled.toFixed(1) + suffix;
        if (scaled < 100) return scaled.toFixed(1) + suffix;
        return Math.floor(scaled) + suffix;
    },

    render() {
        document.getElementById('energy-amount').textContent = this.formatNumber(Game.energy);
        document.getElementById('eps-amount').textContent = this.formatNumber(Game.getEPS());
        this.renderUpgrades();
        this.renderPlanet();
    },

    renderPlanet() {
        const container = document.getElementById('click-area');
        if (Game.fleetUnlocked) {
            container.classList.add('fleet-unlocked');
        } else {
            container.classList.remove('fleet-unlocked');
        }
    },

    renderUpgrades() {
        const container = document.getElementById('upgrades-container');
        container.innerHTML = '';

        const groups = {
            click: { label: 'Click Power', items: [] },
            auto: { label: 'Auto Generators', items: [] },
            milestone: { label: 'Milestone', items: [] }
        };

        for (const key of UPGRADE_KEYS) {
            const def = UPGRADE_DEFS[key];
            groups[def.type].items.push(key);
        }

        for (const group of Object.values(groups)) {
            if (group.items.length === 0) continue;

            const header = document.createElement('h3');
            header.className = 'upgrade-group-header';
            header.textContent = group.label;
            container.appendChild(header);

            for (const key of group.items) {
                const def = UPGRADE_DEFS[key];
                const count = Game.upgrades[key];
                const cost = Game.getCost(key);
                const canAfford = Game.energy >= cost;
                const isMilestone = def.type === 'milestone';
                const isBought = isMilestone && count > 0;

                const card = document.createElement('div');
                card.className = 'upgrade-card';

                const info = document.createElement('div');
                info.className = 'upgrade-info';

                const nameEl = document.createElement('div');
                nameEl.className = 'upgrade-name';
                nameEl.textContent = def.name;

                const effectEl = document.createElement('div');
                effectEl.className = 'upgrade-effect';
                if (def.type === 'click') {
                    const total = Game.getClickPower();
                    effectEl.textContent = `${def.effectLabel}  (${total}/click)`;
                } else if (def.type === 'auto') {
                    const total = Game.getEPS();
                    effectEl.textContent = `${def.effectLabel}  (${total} EPS)`;
                } else {
                    effectEl.textContent = '✦ Unlocks a special visual';
                }

                const levelEl = document.createElement('div');
                levelEl.className = 'upgrade-level';
                if (!isMilestone) {
                    levelEl.textContent = `Level ${count}`;
                } else {
                    levelEl.textContent = isBought ? 'Unlocked' : 'Locked';
                }

                info.appendChild(nameEl);
                info.appendChild(effectEl);
                info.appendChild(levelEl);

                const actions = document.createElement('div');
                actions.className = 'upgrade-actions';

                const costEl = document.createElement('div');
                costEl.className = 'upgrade-cost';
                costEl.textContent = `${this.formatNumber(cost)} Energy`;

                const btn = document.createElement('button');
                btn.className = 'upgrade-btn';

                if (isBought) {
                    btn.textContent = 'Unlocked';
                    btn.disabled = true;
                    btn.classList.add('milestone-bought');
                } else {
                    btn.textContent = isMilestone ? 'Unlock' : 'Buy';
                    btn.disabled = !canAfford;
                    btn.addEventListener('click', () => {
                        Game.buy(key);
                    });
                }

                actions.appendChild(costEl);
                actions.appendChild(btn);

                card.appendChild(info);
                card.appendChild(actions);
                container.appendChild(card);
            }
        }
    },

    showClickFloat(value) {
        const btn = document.getElementById('click-button');
        const rect = btn.getBoundingClientRect();
        const el = document.createElement('div');
        el.id = 'click-power-float';
        el.textContent = `+${this.formatNumber(value)}`;
        el.style.left = (rect.left + rect.width / 2 - 20) + 'px';
        el.style.top = (rect.top + rect.height / 2 - 10) + 'px';
        document.body.appendChild(el);
        setTimeout(() => el.remove(), 800);
    }
};

document.getElementById('click-button').addEventListener('click', () => Game.click());

document.addEventListener('DOMContentLoaded', () => Game.init());
