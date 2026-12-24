# Canonical M5 Mascot — 51/51 Utilization Map (`E1`–`E51`)

> **Source of Truth:** Synced verbatim with `MASCOT_51_COVERAGE` exported by `flow-engine-tauri/src/lib/mascotDirector.ts`.
>
> **Coverage Status:** **`51 / 51` active (`100%`)** — zero orphaned sprites, zero random idle flicker (`detPick()` deterministic routing), silky dual-layer `220–240ms` crossfade transitions, `0.0%` idle CPU at rest, and **zero `PET_WHISPERS` click-repeat text**.

## Summary by Priority Tier

| Tier | Count | Role in The Flow Engine |
|---|---:|---|
| **Tier 1 · Hero** | `18` | High-frequency flagship moments across Focus, Mini-HUD, Debrief, Break, Leak escalation (`E49`), and Technique hover casts |
| **Tier 2 · Telemetry** | `26` | Deterministic circadian, streak, duration, soundscape, leak count, and strong-day momentum pools |
| **Tier 3 · Contextual** | `7` | Dedicated modal/page emblems (`FocusShieldModal`, `ReflectionsModal`, `LedgerPage`, late wind-down, record debrief) |
| **Total** | **`51`** | **Every key in `MASCOT_SPRITES` (`E1`–`E51`) wired live** |

## Complete 51-Row Live Routing Table

| Code | Name | Live App Surface(s) | Exact Trigger Condition | Priority Tier |
|---|---|---|---|---|
| **E1** | Serious Lock-In | `FocusPage`, `MiniHudView` | 5m warning (<60m sprint) | Tier 1 · Hero |
| **E2** | 30s Panic | `FocusPage`, `MiniHudView` | 2 attention leaks pool | Tier 2 · Telemetry |
| **E3** | Smug Victory | `DebriefModal` | Clean sprint 20–44m (0 leaks) | Tier 2 · Telemetry |
| **E4** | Cozy Tea Break | `FocusPage`, `MiniHudView`, `TechniqueDioramaCard` | Break <15m · Pomodoro hover cast | Tier 1 · Hero |
| **E5** | Melted 90m | `FocusPage`, `MiniHudView` | Late idle 16:00–23:59 with 0 sprints | Tier 2 · Telemetry |
| **E6** | Leak Detective | `FocusPage`, `MiniHudView` | 1 attention leak pool | Tier 2 · Telemetry |
| **E7** | CEO Deep Work | `FocusPage`, `MiniHudView` | Streak >=3d standby · 45–74m focus pool | Tier 2 · Telemetry |
| **E8** | Hyped Final Min | `FocusPage`, `MiniHudView` | Final 60s crunch (<45m) | Tier 1 · Hero |
| **E9** | Zen Tea Master | `FocusPage`, `MiniHudView` | Brownian noise ON · Long break >=15m pool | Tier 2 · Telemetry |
| **E10** | 2 AM Night-Owl | `FocusPage`, `MiniHudView` | 00:00–04:59 standby & running focus | Tier 2 · Telemetry |
| **E11** | Curious Tilt | `FocusPage`, `MiniHudView`, `TechniqueDioramaCard` | Midday standby pool · Pomodoro hover cast | Tier 1 · Hero |
| **E12** | Side-Eye | `FocusPage`, `MiniHudView` | Late idle 16:00–23:59 with 0 sprints | Tier 1 · Hero |
| **E13** | Betrayal | `FocusPage`, `MiniHudView`, `DebriefModal` | 2 leaks pool · Early finish >=15m | Tier 2 · Telemetry |
| **E14** | Forgiveness | `FocusPage`, `MiniHudView` | Standard active focus <45m pool | Tier 1 · Hero |
| **E15** | Stretch Yawn | `FocusPage`, `MiniHudView`, `TechniqueDioramaCard` | Break <15m · Late idle 0 sprints · 52/17 cast | Tier 2 · Telemetry |
| **E16** | Early Bird | `FocusPage`, `MiniHudView` | Morning standby 05:00–08:59 pool | Tier 2 · Telemetry |
| **E17** | Starry Record | `DebriefModal`, `FocusPage` | New record debrief · Pet star pool | Tier 3 · Contextual |
| **E18** | Proud Glow | `CelebrateDayModal`, `FocusPage` | 100% flow score >=60m · Pet star pool | Tier 2 · Telemetry |
| **E19** | Comeback | `FocusPage`, `MiniHudView` | Morning standby 05:00–08:59 pool | Tier 2 · Telemetry |
| **E20** | Chef Cook | `FocusPage`, `MiniHudView`, `TechniqueDioramaCard` | Sustained focus 45–74m · Pomodoro hover cast | Tier 1 · Hero |
| **E21** | Archmage | `FocusPage`, `MiniHudView`, `TechniqueDioramaCard` | Ultradian focus 75–119m · Ultradian cast | Tier 1 · Hero |
| **E22** | 40Hz Visor | `FocusPage`, `MiniHudView` | 40Hz Gamma binaural audio ON | Tier 2 · Telemetry |
| **E23** | Watchmaker | `FocusPage`, `MiniHudView`, `TechniqueDioramaCard` | Midday standby pool · 52/17 hover cast | Tier 1 · Hero |
| **E24** | Judge Gavel | `FocusPage`, `MiniHudView`, `DebriefModal` | 1 leak pool · Debrief with 1–2 leaks | Tier 1 · Hero |
| **E25** | Shield Knight | `FocusShieldModal` | Focus Shield enabled | Tier 3 · Contextual |
| **E26** | Tiny Violin | `FocusPage`, `MiniHudView` | Late idle 16:00–23:59 with 0 sprints | Tier 2 · Telemetry |
| **E27** | Tab Sweeper | `FocusPage`, `MiniHudView` | Standard active focus <45m pool | Tier 2 · Telemetry |
| **E28** | Espresso Jitter | `FocusPage`, `MiniHudView` | Night owl >=2 sprints · Running 3+ sprints | Tier 2 · Telemetry |
| **E29** | Firefighter | `FocusPage`, `MiniHudView` | 5m warning on >=60m marathon | Tier 2 · Telemetry |
| **E30** | Heavyweight | `FocusPage`, `MiniHudView` | Giant >=120m standby · 75–119m focus pool | Tier 2 · Telemetry |
| **E31** | Megaphone | `FocusPage`, `MiniHudView` | Midday standby pool · Final 60s (3+ sprints) | Tier 2 · Telemetry |
| **E32** | Rain Parasol | `FocusPage`, `MiniHudView`, `TechniqueDioramaCard` | Warm Rain ON (focus/break) · 52/17 cast | Tier 1 · Hero |
| **E33** | Confetti Cannon | `CelebrateDayModal`, `FocusPage` | Default day celebration · Pet star pool | Tier 2 · Telemetry |
| **E34** | Streak Monarch | `FocusPage`, `CelebrateDayModal`, `AnalyticsModal` | Day streak >=3d | Tier 1 · Hero |
| **E35** | Silk Wind-Down | `CelebrateDayModal` | Late celebration 22:00–04:59 | Tier 3 · Contextual |
| **E36** | Proof Archivist | `DebriefModal` | Default debrief fallback (<20m clean) | Tier 3 · Contextual |
| **E37** | Noir Auditor | `FocusPage`, `MiniHudView` | 1 attention leak pool | Tier 2 · Telemetry |
| **E38** | Ledger Accountant | `LedgerPage` | Ledger header emblem | Tier 3 · Contextual |
| **E39** | Quill Diarist | `CelebrateDayModal`, `ReflectionsModal` | Evening reflection journal (Step 1) | Tier 3 · Contextual |
| **E40** | Incense Monk | `FocusPage`, `MiniHudView`, `TechniqueDioramaCard` | Long break >=15m · 52/17 hover cast | Tier 1 · Hero |
| **E41** | White-Flag Truce | `FocusShieldModal` | Focus Shield paused | Tier 3 · Contextual |
| **E42** | Undo Traveler | `FocusPage`, `MiniHudView` | Midday standby pool | Tier 2 · Telemetry |
| **E43** | Auto-Loop Plane | `FocusPage`, `MiniHudView` | Auto-Loop ON standby · Midday pool | Tier 2 · Telemetry |
| **E44** | Double-Bicep Flex | `FocusPage`, `MiniHudView`, `DebriefModal`, `TechniqueDioramaCard` | Strong day 3+ · Final 60s >=45m · Debrief 45–59m · Pomo cast | Tier 1 · Hero |
| **E45** | Tricep Side-Flex | `FocusPage`, `MiniHudView` | Strong day 3+ sprints standby · Pet star pool | Tier 2 · Telemetry |
| **E46** | Deadlift PR | `FocusPage`, `DebriefModal`, `AnalyticsModal`, `TechniqueDioramaCard` | Giant >=120m · Debrief 60–89m · Ultradian cast | Tier 1 · Hero |
| **E47** | Protein Shaker | `FocusPage`, `MiniHudView` | Strong day 3+ standby · <45m focus pool | Tier 2 · Telemetry |
| **E48** | Waterfall Cry | `DebriefModal` | Early finish <15m | Tier 2 · Telemetry |
| **E49** | Cosmic Rage | `FocusPage`, `MiniHudView`, `DebriefModal` | 3+ attention leaks escalation | Tier 1 · Hero |
| **E50** | Soul Leaving | `DebriefModal`, `TechniqueDioramaCard` | 90m+ completed sprint · Ultradian hover cast | Tier 1 · Hero |
| **E51** | Galaxy Brain | `FocusPage`, `CelebrateDayModal`, `AnalyticsModal`, `TechniqueDioramaCard` | 120m+ marathon · 180m+ day · Ultradian cast | Tier 1 · Hero |

## Technique Card 4-Sprite Hover-Rotation Casts (`TechniqueDioramaCard.tsx`)

| Technique | Mood Aesthetic | 4-Sprite Rotation Cast | Subtle Motion |
|---|---|---|---|
| **Pomodoro** (`25m + 5m`) | *Warm Cadence* | `E11` → `E20` → `E4` → `E44` | Gentle buoyant bob (`0 → -3.5px`, `-2.5° → 2°`) |
| **Ultradian** (`90m + 20m`) | *Deep Gravity* | `E21` → `E51` → `E46` → `E50` | Serene slow levitation breath (`-2px → -6px`) |
| **52/17 Rule** (`52m + 17m`) | *Rhythmic Poise* | `E23` → `E40` → `E15` → `E32` | Graceful watch-pendulum sway (`-2.5px → 2.5px`, `-3° → 3°`) |
