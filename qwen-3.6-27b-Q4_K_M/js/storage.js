const storage = {};

const SAVE_KEY = 'voidminer_save';
const SAVE_INTERVAL = 10000;

storage.load = function () {
    const data = localStorage.getItem(SAVE_KEY);
    if (!data) return false;

    try {
        const save = JSON.parse(data);
        game.energy = save.energy || 0;
        game.clickPower = save.clickPower || 1;
        game.eps = save.eps || 0;
        game.fleetUnlocked = save.fleetUnlocked || false;

        if (save.purchased) {
            UPGRADES.forEach(u => {
                game.purchased[u.id] = save.purchased[u.id] || 0;
            });
        }
        return true;
    } catch (e) {
        return false;
    }
};

storage.save = function () {
    const save = {
        energy: game.energy,
        clickPower: game.clickPower,
        eps: game.eps,
        fleetUnlocked: game.fleetUnlocked,
        purchased: { ...game.purchased },
        timestamp: Date.now()
    };

    localStorage.setItem(SAVE_KEY, JSON.stringify(save));
    showSaveStatus();
};

storage.reset = function () {
    localStorage.removeItem(SAVE_KEY);
    game.energy = 0;
    game.clickPower = 1;
    game.eps = 0;
    game.fleetUnlocked = false;
    UPGRADES.forEach(u => { game.purchased[u.id] = 0; });
    ui.update();
};

function showSaveStatus() {
    const el = document.getElementById('save-status');
    el.textContent = 'Saved!';
    setTimeout(() => { el.textContent = ''; }, 2000);
}

setInterval(() => { storage.save(); }, SAVE_INTERVAL);

window.addEventListener('beforeunload', () => { storage.save(); });
