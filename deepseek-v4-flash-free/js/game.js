const UPGRADE_DEFS = {
    drill:           { name: 'Drill Upgrade',     desc: '+1 energy per click',   type: 'click',     baseCost: 15,    effect: 1,   effectLabel: '+1/click' },
    plasmaCutter:    { name: 'Plasma Cutter',      desc: '+5 energy per click',   type: 'click',     baseCost: 100,   effect: 5,   effectLabel: '+5/click' },
    quantumExtractor:{ name: 'Quantum Extractor',  desc: '+25 energy per click',  type: 'click',     baseCost: 500,   effect: 25,  effectLabel: '+25/click' },
    solarPanel:      { name: 'Solar Panel',        desc: '1 energy per second',   type: 'auto',      baseCost: 50,    effect: 1,   effectLabel: '1 EPS' },
    miningDrone:     { name: 'Mining Drone',       desc: '5 energy per second',   type: 'auto',      baseCost: 300,   effect: 5,   effectLabel: '5 EPS' },
    orbitalStation:  { name: 'Orbital Station',    desc: '25 energy per second',  type: 'auto',      baseCost: 2000,  effect: 25,  effectLabel: '25 EPS' },
    dysonSwarm:      { name: 'Dyson Swarm',        desc: '100 energy per second', type: 'auto',      baseCost: 15000, effect: 100, effectLabel: '100 EPS' },
    fleetExpansion:  { name: 'Fleet Expansion',    desc: 'Unlock a visual milestone', type: 'milestone', baseCost: 100000, effect: 0, effectLabel: 'Milestone' }
};

const UPGRADE_KEYS = Object.keys(UPGRADE_DEFS);

const Game = {
    energy: 0,
    totalClicks: 0,
    upgrades: {},
    fleetUnlocked: false,
    lastTick: 0,
    saveInterval: null,
    tickInterval: null,

    init() {
        for (const key of UPGRADE_KEYS) {
            this.upgrades[key] = 0;
        }
        const saved = Storage.load();
        if (saved) {
            this.energy = saved.energy || 0;
            this.totalClicks = saved.totalClicks || 0;
            this.fleetUnlocked = saved.fleetUnlocked || false;
            if (saved.upgrades) {
                for (const key of UPGRADE_KEYS) {
                    this.upgrades[key] = saved.upgrades[key] || 0;
                }
            }
        }
        this.lastTick = Date.now();
        this.tickInterval = setInterval(() => this.tick(), 1000);
        this.saveInterval = setInterval(() => this.save(), 10000);
        window.addEventListener('beforeunload', () => this.save());
        UI.render();
    },

    save() {
        Storage.save({
            energy: this.energy,
            upgrades: this.upgrades,
            totalClicks: this.totalClicks,
            fleetUnlocked: this.fleetUnlocked
        });
    },

    getClickPower() {
        let power = 1;
        power += this.upgrades.drill * 1;
        power += this.upgrades.plasmaCutter * 5;
        power += this.upgrades.quantumExtractor * 25;
        return power;
    },

    getEPS() {
        let eps = 0;
        eps += this.upgrades.solarPanel * 1;
        eps += this.upgrades.miningDrone * 5;
        eps += this.upgrades.orbitalStation * 25;
        eps += this.upgrades.dysonSwarm * 100;
        return eps;
    },

    getCost(key) {
        const def = UPGRADE_DEFS[key];
        const count = this.upgrades[key] || 0;
        return Math.floor(def.baseCost * Math.pow(1.5, count));
    },

    click() {
        const power = this.getClickPower();
        this.energy += power;
        this.totalClicks++;
        UI.showClickFloat(power);
        UI.render();
    },

    buy(key) {
        const def = UPGRADE_DEFS[key];
        if (!def) return false;
        const cost = this.getCost(key);
        if (this.energy < cost) return false;

        this.energy -= cost;
        this.upgrades[key]++;

        if (key === 'fleetExpansion' && !this.fleetUnlocked) {
            this.fleetUnlocked = true;
        }

        UI.render();
        this.save();
        return true;
    },

    tick() {
        const eps = this.getEPS();
        if (eps > 0) {
            this.energy += eps;
            UI.render();
        }
    }
};
