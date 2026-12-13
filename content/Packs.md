---
title: Packs
---

Packs are the main way to roll collectible [[Meis]]. Every pack can drop any Mei. Better packs have higher luck and a **focus tier** that boosts the odds of that tier and everything above it. Lower tiers are never removed from the pool.

## Opening Packs

- **Batch sizes:** Open **1**, **5**, **10**, or **25** at once. The button at the top of the pack menu cycles through the sizes.
- **Affordability:** If you can't afford the full batch, the game opens as many as you can afford.
- **Animations:** Multi-opens show every card at once, and the best Mei gets a zoom. Click anywhere to skip. You can turn animations off in **Auto & Settings**.
- **Auto-open:** Press **Auto** on a pack to select it for auto-opening, then turn on **Auto Open Packs** in **Auto & Settings**.
  - It opens your selected pack using your current batch size.
  - It runs once per automation tick (1 second at base speed), and Overclock and Overdrive make it faster.
  - It pauses while a reveal is playing.
- **Goals:** Opening packs completes goals, and each completed goal gives +1.5% production.

| Goal | Packs opened |
| :--- | :--- |
| First Pull | 1 |
| Gambler | 50 |
| Pack Addict | 500 |
| Pack Mogul | 2,500 |
| Pack Legend | 10,000 |

## How Odds & Luck Work

Each Mei's chance is its base weight (see [[Meis]]) multiplied by two pack effects:

`weight × luck^((tier − 1) × 0.25) × focus`

- **Luck scaling:** Luck is raised to a power that grows with the tier number, so higher tiers benefit far more than lower ones. A luck of ×40 multiplies an Eschaton (tier 21) Mei's weight by 40⁵, about 102 million, but Common stays ×1.
- **Focus boost:** Meis at the pack's focus tier or higher get an extra `1 + (focus tier − 1) × 0.12` multiplier. For example, the Eschaton Pack has a ×3.4 focus boost.
- **Starter Pack:** Its luck is below ×1, so it actually makes rare tiers *less* likely than the base odds. Luck bonuses can bring it back above ×1.
- **1-in-X Meis:** Uber and higher tiers use compressed 1-in-X odds. See the odds section of [[Meis]].
- **Duplicates:** Rolling a Mei you already own adds another copy. Only the first 10 copies of each Mei count toward your bonus.

### Luck bonuses

The luck shown on a pack is its base luck × `(1 + bonuses)`:

| Source | Bonus |
| :--- | :--- |
| Lucky Charm upgrade | +3% per level (max 25) |
| Scholars | +0.5% each (max 25) |
| Fortune skill | +4% per rank (max 5) |
| Anomalies special set | Set bonus (see [[Meis]]) |

### Price reductions

| Source | Discount |
| :--- | :--- |
| Packers | −0.6% each (max 25) |
| Pack Saver skill | −1% per rank (max 5) |

Together these give a maximum of **−20%** off pack prices.

## Pack List

| Pack | Cost | Luck | Focus tier | Focus boost |
| :--- | :--- | :-: | :--- | :-: |
| Starter Pack | 5M | ×0.9 | Common | ×1.00 |
| Basic Pack | 250M | ×1 | Common | ×1.00 |
| Royal Pack | 25B | ×1.25 | Common | ×1.00 |
| Cosmic Pack | 2.5T | ×1.4 | Uncommon | ×1.12 |
| Void Pack | 2.5e15 | ×1.6 | Rare | ×1.24 |
| Divine Pack | 2.5e18 | ×1.8 | Epic | ×1.36 |
| Infinity Pack | 2.5e22 | ×2 | Legendary | ×1.48 |
| Omega Pack | 2.5e27 | ×2.2 | Mythical | ×1.60 |
| Eclipse Pack | 2.5e32 | ×2.4 | Divine | ×1.72 |
| Genesis Pack | 2.5e38 | ×2.6 | Celestial | ×1.84 |
| Paradox Pack | 2.5e45 | ×2.8 | Exotic | ×1.96 |
| Final Pack | 2.5e55 | ×3 | Transcendent | ×2.08 |
| Uber Pack | 2.5e62 | ×3.2 | Uber | ×2.32 |
| Eldritch Pack | 2.5e70 | ×3.4 | Eldritch | ×2.44 |
| Abyssal Pack | 2.5e78 | ×3.6 | Abyssal | ×2.56 |
| Primordial Pack | 2.5e85 | ×3.8 | Primordial | ×2.68 |
| Ineffable Pack | 2.5e91 | ×4 | Ineffable | ×2.80 |
| Cataclysmic Pack | 2.5e95 | ×8 | Cataclysmic | ×2.92 |
| Apotheosis Pack | 2.5e98 | ×25 | Apotheosis | ×3.04 |
| Ouroboros Pack | 2.5e110 | ×30 | Ouroboros | ×3.16 |
| Akashic Pack | 2.5e125 | ×35 | Akashic | ×3.28 |
| Eschaton Pack | 2.5e145 | ×40 | Eschaton | ×3.40 |
| Mei Pack | 1e300 | ×1500 | None | — |

The **Mei Pack** costs 1e300, which is the currency cap, so you can only afford it at the cap unless you have price reductions. Its focus tier is higher than any real tier, so it gets no focus boost, only the huge ×1500 luck.

## ƒ Packs

Once you unlock ƒ, the **ƒ Packs** menu in ƒ mode sells a second set of packs for **ƒ** instead of Meis.

- They roll from the **same Mei pool** with extreme luck.
- Each pack opened also has a separate chance to drop a **Special Mei** (see [[Meis]]).
- ƒ pack prices are not affected by Packers or Pack Saver.

| Pack | Cost (ƒ) | Luck | Focus tier | Focus boost | Special chance |
| :--- | :--- | :-: | :--- | :-: | :-: |
| Fortune Pack | 2,500 | ×100 | Celestial | ×1.84 | 0.2% |
| Fate Pack | 50,000 | ×250 | SECRET | ×2.20 | 0.5% |
| Fable Pack | 800,000 | ×600 | Abyssal | ×2.56 | 1.2% |
| Fantasia Pack | 15M | ×1,500 | Cataclysmic | ×2.92 | 3% |
| Fathom Pack | 400M | ×4,000 | Ouroboros | ×3.16 | 7.5% |
| Finality Pack | 15B | ×12,000 | Akashic | ×3.28 | 15% |

- **Luck:** ƒ packs use the same luck bonuses as above, plus **Fortune Thread** (+5% per level, max 20).
- **Special chance:** It is rolled once per pack opened. **Collector's Eye** adds +0.1% per level (max 15), and the total is capped at 50%.
- **Which special drops:** The drop is weighted by position in its set, and higher luck slightly favors the rarer ones.

## Notes

- **Mutation events:** The random "Mei mutated" events are not packs, but they roll using **Starter Pack** weights and your current luck.
- **Wandering Meis:** They never give Meis. They give currency or a Frenzy.
