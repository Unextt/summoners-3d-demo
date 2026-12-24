# Художественные ресурсы R10b

## Использовано
- Font Awesome Free 5 — Fonticons, Inc. / Dave Gandy and contributors. https://fontawesome.com/license/free ; https://github.com/FortAwesome/Font-Awesome ; CC BY 4.0 https://creativecommons.org/licenses/by/4.0/. Из доступного локально открытого пакета Font Awesome 5 Solid извлечены векторные контуры, масштабированы, перекрашены и помещены в декоративные рамки. Исходные шрифтовые файлы не распространяются.
- Встроенные оригинальные векторные символы, градиенты и оформление созданы для проекта.
- Шесть коротких звуковых сигналов синтезируются Web Audio API из осцилляторов; внешние аудио и музыка не используются.

Векторные контуры Font Awesome: ankh, battery-full, bolt, book, box, briefcase, bug, cat, check, chess-rook, circle, cog, coins, crosshairs, crow, crown, cube, dog, dove, dragon, exclamation-triangle, eye, feather, fire, fist-raised, flask, gem, ghost, hammer, hat-wizard, heart, hippo, horse-head, khanda, landmark, leaf, lock, magic, mask, meteor, moon, mountain, otter, paw, ring, scroll, shield-alt, skull, skull-crossbones, snowflake, spider, star, sun, tree, tshirt, user-secret, volume-mute, volume-up.

Оригинальные символы: wolf, rat, fairy, golem, bat, owl, boar, blade, staff, boots, belt, helm, armor, hood, swords, castle.

## Рассмотрено, но не включено
- Game-icons.net https://game-icons.net/ — основной каталог CC BY 3.0, лицензии отдельных авторов могут различаться.
- Kenney Interface Sounds https://kenney.nl/assets/interface-sounds — CC0.
Архивы не удалось получить из среды (сетевой доступ/DNS и загрузка архивов заблокированы). Ни один файл этих двух наборов не включён в сборку.

## R11.ART — новые оригинальные ресурсы
41 изображение: 22 портрета, 18 эмблем, фон BG-01. Созданы для проекта с помощью генерации изображений ChatGPT; источники HR-01 V1, HR-02 V1, CL-01 V1, BG-01 V1. Не являются заимствованными изображениями Rappelz. Оригиналы и соответствие ID сохранены в QA-пакете. При публичном размещении сохраняются все прежние атрибуции; исключительные права на AI-графику не заявляются.

## V0.21 UI-A01
Original AI-generated artwork for Legacy of Summoners (ChatGPT image generation, 2026-12-12). Nine visual elements from one atlas, cropped and optimized as five WebP files (button state sprite, panel grain, title plaque, divider, resource track). No external game artwork used. Source image in project conversation; processed files in assets/ui-a01/.

## V0.24.3 UI.LEVEL.1
Оригинальные AI-изображения 150 уровней, предоставленные владельцем проекта. Атлас 121–150 заменён утверждённой генерацией с альфа-каналом, гербы выделены по связным областям и уложены в ячейки 96×96. Пять WebP в assets/hero-levels/. Источники сохранены в переписке проекта.

## Pulse audio — V0.27

The 16 mono WAV clips under assets/pulse/ are original procedurally rendered
audio, released under CC0 1.0 (https://creativecommons.org/publicdomain/zero/1.0/).
No samples, recordings, pre-existing music or external sound libraries are used.
Rebuild with python3 tools/pulse_audio.py (NumPy and SciPy). The source combines
shaped noise, resonant partials, short impacts and convolution tails. Game playback
uses local 24 kHz PCM buffers, with no runtime synthesis or internet dependency.

## 3D RPG Act I — anime portrait
`ui/icons/anime_hero.webp`: original AI-assisted anime character illustration (ChatGPT ImageGen), created on 2026-12-24 and adapted to match the separately created 3D hero model. Master in the private project art-source archive; an optimized 128×128 WebP is shipped. No third-party character design or game artwork is used.

## 3D RPG Act II — TEST 5 launch art and map icons
`catacombs-key-art.webp`: original anime fantasy launch-screen illustration generated for this game by ChatGPT ImageGen on 2026-12-24, using the existing summoner portrait as the character design reference. Illustration, not a gameplay screenshot. Original is preserved in the editable art source.
`ui/icons/catacombs.png` and `ui/icons/crypt.png`: reused from the original Legacy of Summoners V0.36.25 region and dungeon artwork (assets/region/region_1.png and assets/dungeon/crypt.png); original project's attribution is retained.

## 3D RPG Act II — TEST 6 inventory and loot thumbnails
The item-specific and enemy-specific thumbnails in `ui/icons/item-*.webp` and `ui/icons/enemy-*.webp` are optimized 128 px WebP versions of the corresponding existing Legacy of Summoners V0.36.25 art in `assets/equipment/*.png` (10 item variants: twig, staff, staff2, blade2, robe, robe2, helm2, boots2, ring2, belt2) and `assets/enemy/*.png` (11 enemy models: rat, wolf, guard, rootling, rootking, skel, shade, warden, cryptguard, cryptwraith, cryptlord). Original project attribution is retained. The change only improves readability and identification of real catalog records; no external game imagery is added.

## 3D RPG Act II — TEST 7 original item and material artwork
`ui/icons/item-*.webp` now includes the 45 real original catalog models at required levels 1–10 (including the original drop-only relic artwork, not newly obtainable from incorrect sources), optimized to at most 128 px. Legacy model originals come from `assets/equipment/<model>.png`, Art32 originals from `assets/equipment/loot32/<art32>.webp`. The 21 real material/consumable thumbnail sources are `assets/resource/*.png`, optimized to 96 px under `ui/icons/resource-*.webp`. Original project's attribution is retained; missing higher-level or variant artwork uses the appropriate existing family/slot icon, not new fabricated item art. No external imagery is introduced.

## TEST 8 — оригинальные визуальные референсы
3D-модели стилизованы по оригинальным портретам рас и иконкам противников Legacy of Summoners V0.36.25. Обложка запуска и эмблема — оригинальные assets/r11art/menu.webp и assets/r11art/menu-logo.webp, скопированы без изменений; прежние мастер-иллюстрации сохранены.

## TEST10 — canonical active art from V0.36.25
The original published game commit ca6366098a64e29a288fdd70aa8c53680a6002aa is the reference. Copied actual `assets/battle-scene/portraits/{seeker,mage,warrior,summoner}.webp`, profession emblems and the original embedded `.stone-art` atlas (640×384, unchanged) into the 3D HUD. Race selection uses exact active `assets/ui12/race-{shadow,dawn,wild}.webp` emblems, not obsolete portraits. All 461 equipment images resolved using original `R10eAssets.gear`/`gearArt` and optimized as 96px thumbnails; per-model source and thumbnail SHA-256 recorded in QA/asset10. Four new hand-shaped 3D hero meshes interpret actual original battle hero references; no external game art. Existing attribution retained.
