---
title: Meis
---

Collectible Meis are distinct from the starter [[Currencies|Meis currency]]. Every Mei provides a `bonus` stat and belongs to a rarity tier defined in `RARITIES` (with higher tiers aliased via `RARITY_ALIASES`).

## How to Obtain Meis

- **Opening Packs (`PACK_LIST`):** Every pack can drop any Mei; higher-tier packs raise luck and minimum rarity (`luck`, `minRarity`). Odds scale using each Mei's rarity weight or explicit `oneIn` value (with `SCALE_TOP = 1e63` scaling for ultra-rare entries).
- **Wandering Meis:** Random on-screen spawns (`WANDER_CHANCE = 0.04`, modified by the `scouts` skill rank and `luck`) that grant Meis currency, trigger a frenzy (`FRENZY_TIME`, `FRENZY_MULT`), and award a Mei discovery.
- **Special Luck Drops:** Packs with high luck also roll a separate rare chance (using `SPECIAL_LUCK_POWER`) at special sets/items (`F.SETS`).
- **Merging & Reality Fusion:** Merging (`MERGE_DIVISOR = 500000`) and Reality Fusion (`FUSE_MIN`) convert run progress into permanent multipliers and unlock higher progression toward rarer rolls.

## Common

| Name | Bonus | Rarity | Obtain |
| :--- | :--- | :--- | :--- |
| Glowing Mei | 0.01 | Weight 100 | Packs / Wandering Mei |
| Golden Mei | 0.015 | Weight 100 | Packs / Wandering Mei |
| Pastel Mei | 0.008 | Weight 100 | Packs / Wandering Mei |
| Sleepy Mei | 0.009 | Weight 100 | Packs / Wandering Mei |
| Bubble Mei | 0.01 | Weight 100 | Packs / Wandering Mei |
| Cotton Mei | 0.009 | Weight 100 | Packs / Wandering Mei |
| Peachy Mei | 0.01 | Weight 100 | Packs / Wandering Mei |
| Cloudy Mei | 0.008 | Weight 100 | Packs / Wandering Mei |
| Sprinkle Mei | 0.012 | Weight 100 | Packs / Wandering Mei |
| Toasty Mei | 0.009 | Weight 100 | Packs / Wandering Mei |
| Lemon Mei | 0.011 | Weight 100 | Packs / Wandering Mei |
| Berry Mei | 0.012 | Weight 100 | Packs / Wandering Mei |

## Uncommon

| Name | Bonus | Rarity | Obtain |
| :--- | :--- | :--- | :--- |
| Slime Mei | 0.018 | Weight 45 | Packs / Wandering Mei |
| Fuzzy Mei | 0.016 | Weight 45 | Packs / Wandering Mei |
| Frosty Mei | 0.018 | Weight 45 | Packs / Wandering Mei |
| Minty Mei | 0.02 | Weight 45 | Packs / Wandering Mei |
| Mochi Mei | 0.017 | Weight 45 | Packs / Wandering Mei |
| Jelly Mei | 0.019 | Weight 45 | Packs / Wandering Mei |
| Bamboo Mei | 0.016 | Weight 45 | Packs / Wandering Mei |
| Candy Mei | 0.02 | Weight 45 | Packs / Wandering Mei |
| Mossy Mei | 0.017 | Weight 45 | Packs / Wandering Mei |
| Pixel Mei | 0.018 | Weight 45 | Packs / Wandering Mei |

## Rare

| Name | Bonus | Rarity | Obtain |
| :--- | :--- | :--- | :--- |
| Cosmic Mei | 0.04 | Weight 10 | Packs / Wandering Mei |
| Lava Mei | 0.035 | Weight 10 | Packs / Wandering Mei |
| Electric Mei | 0.045 | Weight 10 | Packs / Wandering Mei |
| Crystal Mei | 0.05 | Weight 10 | Packs / Wandering Mei |
| Ocean Mei | 0.038 | Weight 10 | Packs / Wandering Mei |
| Thunder Mei | 0.042 | Weight 10 | Packs / Wandering Mei |
| Aurora Mei | 0.048 | Weight 10 | Packs / Wandering Mei |
| Coral Mei | 0.037 | Weight 10 | Packs / Wandering Mei |
| Amber Mei | 0.04 | Weight 10 | Packs / Wandering Mei |
| Ghost Mei | 0.044 | Weight 10 | Packs / Wandering Mei |
| Opal Mei | 0.05 | Weight 10 | Packs / Wandering Mei |

## Epic

| Name | Bonus | Rarity | Obtain |
| :--- | :--- | :--- | :--- |
| Rainbow Mei | 0.07 | Tier weight | Packs / Wandering Mei |
| Neon Mei | 0.065 | Tier weight | Packs / Wandering Mei |
| Shadow Mei | 0.075 | Tier weight | Packs / Wandering Mei |
| Sakura Mei | 0.08 | Tier weight | Packs / Wandering Mei |
| Vaporwave Mei | 0.07 | Tier weight | Packs / Wandering Mei |
| Stardust Mei | 0.068 | Tier weight | Packs / Wandering Mei |
| Royal Mei | 0.075 | Tier weight | Packs / Wandering Mei |
| Cyber Mei | 0.072 | Tier weight | Packs / Wandering Mei |
| Inferno Mei | 0.08 | Tier weight | Packs / Wandering Mei |

## Legendary

| Name | Bonus | Rarity | Obtain |
| :--- | :--- | :--- | :--- |
| Void Mei | 0.1 | Tier weight | Packs / Wandering Mei |
| Diamond Mei | 0.14 | Tier weight | Packs / Wandering Mei |
| Solar Mei | 0.11 | Tier weight | Packs / Wandering Mei |
| Lunar Mei | 0.12 | Tier weight | Packs / Wandering Mei |
| Dragon Mei | 0.13 | Tier weight | Packs / Wandering Mei |
| Titan Mei | 0.12 | Tier weight | Packs / Wandering Mei |
| Storm Mei | 0.11 | Tier weight | Packs / Wandering Mei |
| Oracle Mei | 0.15 | Tier weight | Packs / Wandering Mei |

## Mythical

| Name | Bonus | Rarity | Obtain |
| :--- | :--- | :--- | :--- |
| Angelic Mei | 0.2 | Tier weight | Packs / Wandering Mei |
| Glitched Mei | 0.25 | Tier weight | Packs / Wandering Mei |
| Phoenix Mei | 0.22 | Tier weight | Packs / Wandering Mei |
| Quantum Mei | 0.28 | Tier weight | Packs / Wandering Mei |
| Mirage Mei | 0.21 | Tier weight | Packs / Wandering Mei |
| World Tree Mei | 0.24 | Tier weight | Packs / Wandering Mei |
| Paradox Mei | 0.27 | Tier weight | Packs / Wandering Mei |
| Starforged Mei | 0.3 | Tier weight | Packs / Wandering Mei |

## Divine

| Name | Bonus | Rarity | Obtain |
| :--- | :--- | :--- | :--- |
| Ancient Mei | 0.35 | Tier weight | Packs / Wandering Mei |
| Seraph Mei | 0.38 | Tier weight | Packs / Wandering Mei |
| Chrono Mei | 0.42 | Tier weight | Packs / Wandering Mei |
| Halo Mei | 0.36 | Tier weight | Packs / Wandering Mei |
| Empyrean Mei | 0.4 | Tier weight | Packs / Wandering Mei |
| Ascended Mei | 0.45 | Tier weight | Packs / Wandering Mei |

## Celestial

| Name | Bonus | Rarity | Obtain |
| :--- | :--- | :--- | :--- |
| Prismatic Mei | 0.5 | Weight 0.5 | Packs / Wandering Mei |
| Galactic Mei | 0.55 | Weight 0.5 | Packs / Wandering Mei |
| Nebula Mei | 0.6 | Weight 0.5 | Packs / Wandering Mei |
| Supernova Mei | 0.58 | Weight 0.5 | Packs / Wandering Mei |
| Quasar Mei | 0.52 | Weight 0.5 | Packs / Wandering Mei |
| Pulsar Mei | 0.56 | Weight 0.5 | Packs / Wandering Mei |

## Exotic

| Name | Bonus | Rarity | Obtain |
| :--- | :--- | :--- | :--- |
| Infinity Mei | 0.75 | Weight 0.12 | Packs / Wandering Mei |
| Eclipse Mei | 0.85 | Weight 0.12 | Packs / Wandering Mei |
| Timeless Mei | 0.8 | Weight 0.12 | Packs / Wandering Mei |
| Multiverse Mei | 0.9 | Weight 0.12 | Packs / Wandering Mei |
| Overmind Mei | 0.95 | Weight 0.12 | Packs / Wandering Mei |

## Transcendent

| Name | Bonus | Rarity | Obtain |
| :--- | :--- | :--- | :--- |
| Omega Mei | 1.1 | Tier weight | Packs / Wandering Mei |
| Genesis Mei | 1.3 | Tier weight | Packs / Wandering Mei |
| Apex Mei | 1.2 | Tier weight | Packs / Wandering Mei |
| Ultima Mei | 1.5 | Tier weight | Packs / Wandering Mei |

## SECRET

| Name | Bonus | Rarity | Obtain |
| :--- | :--- | :--- | :--- |
| ??? Mei | 1 | Tier weight | Packs / Wandering Mei |
| Mei.exe | 1.5 | Tier weight | Packs / Wandering Mei |
| Error Mei | 1.4 | Tier weight | Packs / Wandering Mei |
| Mei 404 | 1.2 | Tier weight | Packs / Wandering Mei |
| Null Mei | 1.8 | Tier weight | Packs / Wandering Mei |

## Uber

| Name | Bonus | Rarity | Obtain |
| :--- | :--- | :--- | :--- |
| Devil Mei | 2 | 1 in 5e7 | Packs / Wandering Mei |
| Centurial Mei | 2.1 | 1 in 8e7 | Packs / Wandering Mei |
| Sidereum Mei | 2.2 | 1 in 1e8 | Packs / Wandering Mei |
| Celestial Mei | 2.3 | 1 in 1.2e8 | Packs / Wandering Mei |
| Deity Mei | 2.4 | 1 in 1.5e8 | Packs / Wandering Mei |
| Godforsaken Mei | 2.6 | 1 in 2.5e8 | Packs / Wandering Mei |
| Unreal Mei | 2.7 | 1 in 5e8 | Packs / Wandering Mei |
| Omniscient Mei | 2.9 | 1 in 7.5e8 | Packs / Wandering Mei |
| Forbidden Mei | 3 | 1 in 1e9 | Packs / Wandering Mei |
| Theoretical Mei | 3.2 | 1 in 3e9 | Packs / Wandering Mei |

## Impossible (Alias)

| Name | Bonus | Rarity | Obtain |
| :--- | :--- | :--- | :--- |
| Immeasurable Mei | 4 | 1 in 6e9 | Packs / Wandering Mei |
| Hunter Mei | 4.2 | 1 in 8e9 | Packs / Wandering Mei |
| Omega Prime Mei | 4.5 | 1 in 1e10 | Packs / Wandering Mei |
| Ascendent Mei | 4.7 | 1 in 1.11e10 | Packs / Wandering Mei |
| Unmatched Mei | 5 | 1 in 1.5e10 | Packs / Wandering Mei |
| Infinite Mei | 5.4 | 1 in 2.5e10 | Packs / Wandering Mei |
| Praiseworthy Mei | 5.8 | 1 in 3.15e10 | Packs / Wandering Mei |

## Unobtainable (Alias)

| Name | Bonus | Rarity | Obtain |
| :--- | :--- | :--- | :--- |
| Monolith Mei | 7 | 1 in 1e11 | Packs / Wandering Mei |
| Aquatic Mei | 7.5 | 1 in 3.37e11 | Packs / Wandering Mei |
| Absolute Mei | 8 | 1 in 1e12 | Packs / Wandering Mei |
| Arcane Mei | 9 | 1 in 3.3e13 | Packs / Wandering Mei |
| Liminal Mei | 9.5 | 1 in 1e14 | Packs / Wandering Mei |
| Ultimate Mei | 10 | 1 in 1.75e14 | Packs / Wandering Mei |
| Beyond Mei | 11 | 1 in 3.5e14 | Packs / Wandering Mei |
| Immortal Mei | 11.5 | 1 in 5e14 | Packs / Wandering Mei |
| Zenith Mei | 12 | 1 in 7.05e14 | Packs / Wandering Mei |
| Paradox Prime Mei | 13 | 1 in 8e14 | Packs / Wandering Mei |

## Inexistent (Alias)

| Name | Bonus | Rarity | Obtain |
| :--- | :--- | :--- | :--- |
| Universal Mei | 15 | 1 in 1e15 | Packs / Wandering Mei |
| Indescribable Mei | 16 | 1 in 2.5e15 | Packs / Wandering Mei |
| Diamond Prime Mei | 17 | 1 in 1e16 | Packs / Wandering Mei |
| Starscourge Mei | 18 | 1 in 5e16 | Packs / Wandering Mei |
| Virtual Mei | 19 | 1 in 1e17 | Packs / Wandering Mei |
| Unfathomable Mei | 20 | 1 in 2e17 | Packs / Wandering Mei |
| Exponential Mei | 22 | 1 in 4e17 | Packs / Wandering Mei |

## Unnatural (Alias) & Higher Tiers

| Name | Bonus | Rarity | Obtain |
| :--- | :--- | :--- | :--- |
| Undefined Mei | 24 | 1 in 6e17 | Packs / Wandering Mei |
| Unknowable Mei | 26 | 1 in 1e18 | Packs / Wandering Mei |
| Universal Manipulating Mei | 28 | 1 in 1.2e20 | Packs / Wandering Mei |
| Universe Corruption Mei | 30 | 1 in 3.03e20 | Packs / Wandering Mei |
| Chromatic Mei | 32 | 1 in 7.07e20 | Packs / Wandering Mei |
| Permafrost Mei | 34 | 1 in 1e21 | Packs / Wandering Mei |
| Absurd Mei | — | — | Packs / Wandering Mei |
