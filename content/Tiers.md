---
title: Tiers
---

Tiers are repeatable upgrades whose price grows with each purchase, and each tier is more expensive than the last. There are 2 types: **Mei Tiers**, bought with Meis, and **ƒ Tiers**, bought with ƒ.

Every tier **produces the tier below it**, and the lowest tier produces the currency itself. Buying tiers therefore snowballs into more production.

## Tier Flowchart

Arrows show the direction of production. Each node shows the tier number, name and base cost.

```mermaid
flowchart TB
    subgraph MEI["Mei Tiers (cost: Meis)"]
        direction TB
        M40["40. Mei Omniverse<br/>1e50"] --> M39["39. Mei Pantheon<br/>1e48.5"]
        M39 --> M38["38. Mei Deity<br/>1e47"]
        M38 --> M37["37. Mei Multiverse<br/>1e45.5"]
        M37 --> M36["36. Mei Dimension<br/>1e44"]
        M36 --> M35["35. Mei Universe<br/>1e42.5"]
        M35 --> M34["34. Mei Cluster<br/>1e41"]
        M34 --> M33["33. Mei Nebula<br/>1e39.5"]
        M33 --> M32["32. Mei Galaxy<br/>1e38"]
        M32 --> M31["31. Mei Solar System<br/>1e36.5"]
        M31 --> M30["30. Mei Star<br/>1e35"]
        M30 --> M29["29. Mei Moon<br/>1e33.5"]
        M29 --> M28["28. Mei Planet<br/>1e32"]
        M28 --> M27["27. Mei Continent<br/>1e30.5"]
        M27 --> M26["26. Mei Nation<br/>1e29"]
        M26 --> M25["25. Mei Metropolis<br/>1e27.5"]
        M25 --> M24["24. Mei City<br/>1e26"]
        M24 --> M23["23. Mei Town<br/>1e24.5"]
        M23 --> M22["22. Mei Village<br/>1e23"]
        M22 --> M21["21. Mei Mall<br/>1e21.5"]
        M21 --> M20["20. Mei Factory<br/>1e20"]
        M20 --> M19["19. Mei Workshop<br/>1e19"]
        M19 --> M18["18. Mei Festival<br/>1e18"]
        M18 --> M17["17. Mei Parade<br/>1e17"]
        M17 --> M16["16. Mei Crowd<br/>1e16"]
        M16 --> M15["15. Mei Gang<br/>1e15"]
        M15 --> M14["14. Mei Mob<br/>1e14"]
        M14 --> M13["13. Mei Squad<br/>1e13"]
        M13 --> M12["12. Mei Duo<br/>1e12"]
        M12 --> M11["11. Boss Mei<br/>1e11"]
        M11 --> M10["10. Manager Mei<br/>1e10"]
        M10 --> M9["9. Engineer Mei<br/>1e9"]
        M9 --> M8["8. Artist Mei<br/>1e8"]
        M8 --> M7["7. Chef Mei<br/>1e7"]
        M7 --> M6["6. Worker Mei<br/>1e6"]
        M6 --> M5["5. Intern Mei<br/>1e5"]
        M5 --> M4["4. Student Mei<br/>1e4"]
        M4 --> M3["3. Kid Mei<br/>1e3"]
        M3 --> M2["2. Toddler Mei<br/>100"]
        M2 --> M1["1. Baby Mei<br/>10"]
    end

    M1 ==>|"produces"| MEIS(["Meis (currency)"])
    MEIS -.->|"spent on"| M1

    MEIS ==>|"Fuse a run of 1e61+ Meis"| FE(["ƒ (currency)"])

    subgraph FT["ƒ Tiers (cost: ƒ)"]
        direction TB
        F14["14. Origin Mei<br/>1.07e16"] --> F13["13. Zero Mei<br/>8.92e14"]
        F13 --> F12["12. Axiom Mei<br/>7.43e13"]
        F12 --> F11["11. Nexus Mei<br/>6.19e12"]
        F11 --> F10["10. Aether Mei<br/>5.16e11"]
        F10 --> F9["9. Vortex Mei<br/>4.30e10"]
        F9 --> F8["8. Lattice Mei<br/>3.58e9"]
        F8 --> F7["7. Mirror Mei<br/>2.99e8"]
        F7 --> F6["6. Rift Mei<br/>2.49e7"]
        F6 --> F5["5. Echo Mei<br/>2.07e6"]
        F5 --> F4["4. Prism Mei<br/>1.73e5"]
        F4 --> F3["3. Shard Mei<br/>1.44e4"]
        F3 --> F2["2. Fragment Mei<br/>1,200"]
        F2 --> F1["1. Fractal Mei<br/>100"]
    end

    F1 ==>|"produces"| FE
    FE -.->|"spent on"| F1
```

## Mei Tiers

Mei tiers are the default tiers. There are **40** of them, and you use them to progress through the mid-game and late-game.

- **Currency:** Costs Meis. Tier 1 (Baby Mei) is the only tier that produces Meis directly, and every other tier produces the one below it.
- **Unlocking:** A tier appears once you have bought at least one of the tier before it.
- **Base cost:** Tiers 1–20 cost `10^tier`. After tier 20 the exponent grows by 1.5 per tier, up to `1e50` at tier 40.
- **Cost growth:** Each purchase multiplies the price by `1.28 + 0.03 × (tier − 1)`, capped at **×1.75**. The cap is reached at tier 17 and above.
- **Purchase limit:** Each tier can be bought **150** times, then it shows MAXED.
- **Milestones:** Every **10** purchases of a tier multiplies that tier's output by **×1.25**, up to 16 times. Milestone Mastery adds +0.02 per rank to the ×1.25.
- **Discounts:** Bulk Deals (−1.2% per level), Merchants (−0.5% each) and the Haggler skill (−1% per rank) reduce prices, up to a maximum of −60%.
- **Resets:** Merging resets all Mei tiers back to one Baby Mei.

## ƒ Tiers

ƒ tiers are a more advanced way to buy tiers, and there are **14** of them. See [[Currencies]] for how ƒ works.

- **Currency:** Costs **ƒ**, which you earn by fusing a run of at least 1e61 Meis. Tier 1 (Fractal Mei) is the only tier that produces ƒ, at a base rate of 0.05 per second, and every other tier produces the one below it.
- **Unlocking:** The tiers can only be used after your first fusion. As with Mei tiers, each one appears once you have bought the tier before it.
- **Base cost:** `100 × 12^(tier − 1)`, so each tier costs 12× the previous one.
- **Cost growth:** Each purchase multiplies the price by `1.45 + 0.035 × (tier − 1)`, capped at **×1.9**. The cap is reached at tier 14.
- **Purchase limit:** Each tier can be bought **100** times.
- **Milestones:** Every **10** purchases of a tier multiplies that tier's output by **×1.5**, up to 10 times.
- **Boost to Meis:** Your total lifetime ƒ boosts all Mei production and click power, so ƒ tiers help the main game too.
- **Upgrades:** Fractal Bargain lowers ƒ tier prices by 1.5% per level (max 40% off in total), and Prism Engine and Aether Lens increase ƒ production and the ƒ boost.
- **Resets:** Fusing resets your Mei run, but your ƒ tiers are kept.

| ƒ Tier | Name | Base cost | Growth |
| :-: | :--- | :-: | :-: |
| 1 | Fractal Mei | 100 | ×1.45 |
| 2 | Fragment Mei | 1,200 | ×1.485 |
| 3 | Shard Mei | 1.44e4 | ×1.52 |
| 4 | Prism Mei | 1.73e5 | ×1.555 |
| 5 | Echo Mei | 2.07e6 | ×1.59 |
| 6 | Rift Mei | 2.49e7 | ×1.625 |
| 7 | Mirror Mei | 2.99e8 | ×1.66 |
| 8 | Lattice Mei | 3.58e9 | ×1.695 |
| 9 | Vortex Mei | 4.30e10 | ×1.73 |
| 10 | Aether Mei | 5.16e11 | ×1.765 |
| 11 | Nexus Mei | 6.19e12 | ×1.8 |
| 12 | Axiom Mei | 7.43e13 | ×1.835 |
| 13 | Zero Mei | 8.92e14 | ×1.87 |
| 14 | Origin Mei | 1.07e16 | ×1.9 |
