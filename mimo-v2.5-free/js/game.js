const Game = {
    state: null,

    UPGRADES: [
        { id: 'drill', name: 'Drill Upgrade', desc: '+1 energy/click', type: 'click', power: 1, baseCost: 10 },
        { id: 'plasma', name: 'Plasma Cutter', desc: '+5 energy/click', type: 'click', power: 5, baseCost: 100 },
        { id: 'quantum', name: 'Quantum Extractor', desc: '+25 energy/click', type: 'click', power: 25, baseCost: 5000 },
        { id: 'solar', name: 'Solar Panel', desc: '+1 EPS', type: 'auto', power: 1, baseCost: 50 },
        { id: 'drone', name: 'Mining Drone', desc: '+5 EPS', type: 'auto', power: 5, baseCost: 300 },
        { id: 'orbital', name: 'Orbital Station', desc: '+25 EPS', type: 'auto', power: 25, baseCost: 5000 },
        { id: 'dyson', name: 'Dyson Swarm', desc: '+100 EPS', type: 'auto', power: 100, baseCost: 100000 },
        { id: 'fleet', name: 'Fleet Expansion', desc: 'Unlocks a visual milestone', type: 'milestone', power: 0, baseCost: 50000 }
    ],

    COST_MULT: 1.5,
    SAVE_INTERVAL: 10000,
    TICK_INTERVAL: 1000,

    init() {
        const saved = Storage.load();
        if (saved) {
            this.state = saved;
            if (!this.state.milestoneUnlocked) this.state.milestoneUnlocked = false;
        } else {
            this.state = this.newState();
        }
        this.startLoops();
    },

    newState() {
        const upgrades = {};
        this.UPGRADES.forEach(u => { upgrades[u.id] = 0; });
        return {
            energy: 0,
            totalEarned: 0,
            totalClicks: 0,
            upgrades,
            milestoneUnlocked: false
        };
    },

    getClickPower() {
        let power = 1;
        this.UPGRADES.filter(u => u.type === 'click').forEach(u => {
            power += u.power * this.state.upgrades[u.id];
        });
        return power;
    },

    getEPS() {
        let eps = 0;
        this.UPGRADES.filter(u => u.type === 'auto').forEach(u => {
            eps += u.power * this.state.upgrades[u.id];
        });
        return eps;
    },

    getCost(upgrade) {
        const count = this.state.upgrades[upgrade.id];
        return Math.floor(upgrade.baseCost * Math.pow(this.COST_MULT, count));
    },

    click(x, y) {
        const power = this.getClickPower();
        this.state.energy += power;
        this.state.totalEarned += power;
        this.state.totalClicks++;
        UI.showFloat(x, y, power);
        UI.render();
    },

    buyUpgrade(upgrade) {
        const cost = this.getCost(upgrade);
        if (this.state.energy < cost) return false;
        if (upgrade.type === 'milestone' && this.state.milestoneUnlocked) return false;

        this.state.energy -= cost;
        this.state.upgrades[upgrade.id]++;

        if (upgrade.type === 'milestone') {
            this.state.milestoneUnlocked = true;
            UI.showMilestone();
        }

        UI.render();
        return true;
    },

    tick() {
        const eps = this.getEPS();
        if (eps > 0) {
            this.state.energy += eps;
            this.state.totalEarned += eps;
        }
        UI.render();
    },

    startLoops() {
        setInterval(() => this.tick(), this.TICK_INTERVAL);
        setInterval(() => Storage.save(this.state), this.SAVE_INTERVAL);
        window.addEventListener('beforeunload', () => Storage.save(this.state));
    },

    reset() {
        if (!confirm('Are you sure? This will erase all progress.')) return;
        Storage.clear();
        this.state = this.newState();
        UI.hideMilestone();
        UI.render();
    }
};
