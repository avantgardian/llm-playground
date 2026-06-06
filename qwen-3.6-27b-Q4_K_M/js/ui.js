const ui = {};

function formatNumber(n) {
    if (n < 1000) return Math.floor(n).toString();
    if (n < 1000000) return (n / 1000).toFixed(1) + 'K';
    if (n < 1000000000) return (n / 1000000).toFixed(1) + 'M';
    if (n < 1000000000000) return (n / 1000000000).toFixed(1) + 'B';
    return (n / 1000000000000).toFixed(1) + 'T';
}

ui.init = function () {
    const mineBtn = document.getElementById('mine-btn');
    mineBtn.addEventListener('click', (e) => {
        game.handleClick(e);
    });

    document.getElementById('save-btn').addEventListener('click', () => {
        storage.save();
    });

    document.getElementById('reset-btn').addEventListener('click', () => {
        if (confirm('Reset all progress? This cannot be undone.')) {
            storage.reset();
        }
    });

    renderUpgrades();
    update();
};

ui.update = function () {
    document.getElementById('energy-count').textContent = formatNumber(game.energy);
    document.getElementById('eps-display').textContent = `(+${formatNumber(game.eps)}/s)`;
    document.getElementById('click-power').textContent = `+${formatNumber(game.clickPower)} per click`;
    updateUpgradeCards();
};

ui.spawnParticle = function (e, amount) {
    const particle = document.createElement('div');
    particle.className = 'click-particle';
    particle.textContent = `+${formatNumber(amount)}`;

    const rect = document.getElementById('mine-btn').getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    particle.style.left = x + 'px';
    particle.style.top = y + 'px';

    document.getElementById('mine-btn').appendChild(particle);
    setTimeout(() => particle.remove(), 800);
};

function renderUpgrades() {
    const container = document.getElementById('upgrades-container');
    container.innerHTML = '';

    UPGRADES.forEach(upgrade => {
        const card = document.createElement('div');
        card.className = `upgrade-card ${upgrade.type === 'prestige' ? 'prestige' : ''}`;
        card.id = `upgrade-${upgrade.id}`;
        card.addEventListener('click', () => {
            if (buyUpgrade(upgrade.id)) {
                ui.update();
                storage.save();
            }
        });

        card.innerHTML = `
            <div class="upgrade-name">${upgrade.name}</div>
            <div class="upgrade-desc">${upgrade.desc}</div>
            <div class="upgrade-footer">
                <span class="upgrade-cost" id="cost-${upgrade.id}"></span>
                <span class="upgrade-count" id="count-${upgrade.id}"></span>
            </div>
        `;

        container.appendChild(card);
    });

    updateUpgradeCards();
}

function updateUpgradeCards() {
    UPGRADES.forEach(upgrade => {
        const card = document.getElementById(`upgrade-${upgrade.id}`);
        const costEl = document.getElementById(`cost-${upgrade.id}`);
        const countEl = document.getElementById(`count-${upgrade.id}`);

        if (upgrade.once && game.purchased[upgrade.id] >= 1) {
            card.classList.add('disabled');
            costEl.textContent = '✓ Owned';
            costEl.style.color = 'var(--success)';
            countEl.textContent = '';
            return;
        }

        const cost = getUpgradeCost(upgrade);
        costEl.textContent = `${formatNumber(cost)} Energy`;
        countEl.textContent = game.purchased[upgrade.id] > 0 ? `x${game.purchased[upgrade.id]}` : '';

        if (game.energy < cost) {
            card.classList.add('disabled');
        } else {
            card.classList.remove('disabled');
        }
    });
}

window.addEventListener('DOMContentLoaded', () => {
    storage.load();
    ui.init();
});
