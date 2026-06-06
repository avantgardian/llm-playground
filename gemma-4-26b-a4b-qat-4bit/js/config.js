export const UPGRADE_CONFIG = {
    click: [
        { id: 'drill', name: 'Drill Upgrade', baseCost: 15, multiplier: 1.5, power: 1, type: 'click' },
        { id: 'plasma', name: 'Plasma Cutter', baseCost: 100, multiplier: 1.5, power: 5, type: 'click' },
        { id: 'quantum', name: 'Quantum Extractor', baseCost: 1000, multiplier: 1.5, power: 25, type: 'click' },
    ],
    auto: [
        { id: 'solar', name: 'Solar Panel', baseCost: 50, multiplier: 1.5, eps: 1, type: 'auto' },
        { id: 'drone', name: 'Mining Drone', baseCost: 250, multiplier: 1.5, eps: 5, type: 'auto' },
        { id: 'station', name: 'Orbital Station', baseCost: 1000, multiplier: 1.5, eps: 25, type: 'auto' },
        { id: 'swarm', name: 'Dyson Swarm', baseCost: 10000, multiplier: 1.5, eps: 100, type: 'auto' },
    ],
    milestones: [
        { id: 'fleet', name: 'Fleet Expansion', threshold: 100000, description: 'A massive fleet expands your reach!' }
    ]
};

export function getUpgradeCost(upgrade, count) {
    return Math.floor(upgrade.baseCost * Math.pow(upgrade.multiplier, count));
}
