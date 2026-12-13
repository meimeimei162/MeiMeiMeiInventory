---
title: Packs
---

Packs are the primary way to roll collectible [[Meis]]. Every pack can drop any Mei, while higher-tier packs increase `luck` and `minRarity`.

## Opening Options

- **Batch sizes (`OPEN`):** Players can open **1**, **5**, **10**, or **25** packs at once.
- **Auto-open:** Supported directly from the pack menu (`autoBuy` / auto-open toggle).
- **Pricing & discounts:** Pack prices scale using `packPrice(pack)` and can be lowered through pack-saving upgrades/skills (such as `Pack Saver`).

## How Odds & Luck Work

- **Base odds:** Each Mei rolls from its rarity tier weight in `RARITIES` or its explicit `oneIn` denominator (with ultra-rare scaling using `SCALE_TOP = 1e63`).
- **Luck scaling:** `currentLuck` and `luckBonus` shift roll weights (`packWeights`) toward rarer tiers without removing lower tiers from the pool.
- **Special luck drops:** Packs with high luck also roll a separate rare chance (using `SPECIAL_LUCK_POWER`) for special sets and items (`F.SETS`).

## Pack List (`PACK_LIST`)

| ID | Pack Name | Base Cost | Luck | Min Rarity |
| :--- | :--- | :--- | :--- | :--- |
| `starter` | Starter Pack | 5 | — | — |
| `basic` | Basic Pack | — | — | — |
| — | — | — | — | — |
