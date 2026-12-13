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

##
