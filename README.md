# Legacy of Summoners — 3D mobile RPG preview

Standalone Godot 4.8 WebGL2 single-thread game preview. Open in a modern browser in landscape. The separate public demo contains the first two playable regions, Forest of Awakening and Forgotten Catacombs, plus their three-room repeatable dungeons. The full original Legacy of Summoners campaign has not yet been ported.

TEST 6 — Свободная охота (Free hunting):
- Every monster type including the boss appears when entering an unlocked open region; the player chooses a target by touch, target cycling, or the loot catalog. Region and dungeon entry gates still apply; dungeon rooms remain sequential. Actual earlier kills count toward later unique-target quest objectives.
- Inventory organized as an equipment paper doll, bag grid, item inspection, equipment comparison and explicit equip/forge actions, using the existing equipment mechanics.
- Loot catalog gives actual next-kill probabilities and possible item pool, earned XP/JP/gold, and any guaranteed bonus, with a direct hunt action when available. It uses the same reward rules as the actual combat.
- Improved 3D anime-style environment and actor readability. Launch quality options remain (1×, 1.5× standard, 2× high; bounded pixel budgets).
- A local JSON backup can be downloaded and restored with preview and confirmation from the title screen, including in an independent browser context. Previous local save slot retained. The app reports an offline cache only after the current worker verifies every required asset. Backup and offline features have browser QA, not physical iPhone certification.

This preview preserves existing 3D save slot names and profile schema. Close the old tab and open the new link online; do not clear website data. The original 2D game and its saves remain separate. Back up your hero before adding a new Home Screen app or switching browsers because iOS can use separate storage.

Game files only. Godot Engine MIT and asset credits are included next to the build. No personal data, existing saves, or private source workspace included.
