// js/gacha.js

export const ITEM_POOL = [
    { name: "Wooden Sword", rarity: "Common", rate: 0.70, power: 10 },
    { name: "Steel Blade", rarity: "Rare", rate: 0.25, power: 50 },
    { name: "Dragon Slayer", rarity: "Legendary", rate: 0.05, power: 250 }
];

export function getGachaHistory() {
    return JSON.parse(localStorage.getItem('gacha_history')) || [];
}

export function pullOne() {
    const rand = Math.random();
    let cumulative = 0;
    for (const item of ITEM_POOL) {
        cumulative += item.rate;
        if (rand <= cumulative) return item;
    }
}