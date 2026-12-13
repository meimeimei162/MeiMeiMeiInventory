---
title: Meis
---

Collectible Meis are separate from the starter [[Currencies|Meis currency]]. Every Mei is a **mutation** that adds a permanent bonus to your production and click power, and each one belongs to a rarity tier. There are **210 mutations** across **22 rarity tiers**.

## How Bonuses Work

- Each owned copy of a Mei adds its **Bonus** (0.01 = +1%).
- Only the first **10 copies** of each Mei count.
- Total multiplier = `1 + (sum of all bonuses) × (1 + Gene Lab × 0.03 + Gene Splice × 0.04)`, capped at **×100,000**.
- This multiplier applies to both production and click power.

## How to Obtain Meis

| Source | Details |
| :--- | :--- |
| **Mei Packs** | Every pack can drop any Mei. Better packs have more luck and a higher focus tier. See [Packs](#packs). |
| **ƒ Packs** | Same mutation pool with much higher luck, plus a separate chance for a [Special Mei](#special-meis). |
| **Mutation Event** | Every 60–120 seconds there is a **20%** chance (+1.2% per Scout, +2% per Scout's Eye rank) that one random Mei is granted. It rolls with Starter Pack weights and your current luck. |

**Wandering Meis** (golden Meis that appear on screen) do **not** give Meis. Once one spawns, you have 12 seconds to click it. It has a **55%** chance to give currency, and a **45%** chance to start a Frenzy (×7 production for 20s, extended by Frenzy Master and Frenzy Fuel). The first one appears after about 45 seconds, then every 80–160 seconds (shortened by Hunters).

## Rarity & Odds

Each tier has a base weight **per Mei**. Mei Statues (merging) and ƒ (fusion) raise your pack luck over time. The percentages below are approximate and assume luck ×1 with no focus bonus.

| # | Tier | Weight (per Mei) | Approx. tier chance |
| :-: | :--- | :--- | :--- |
| 1 | Common | 1000 | 62.7% |
| 2 | Uncommon | 450 | 24.2% |
| 3 | Rare | 160 | 9.3% |
| 4 | Epic | 60 | 2.7% |
| 5 | Legendary | 20 | 0.81% |
| 6 | Mythical | 6 | 0.24% |
| 7 | Divine | 1.8 | 0.056% |
| 8 | Celestial | 0.5 | 0.016% |
| 9 | Exotic | 0.12 | 0.0032% |
| 10 | Transcendent | 0.02 | 0.00045% |
| 11 | SECRET | 0.003 | 0.00008% |
| 12–22 | Uber → Nonpareil | By "1 in X" (see below) | — |

### "1 in X" Mei odds

Tiers 12 and above use a **nominal "1 in X"** value. This is the number shown in the in-game Collection menu.

- The real roll odds are compressed. A Mei with nominal odds `N` is actually rolled at about `1 in 5×10⁷ × 40,000^p`, where `p = ln(N / 5×10⁷) / ln(10⁶³ / 5×10⁷)`.
- Examples: Devil Mei (nominal 5×10⁷) is really 1 in 5×10⁷, Forbidden Mei (nominal 1×10⁹) is about 1 in 6.4×10⁷, and Omnipotent Mei (nominal 1×10⁶³) is about 1 in 2×10¹².
- Mei above 1×10⁶³ (Ouroboros, Akashic, Eschaton, MeiMei) go past that 2×10¹² cap and are rarer still.
- Pack luck scales higher tiers more strongly: `weight × luck^((tier − 1) × 0.25)`.
- In the Collection menu, undiscovered tier 11+ Meis show "Unknown rarity".

### Tier name aliases

Some tiers were renamed in-game. Older notes may use the previous names.

| In-game name | Previous name |
| :--- | :--- |
| Eldritch | Impossible |
| Abyssal | Unobtainable |
| Primordial | Inexistent |
| Ineffable | Unnatural |
| Cataclysmic | Super-Impossible |
| Apotheosis | Strongly-Impossible |

## Packs

Pack weight = `Mei weight × (luck^((tier − 1) × 0.25)) × focus`. The focus multiplier is `1 + (focus tier − 1) × 0.12`, applied to Meis of the focus tier or higher.

| Pack | Cost | Luck | Focus tier |
| :--- | :--- | :--- | :--- |
| Starter | 5M | ×0.9 | Common |
| Basic | 250M | ×1 | Common |
| Royal | 25B | ×1.25 | Common |
| Cosmic | 2.5T | ×1.4 | Uncommon |
| Void | 2.5e15 | ×1.6 | Rare |
| Divine | 2.5e18 | ×1.8 | Epic |
| Infinity | 2.5e22 | ×2 | Legendary |
| Omega | 2.5e27 | ×2.2 | Mythical |
| Eclipse | 2.5e32 | ×2.4 | Divine |
| Genesis | 2.5e38 | ×2.6 | Celestial |
| Paradox | 2.5e45 | ×2.8 | Exotic |
| Final | 2.5e55 | ×3 | Transcendent |
| Uber | 2.5e62 | ×3.2 | Uber |
| Eldritch | 2.5e70 | ×3.4 | Eldritch |
| Abyssal | 2.5e78 | ×3.6 | Abyssal |
| Primordial | 2.5e85 | ×3.8 | Primordial |
| Ineffable | 2.5e91 | ×4 | Ineffable |
| Cataclysmic | 2.5e95 | ×8 | Cataclysmic |
| Apotheosis | 2.5e98 | ×25 | Apotheosis |
| Ouroboros | 2.5e110 | ×30 | Ouroboros |
| Akashic | 2.5e125 | ×35 | Akashic |
| Eschaton | 2.5e145 | ×40 | Eschaton |
| Mei | 1e300 | ×1500 | None |

Pack luck is multiplied by `1 +` the following bonuses:

- Lucky Charm: +3% per level
- Scholars: +0.5% each
- Fortune skill: +4% per rank
- Anomalies set bonus

Prices are reduced by Packers (−0.6% each) and Pack Saver (−1% per rank), up to −25%.

### ƒ Packs

| Pack | Cost (ƒ) | Luck | Focus tier | Special chance |
| :--- | :--- | :--- | :--- | :--- |
| Fortune | 2,500 | ×100 | Celestial | 0.2% |
| Fate | 50,000 | ×250 | SECRET | 0.5% |
| Fable | 800,000 | ×600 | Abyssal | 1.2% |
| Fantasia | 15M | ×1,500 | Cataclysmic | 3% |
| Fathom | 400M | ×4,000 | Ouroboros | 7.5% |
| Finality | 15B | ×12,000 | Akashic | 15% |

Special chance is checked once per pack opened, and Collector's Eye adds +0.1% per level (max 50%).

## Common

Weight 1000 each.

| Name | Bonus |
| :--- | :--- |
| Pastel Mei | 0.008 |
| Cloudy Mei | 0.008 |
| Sleepy Mei | 0.009 |
| Cotton Mei | 0.009 |
| Toasty Mei | 0.009 |
| Glowing Mei | 0.01 |
| Bubble Mei | 0.01 |
| Peachy Mei | 0.01 |
| Honey Mei | 0.01 |
| Lemon Mei | 0.011 |
| Sunny Mei | 0.011 |
| Sprinkle Mei | 0.012 |
| Berry Mei | 0.012 |
| Golden Mei | 0.015 |

## Uncommon

Weight 450 each.

| Name | Bonus |
| :--- | :--- |
| Fuzzy Mei | 0.016 |
| Bamboo Mei | 0.016 |
| Mochi Mei | 0.017 |
| Mossy Mei | 0.017 |
| Seashell Mei | 0.017 |
| Slime Mei | 0.018 |
| Frosty Mei | 0.018 |
| Pixel Mei | 0.018 |
| Lilac Mei | 0.018 |
| Jelly Mei | 0.019 |
| Minty Mei | 0.02 |
| Candy Mei | 0.02 |

## Rare

Weight 160 each.

| Name | Bonus |
| :--- | :--- |
| Lava Mei | 0.035 |
| Coral Mei | 0.037 |
| Ocean Mei | 0.038 |
| Cosmic Mei | 0.04 |
| Amber Mei | 0.04 |
| Ember Mei | 0.041 |
| Thunder Mei | 0.042 |
| Ghost Mei | 0.044 |
| Electric Mei | 0.045 |
| Sapphire Mei | 0.046 |
| Aurora Mei | 0.048 |
| Crystal Mei | 0.05 |
| Opal Mei | 0.05 |

## Epic

Weight 60 each.

| Name | Bonus |
| :--- | :--- |
| Neon Mei | 0.065 |
| Stardust Mei | 0.068 |
| Rainbow Mei | 0.07 |
| Vaporwave Mei | 0.07 |
| Cyber Mei | 0.072 |
| Twilight Mei | 0.074 |
| Shadow Mei | 0.075 |
| Royal Mei | 0.075 |
| Sakura Mei | 0.08 |
| Inferno Mei | 0.08 |

## Legendary

Weight 20 each.

| Name | Bonus |
| :--- | :--- |
| Void Mei | 0.1 |
| Solar Mei | 0.11 |
| Storm Mei | 0.11 |
| Lunar Mei | 0.12 |
| Titan Mei | 0.12 |
| Dragon Mei | 0.13 |
| Valkyrie Mei | 0.135 |
| Diamond Mei | 0.14 |
| Oracle Mei | 0.15 |

## Mythical

Weight 6 each.

| Name | Bonus |
| :--- | :--- |
| Angelic Mei | 0.2 |
| Mirage Mei | 0.21 |
| Phoenix Mei | 0.22 |
| World Tree Mei | 0.24 |
| Glitched Mei | 0.25 |
| Chimera Mei | 0.26 |
| Paradox Mei | 0.27 |
| Quantum Mei | 0.28 |
| Starforged Mei | 0.3 |

## Divine

Weight 1.8 each.

| Name | Bonus |
| :--- | :--- |
| Ancient Mei | 0.35 |
| Halo Mei | 0.36 |
| Seraph Mei | 0.38 |
| Empyrean Mei | 0.4 |
| Chrono Mei | 0.42 |
| Archon Mei | 0.43 |
| Ascended Mei | 0.45 |

## Celestial

Weight 0.5 each.

| Name | Bonus |
| :--- | :--- |
| Prismatic Mei | 0.5 |
| Quasar Mei | 0.52 |
| Comet Mei | 0.54 |
| Galactic Mei | 0.55 |
| Pulsar Mei | 0.56 |
| Supernova Mei | 0.58 |
| Nebula Mei | 0.6 |

## Exotic

Weight 0.12 each.

| Name | Bonus |
| :--- | :--- |
| Infinity Mei | 0.75 |
| Timeless Mei | 0.8 |
| Eclipse Mei | 0.85 |
| Wormhole Mei | 0.88 |
| Multiverse Mei | 0.9 |
| Overmind Mei | 0.95 |

## Transcendent

Weight 0.02 each.

| Name | Bonus |
| :--- | :--- |
| Omega Mei | 1.1 |
| Apex Mei | 1.2 |
| Genesis Mei | 1.3 |
| Singularity Mei | 1.4 |
| Ultima Mei | 1.5 |

## SECRET

Weight 0.003 each.

| Name | Bonus |
| :--- | :--- |
| ??? Mei | 1 |
| Mei 404 | 1.2 |
| Error Mei | 1.4 |
| Mei.exe | 1.5 |
| Mei.zip | 1.6 |
| Null Mei | 1.8 |

## Uber

| Name | Bonus | Nominal odds |
| :--- | :--- | :--- |
| Devil Mei | 2 | 1 in 5e7 |
| Hexed Mei | 2.05 | 1 in 6.5e7 |
| Centurial Mei | 2.1 | 1 in 8e7 |
| Sidereum Mei | 2.2 | 1 in 1e8 |
| Celestial Mei | 2.3 | 1 in 1.2e8 |
| Deity Mei | 2.4 | 1 in 1.5e8 |
| Cryptic Mei | 2.5 | 1 in 2e8 |
| Godforsaken Mei | 2.6 | 1 in 2.5e8 |
| Unreal Mei | 2.7 | 1 in 5e8 |
| Radiant Mei | 2.8 | 1 in 6e8 |
| Omniscient Mei | 2.9 | 1 in 7.5e8 |
| Forbidden Mei | 3 | 1 in 1e9 |
| Theoretical Mei | 3.2 | 1 in 3e9 |
| Wrathful Mei | 3.3 | 1 in 3.5e9 |
| Hellfire Mei | 3.4 | 1 in 4e9 |
| Eventide Mei | 3.5 | 1 in 5e9 |

## Eldritch

| Name | Bonus | Nominal odds |
| :--- | :--- | :--- |
| Immeasurable Mei | 4 | 1 in 6e9 |
| Hunter Mei | 4.2 | 1 in 8e9 |
| Whisper Mei | 4.4 | 1 in 9e9 |
| Omega Prime Mei | 4.5 | 1 in 1e10 |
| Ascendent Mei | 4.7 | 1 in 1.11e10 |
| Unmatched Mei | 5 | 1 in 1.5e10 |
| Gibbering Mei | 5.2 | 1 in 1.3e10 |
| Infinite Mei | 5.4 | 1 in 2.5e10 |
| Eyeless Mei | 5.6 | 1 in 2e10 |
| Praiseworthy Mei | 5.8 | 1 in 3.15e10 |
| Wraith Mei | 6.2 | 1 in 1.8e10 |
| Madness Mei | 6.4 | 1 in 2.2e10 |
| Hollowed Mei | 6.6 | 1 in 2.8e10 |

## Abyssal

| Name | Bonus | Nominal odds |
| :--- | :--- | :--- |
| Monolith Mei | 7 | 1 in 1e11 |
| Aquatic Mei | 7.5 | 1 in 3.37e11 |
| Pressure Mei | 7.8 | 1 in 5e11 |
| Absolute Mei | 8 | 1 in 1e12 |
| Leviathan Mei | 8.5 | 1 in 6e12 |
| Anglerfish Mei | 8.8 | 1 in 2e12 |
| Arcane Mei | 9 | 1 in 3.3e13 |
| Kraken Mei | 9.2 | 1 in 2e13 |
| Liminal Mei | 9.5 | 1 in 1e14 |
| Trenchlight Mei | 9.8 | 1 in 4e13 |
| Ultimate Mei | 10 | 1 in 1.75e14 |
| Sunless Mei | 10.5 | 1 in 3e14 |
| Beyond Mei | 11 | 1 in 3.5e14 |
| Immortal Mei | 11.5 | 1 in 5e14 |
| Zenith Mei | 12 | 1 in 7.05e14 |
| Drowned Crown Mei | 12.5 | 1 in 6e14 |
| Paradox Prime Mei | 13 | 1 in 8e14 |

## Primordial

| Name | Bonus | Nominal odds |
| :--- | :--- | :--- |
| Universal Mei | 15 | 1 in 1e15 |
| Primeval Mei | 15.5 | 1 in 5e15 |
| Indescribable Mei | 16 | 1 in 2.5e15 |
| Diamond Prime Mei | 17 | 1 in 1e16 |
| Starscourge Mei | 18 | 1 in 5e16 |
| Virtual Mei | 19 | 1 in 1e17 |
| Unfathomable Mei | 20 | 1 in 2e17 |
| Firstlight Mei | 20.5 | 1 in 8e16 |
| Protostar Mei | 21 | 1 in 3e16 |
| Quark Mei | 21.5 | 1 in 1.5e17 |
| Exponential Mei | 22 | 1 in 4e17 |
| Big Bang Mei | 23 | 1 in 3e17 |

## Ineffable

| Name | Bonus | Nominal odds |
| :--- | :--- | :--- |
| Undefined Mei | 24 | 1 in 6e17 |
| Hushed Mei | 25 | 1 in 3e18 |
| Unknowable Mei | 26 | 1 in 1e18 |
| Unspoken Mei | 27 | 1 in 5e19 |
| Universal Manipulating Mei | 28 | 1 in 1.2e20 |
| Universe Corruption Mei | 30 | 1 in 3.03e20 |
| Chromatic Mei | 32 | 1 in 7.07e20 |
| Permafrost Mei | 34 | 1 in 1e21 |
| Absurd Mei | 36 | 1 in 1e22 |
| Unwritten Mei | 37 | 1 in 4e22 |
| Miraculous Mei | 38 | 1 in 5e23 |
| Undead Mei | 40 | 1 in 1e24 |
| Apex Prime Mei | 42 | 1 in 1e25 |
| Oblivion Mei | 44 | 1 in 5e25 |
| System Error Mei | 45 | 1 in 1e26 |
| Nameless Mei | 46 | 1 in 5e27 |
| Gilded Mei | 48 | 1 in 1e28 |

## Cataclysmic

| Name | Bonus | Nominal odds |
| :--- | :--- | :--- |
| Impossible Mei | 55 | 1 in 1e39 |
| Quantum Prime Mei | 60 | 1 in 5e40 |
| Extinction Mei | 62 | 1 in 2e40 |
| Transcendent Prime Mei | 65 | 1 in 2.1e41 |
| Worldbreaker Mei | 68 | 1 in 3e41 |
| Ragnarok Mei | 70 | 1 in 1e42 |
| Void Prime Mei | 75 | 1 in 1e44 |
| Doomsday Mei | 78 | 1 in 5e43 |
| Armageddon Mei | 80 | 1 in 1e43 |

## Apotheosis

| Name | Bonus | Nominal odds |
| :--- | :--- | :--- |
| Multiverse-Shattering Mei | 100 | 1 in 5e45 |
| Demigod Mei | 115 | 1 in 1e49 |
| Omniverse-Incinerating Mei | 120 | 1 in 1e51 |
| Ascension Mei | 130 | 1 in 1e52 |
| Crystallized Mei | 140 | 1 in 1e54 |
| Olympian Mei | 145 | 1 in 1e56 |
| Pantheon Mei | 150 | 1 in 5e57 |
| Celestial Prime Mei | 170 | 1 in 8e60 |
| Creator Mei | 175 | 1 in 1e60 |
| Godhood Mei | 185 | 1 in 5e62 |
| Omnipotent Mei | 200 | 1 in 1e63 |

## Ouroboros

| Name | Bonus | Nominal odds |
| :--- | :--- | :--- |
| Looping Mei | 260 | 1 in 1e66 |
| Eternal Return Mei | 300 | 1 in 1e68 |
| Cyclic Mei | 320 | 1 in 3e69 |
| Tail Eater Mei | 340 | 1 in 1e70 |
| Samsara Mei | 400 | 1 in 1e72 |
| Perpetual Mei | 425 | 1 in 1e73 |
| Reborn Mei | 450 | 1 in 1e74 |

## Akashic

| Name | Bonus | Nominal odds |
| :--- | :--- | :--- |
| Archive Mei | 500 | 1 in 1e77 |
| Chronicle Mei | 600 | 1 in 1e79 |
| Lorekeeper Mei | 650 | 1 in 1e80 |
| Codex Mei | 750 | 1 in 1e82 |
| Prophecy Mei | 820 | 1 in 1e83 |
| Omniscribe Mei | 900 | 1 in 1e85 |
| Scripture Mei | 950 | 1 in 3e86 |

## Eschaton

| Name | Bonus | Nominal odds |
| :--- | :--- | :--- |
| Terminus Mei | 2000 | 1 in 1e90 |
| Alpha-Omega Mei | 4000 | 1 in 1e96 |

## Nonpareil

| Name | Bonus | Nominal odds |
| :--- | :--- | :--- |
| MeiMei | 1000 | 1 in 1e300 |

## Special Meis

Special Meis are **not** normal mutations. They are only found in **ƒ [[Packs]]** through the separate special chance, and they are tracked under **Specials** in ƒ mode.

- There are 4 sets of 6 Meis each (24 total).
- Each owned copy adds its bonus, capped at **5 copies** per Mei.
- Completing a set (owning at least one of every Mei in it) multiplies that set's bonus by **×1.25**.
- Which Mei drops is weighted by position in the set: 100, 50, 22, 9, 3, 1.
- Higher pack luck improves the odds of the later (rarer) Meis in a set.

| Set | Bonus applies to | Bonus scale |
| :--- | :--- | :--- |
| Zodiac | Production | ×1 |
| Elemental | Click power (and ƒ clicks) | ×1 |
| Relics | ƒ production | ×0.6 |
| Anomalies | Pack luck | ×0.15 |

| Position | Weight | Base bonus (×1 scale) |
| :-: | :-: | :-: |
| 1 | 100 | 0.04 |
| 2 | 50 | 0.07 |
| 3 | 22 | 0.11 |
| 4 | 9 | 0.17 |
| 5 | 3 | 0.26 |
| 6 | 1 | 0.40 |

| Set | 1 | 2 | 3 | 4 | 5 | 6 |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| Zodiac | Aries Mei | Taurus Mei | Gemini Mei | Leo Mei | Libra Mei | Pisces Mei |
| Elemental | Flame Mei | Tide Mei | Gale Mei | Stone Mei | Frost Mei | Volt Mei |
| Relics | Cracked Relic Mei | Gilded Relic Mei | Runic Relic Mei | Void Relic Mei | Solar Relic Mei | Eternal Relic Mei |
| Anomalies | Static Mei | Ripple Mei | Fold Mei | Tear Mei | Collapse Mei | Rewrite Mei |

Actual bonus per Mei = base bonus × set scale. For example, Eternal Relic Mei gives 0.40 × 0.6 = 0.24.
