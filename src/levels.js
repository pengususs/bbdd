window.Waddle = window.Waddle || {};

(function (W) {
  W.LEVELS = [
    // =========================================================================
    // LEVEL 1: Frostbite Crossing (1680 x 680 — Wide Glacier Warmup)
    // =========================================================================
    {
      id: 1,
      name: 'Frostbite Crossing',
      hint: 'Stack or toss to climb, watch the slippery ice & crumbling ledges, and press Down (S / ↓) to belly-flop slide!',
      theme: 'night',
      width: 1680,
      height: 680,
      spawns: [
        { x: 64, y: 552 },
        { x: 126, y: 552 },
      ],
      solids: [
        // Start deck
        { x: 0, y: 600, w: 300, h: 80, style: 'stone' },
        // High ledge (135px up — stack or toss!)
        { x: 320, y: 465, w: 200, h: 215, style: 'ice' },
        // Mid checkpoint island (270px gap — must use crumbling ice!)
        { x: 790, y: 465, w: 220, h: 215, style: 'stone' },
        // Slippery ice bridge deck
        { x: 1130, y: 420, w: 210, h: 26, style: 'ice' },
        // Catch platform below ice deck (punishing drop, not instant death!)
        { x: 1050, y: 585, w: 270, h: 95, style: 'stone' },
        // Final goal plateau
        { x: 1420, y: 315, w: 260, h: 365, style: 'stone' },
      ],
      crumbles: [
        { x: 605, y: 465, w: 96, h: 20 },
      ],
      bouncers: [
        // Positioned clear of the overhead ice deck (x: 1130..1340) so you bounce cleanly up!
        { x: 1058, y: 569, w: 56, h: 16, power: -780 },
      ],
      buttons: [
        { x: 380, y: 453, w: 46, color: 'coral', latch: true },
        // Timed button on mid island extends final helper step
        { x: 935, y: 453, w: 46, color: 'mint', duration: 6.5 },
      ],
      gates: [
        { x: 210, y: 530, w: 110, h: 20, color: 'coral', kind: 'bridge' },
        { x: 1340, y: 375, w: 80, h: 20, color: 'mint', kind: 'bridge' },
      ],
      lifts: [],
      crates: [],
      hazards: [
        // Low patrolling snow-bumper over the ice deck (jump or belly-flop under!)
        { x1: 1135, y1: 382, x2: 1315, y2: 382, r: 16, speed: 120 },
      ],
      checkpoints: [
        { x: 850, y: 465 },
      ],
      keys: [],
      goal: { x: 1525, y: 241, w: 82, h: 74 },
    },

    // =========================================================================
    // LEVEL 2: Slippery Spire (1120 x 1180 — Vertical Tower Climb!)
    // =========================================================================
    {
      id: 2,
      name: 'Slippery Spire',
      hint: 'Climb the tower! Watch out for knockback snowballs—getting bonked sends you tumbling down. Duck with S / ↓ or jump!',
      theme: 'twilight',
      width: 1120,
      height: 1180,
      spawns: [
        { x: 90, y: 1052 },
        { x: 152, y: 1052 },
      ],
      solids: [
        // Ground base (safe catch floor for the lower half)
        { x: 0, y: 1100, w: 1120, h: 80, style: 'stone' },
        // Tier 1: Ice steps climbing right
        { x: 280, y: 1005, w: 145, h: 22, style: 'ice' },
        { x: 510, y: 915, w: 155, h: 22, style: 'ice' },
        { x: 750, y: 825, w: 220, h: 24, style: 'stone' },
        // Tier 2: High ledge on right (needs stack/lob from 825 -> 685 = 140px!)
        { x: 870, y: 685, w: 210, h: 24, style: 'stone' },
        // Mid-tower checkpoint deck
        { x: 430, y: 655, w: 260, h: 26, style: 'stone' },
        // Tier 3: Left climb with knockback bumpers
        { x: 110, y: 565, w: 210, h: 22, style: 'ice' },
        { x: 110, y: 455, w: 130, h: 22, style: 'stone' },
        { x: 350, y: 380, w: 240, h: 22, style: 'ice' },
        // Tier 4: Final summit
        { x: 785, y: 270, w: 305, h: 28, style: 'stone' },
      ],
      crumbles: [
        { x: 725, y: 675, w: 96, h: 20 },
        { x: 665, y: 330, w: 86, h: 20 },
      ],
      bouncers: [
        { x: 145, y: 439, w: 54, h: 16, power: -730 },
      ],
      buttons: [
        // Opens helper step for bottom penguin on Tier 2
        { x: 960, y: 673, w: 46, color: 'coral', latch: true },
      ],
      gates: [
        { x: 785, y: 755, w: 85, h: 18, color: 'coral', kind: 'bridge' },
      ],
      lifts: [],
      crates: [],
      hazards: [
        // Bumper patrolling Tier 1 ice
        { x1: 525, y1: 880, x2: 650, y2: 880, r: 16, speed: 115 },
        // Bumper patrolling Tier 3 ice (jump or belly-flop under!)
        { x1: 125, y1: 525, x2: 305, y2: 525, r: 16, speed: 145 },
        // High-speed bumper near summit!
        { x1: 365, y1: 342, x2: 575, y2: 342, r: 17, speed: 175 },
      ],
      checkpoints: [
        { x: 550, y: 655 },
      ],
      keys: [
        { x: 470, y: 315 },
      ],
      goal: { x: 910, y: 196, w: 82, h: 74 },
    },

    // =========================================================================
    // LEVEL 3: Crumble & Yeet (1920 x 740 — Toss + Timed Sprint Gauntlet)
    // =========================================================================
    {
      id: 3,
      name: 'Crumble & Yeet',
      hint: 'Toss your partner across the chasm before the ice crumbles! Hold the timed button, then use the crate & bounce pad.',
      theme: 'glacier',
      width: 1920,
      height: 740,
      spawns: [
        { x: 60, y: 592 },
        { x: 122, y: 592 },
      ],
      solids: [
        // Start cliff
        { x: 0, y: 640, w: 260, h: 100, style: 'stone' },
        // Mid cliff 1 (after crumble + toss gap)
        { x: 640, y: 590, w: 230, h: 150, style: 'stone' },
        // Checkpoint plateau
        { x: 1050, y: 520, w: 235, h: 220, style: 'ice' },
        // High key shelf above checkpoint plateau
        { x: 1105, y: 335, w: 165, h: 22, style: 'stone' },
        // Right tower base
        { x: 1470, y: 520, w: 450, h: 220, style: 'stone' },
        // Summit goal deck
        { x: 1620, y: 275, w: 300, h: 26, style: 'stone' },
      ],
      crumbles: [
        { x: 315, y: 615, w: 96, h: 20, shakeDur: 0.75 },
        { x: 925, y: 555, w: 76, h: 20, shakeDur: 0.65 },
        { x: 1340, y: 520, w: 76, h: 20, shakeDur: 0.65 },
      ],
      bouncers: [
        // Clear of the overhead key shelf (x: 1105..1270) so you bounce cleanly up to the Golden Fish!
        { x: 1052, y: 504, w: 46, h: 16, power: -740 },
      ],
      buttons: [
        // Timed bridge back to start cliff (5.5s!)
        { x: 695, y: 578, w: 46, color: 'coral', duration: 6.0 },
        // Hold button on right tower raises lift to summit
        { x: 1765, y: 508, w: 46, color: 'mint', latch: false },
      ],
      gates: [
        { x: 420, y: 610, w: 220, h: 20, color: 'coral', kind: 'bridge' },
      ],
      lifts: [
        { x1: 1525, y1: 498, x2: 1525, y2: 280, w: 92, h: 20, color: 'mint', speed: 160 },
      ],
      crates: [
        { x: 1650, y: 482 },
      ],
      hazards: [
        // Vertical bobbing snowball between mid cliff and checkpoint
        { x1: 970, y1: 430, x2: 970, y2: 530, r: 16, speed: 120 },
        // Sweeping snowball guarding the summit bounce pad
        { x1: 1500, y1: 375, x2: 1740, y2: 375, r: 17, speed: 165 },
      ],
      checkpoints: [
        { x: 1170, y: 520 },
      ],
      keys: [
        { x: 1175, y: 292 },
      ],
      goal: { x: 1765, y: 201, w: 82, h: 74 },
    },

    // =========================================================================
    // LEVEL 4: Twin Ascent (1620 x 1020 — Split-Path Co-op Relay)
    // =========================================================================
    {
      id: 4,
      name: 'Twin Ascent',
      hint: 'Split onto the upper and lower tracks! Unlock each other\'s gates, grab BOTH Golden Fish Keys, and reunite at the summit.',
      theme: 'aurora',
      width: 1620,
      height: 1020,
      spawns: [
        { x: 60, y: 892 },
        { x: 124, y: 892 },
      ],
      solids: [
        // Lower track floor
        { x: 0, y: 940, w: 1260, h: 80, style: 'stone' },
        // Boost step to upper track
        { x: 195, y: 805, w: 80, h: 22, style: 'ice' },
        // Upper track floor
        { x: 285, y: 710, w: 960, h: 26, style: 'ice' },
        // Ceiling wall above Mint Gate on upper track
        { x: 645, y: 490, w: 28, h: 100, style: 'stone' },
        // Right reunion chamber
        { x: 1260, y: 940, w: 360, h: 80, style: 'stone' },
        // Climb up the right shaft to summit
        { x: 1320, y: 720, w: 170, h: 22, style: 'stone' },
        { x: 1120, y: 540, w: 190, h: 22, style: 'ice' },
        { x: 1310, y: 380, w: 260, h: 26, style: 'stone' },
        // Final summit bridge left (clean 44px+ gaps around crumble so it never acts as a bumper wall!)
        { x: 780, y: 270, w: 370, h: 28, style: 'stone' },
      ],
      crumbles: [
        { x: 1192, y: 330, w: 72, h: 20 },
      ],
      bouncers: [
        // Clear of the overhead shaft ledge (x: 1320..1490)
        { x: 1525, y: 924, w: 58, h: 16, power: -840 },
        { x: 1355, y: 704, w: 58, h: 16, power: -800 },
      ],
      buttons: [
        // Upper opens lower Coral Gate
        { x: 390, y: 698, w: 46, color: 'coral', latch: true },
        // Lower opens upper Mint Gate
        { x: 585, y: 928, w: 46, color: 'mint', latch: true },
        // Upper opens lower Butter Gate
        { x: 960, y: 698, w: 46, color: 'butter', latch: true },
      ],
      gates: [
        { x: 460, y: 736, w: 28, h: 204, color: 'coral', kind: 'gate', openDir: 'up' },
        { x: 645, y: 590, w: 28, h: 120, color: 'mint', kind: 'gate', openDir: 'up' },
        { x: 1060, y: 736, w: 28, h: 204, color: 'butter', kind: 'gate', openDir: 'up' },
      ],
      lifts: [],
      crates: [],
      hazards: [
        // Lower track bumper
        { x1: 680, y1: 902, x2: 960, y2: 902, r: 17, speed: 160 },
        // Upper track bumper
        { x1: 720, y1: 672, x2: 920, y2: 672, r: 16, speed: 145 },
        // Summit guard bumper
        { x1: 1135, y1: 500, x2: 1295, y2: 500, r: 16, speed: 150 },
      ],
      checkpoints: [
        { x: 1360, y: 940 },
        { x: 1440, y: 380 },
      ],
      keys: [
        { x: 830, y: 660 },  // Upper track key
        { x: 830, y: 890 },  // Lower track key
      ],
      goal: { x: 920, y: 196, w: 82, h: 74 },
    },

    // =========================================================================
    // LEVEL 5: Penguin Jump Quest (1960 x 1260 — The Grand Finale!)
    // =========================================================================
    {
      id: 5,
      name: 'Penguin Jump Quest',
      hint: 'The ultimate co-op climb! Master ice, crumbles, knockback bumpers, crate lifts, and tosses to reach the peak.',
      theme: 'night',
      width: 1960,
      height: 1260,
      spawns: [
        { x: 64, y: 1132 },
        { x: 128, y: 1132 },
      ],
      solids: [
        // SECTION 1: Base Glacier
        { x: 0, y: 1180, w: 300, h: 80, style: 'stone' },
        { x: 560, y: 1160, w: 255, h: 100, style: 'ice' },
        { x: 1045, y: 1110, w: 265, h: 150, style: 'stone' }, // Checkpoint 1 (230px + 50px up — must use crumble!)

        // SECTION 2: The Bumper Tower (climbing up right -> left)
        { x: 1430, y: 1020, w: 220, h: 24, style: 'ice' },
        { x: 1670, y: 900, w: 240, h: 26, style: 'stone' },
        { x: 1340, y: 780, w: 230, h: 24, style: 'ice' },
        { x: 960, y: 680, w: 280, h: 26, style: 'stone' }, // Checkpoint 2

        // SECTION 3: Sky Summit
        { x: 640, y: 560, w: 210, h: 24, style: 'ice' },
        { x: 260, y: 470, w: 250, h: 26, style: 'stone' }, // Crate + Lift deck
        // High floating key island (lob/boost from 470 -> 295!)
        { x: 70, y: 315, w: 170, h: 24, style: 'ice' },
        // Summit path (clean 50px+ gaps between ice, crumbles, and summit!)
        { x: 560, y: 285, w: 215, h: 24, style: 'ice' },
        { x: 1090, y: 230, w: 310, h: 30, style: 'stone' }, // Goal Summit!
      ],
      crumbles: [
        { x: 885, y: 1135, w: 94, h: 20, shakeDur: 0.7 },
        { x: 830, y: 265, w: 78, h: 20, shakeDur: 0.65 },
        { x: 960, y: 248, w: 78, h: 20, shakeDur: 0.65 },
      ],
      bouncers: [
        { x: 1795, y: 884, w: 58, h: 16, power: -780 },
      ],
      buttons: [
        // Extends Coral Bridge across first 260px chasm
        { x: 615, y: 1148, w: 46, color: 'coral', latch: true },
        // Crate holds Mint Lift up from Section 3 deck to Sky Summit!
        { x: 315, y: 458, w: 46, color: 'mint', latch: false },
      ],
      gates: [
        { x: 300, y: 1170, w: 260, h: 22, color: 'coral', kind: 'bridge' },
      ],
      lifts: [
        { x1: 455, y1: 452, x2: 455, y2: 288, w: 92, h: 20, color: 'mint', speed: 160 },
      ],
      crates: [
        { x: 390, y: 432 },
      ],
      hazards: [
        // Tower bumpers!
        { x1: 1445, y1: 982, x2: 1635, y2: 982, r: 16, speed: 155 },
        { x1: 1355, y1: 742, x2: 1555, y2: 742, r: 17, speed: 175 },
        // Sky summit bumpers!
        { x1: 655, y1: 522, x2: 835, y2: 522, r: 16, speed: 165 },
        { x1: 575, y1: 245, x2: 775, y2: 245, r: 17, speed: 185 },
      ],
      checkpoints: [
        { x: 1160, y: 1110 },
        { x: 1090, y: 680 },
      ],
      keys: [
        { x: 155, y: 272 },
      ],
      goal: { x: 1210, y: 156, w: 82, h: 74 },
    },

    // =========================================================================
    // LEVEL 6: Penguin Toboggan (2120 x 980 — Slopes & Flap-Glide Intro!)
    // =========================================================================
    {
      id: 6,
      name: 'Penguin Toboggan',
      hint: 'Hold Down (S / ↓) to belly-slide down the ice slopes for huge speed, then jump & hold Jump to flap-glide across!',
      theme: 'glacier',
      width: 2120,
      height: 980,
      spawns: [
        { x: 56, y: 272 },
        { x: 120, y: 272 },
      ],
      solids: [
        // High starting glacier ridge
        { x: 0, y: 320, w: 240, h: 660, style: 'stone' },
        // Solid base beneath the first slope
        { x: 240, y: 500, w: 380, h: 480, style: 'stone' },
        // Middle checkpoint island (after big ski-jump gap!)
        { x: 900, y: 520, w: 300, h: 460, style: 'stone' },
        // Solid base beneath second slope
        { x: 1200, y: 670, w: 260, h: 310, style: 'stone' },
        // Bounce pad catch deck
        { x: 1520, y: 740, w: 150, h: 240, style: 'stone' },
        // Upper summit deck
        { x: 1680, y: 470, w: 440, h: 510, style: 'ice' },
        // High shelf for Golden Fish Key
        { x: 1710, y: 315, w: 170, h: 22, style: 'stone' },
      ],
      slopes: [
        { x: 240, y: 320, w: 360, h: 180, dir: 'right', style: 'ice' },
        { x: 1200, y: 520, w: 260, h: 150, dir: 'right', style: 'ice' },
      ],
      crumbles: [
        { x: 710, y: 515, w: 96, h: 20, shakeDur: 0.7 },
      ],
      bouncers: [
        { x: 1565, y: 724, w: 62, h: 16, power: -940 },
      ],
      buttons: [
        { x: 960, y: 508, w: 46, color: 'coral', latch: true },
      ],
      gates: [
        // Helpful recovery bridge if someone prefers walking after one partner lands!
        { x: 620, y: 515, w: 280, h: 20, color: 'coral', kind: 'bridge' },
      ],
      lifts: [],
      crates: [],
      hazards: [
        { x1: 1700, y1: 432, x2: 1910, y2: 432, r: 16, speed: 150 },
      ],
      checkpoints: [
        { x: 1050, y: 520 },
      ],
      keys: [
        { x: 1795, y: 272 },
      ],
      goal: { x: 1985, y: 396, w: 82, h: 74 },
    },

    // =========================================================================
    // LEVEL 7: Flutter Canyon (2260 x 960 — Clean Slopes, Canyon & Crate Lift!)
    // =========================================================================
    {
      id: 7,
      name: 'Flutter Canyon',
      hint: 'Belly-slide down the ice slope to launch across the canyon, weigh down the lift with the crate, then cross the crumbling stones!',
      theme: 'aurora',
      width: 2260,
      height: 960,
      spawns: [
        { x: 54, y: 252 },
        { x: 118, y: 252 },
      ],
      solids: [
        // High left canyon rim
        { x: 0, y: 300, w: 240, h: 660, style: 'stone' },
        // Solid base beneath Slope 1
        { x: 240, y: 460, w: 280, h: 500, style: 'stone' },
        // Mid-canyon Checkpoint 1 island (250px launch gap!)
        { x: 770, y: 480, w: 270, h: 480, style: 'stone' },
        // Solid base beneath Slope 2
        { x: 1040, y: 640, w: 240, h: 320, style: 'stone' },
        // Crate & Lift Bowl (Checkpoint 2)
        { x: 1280, y: 640, w: 340, h: 320, style: 'stone' },
        // Final goal cliff
        { x: 2055, y: 370, w: 205, h: 590, style: 'stone' },
      ],
      slopes: [
        { x: 240, y: 300, w: 280, h: 160, dir: 'right', style: 'ice' },
        { x: 1040, y: 480, w: 240, h: 160, dir: 'right', style: 'ice' },
      ],
      crumbles: [
        { x: 1780, y: 415, w: 82, h: 20, shakeDur: 0.7 },
        { x: 1915, y: 390, w: 86, h: 20, shakeDur: 0.7 },
      ],
      bouncers: [],
      buttons: [
        // Hold button in bowl raises the open-sky Mint Lift!
        { x: 1500, y: 628, w: 46, color: 'mint', latch: false },
      ],
      gates: [],
      lifts: [
        // Completely unobstructed open sky above!
        { x1: 1640, y1: 620, x2: 1640, y2: 420, w: 94, h: 20, color: 'mint', speed: 165 },
      ],
      crates: [
        { x: 1410, y: 602 },
      ],
      hazards: [
        // Mid-air canyon bumper between Slope 1 and Checkpoint 1
        { x1: 645, y1: 310, x2: 645, y2: 470, r: 17, speed: 125 },
        // Bumper patrolling Crate Bowl
        { x1: 1330, y1: 602, x2: 1570, y2: 602, r: 16, speed: 145 },
        // Vertical bumper between crumbling stones
        { x1: 1885, y1: 285, x2: 1885, y2: 395, r: 16, speed: 120 },
      ],
      checkpoints: [
        { x: 900, y: 480 },
        { x: 1320, y: 640 },
      ],
      keys: [
        { x: 1960, y: 345 },
      ],
      goal: { x: 2125, y: 296, w: 82, h: 74 },
    },

    // =========================================================================
    // LEVEL 8: Glacier Summit (2280 x 1320 — The Grand 8-Level Finale!)
    // =========================================================================
    {
      id: 8,
      name: 'Glacier Summit',
      hint: 'Everything together! Toboggan launch, slippery bumper tower, mid-air flap-glide key snatch, and the final summit climb.',
      theme: 'twilight',
      width: 2280,
      height: 1320,
      spawns: [
        { x: 54, y: 712 },
        { x: 118, y: 712 },
      ],
      solids: [
        // Section 1: Start ridge + slope base
        { x: 0, y: 760, w: 220, h: 560, style: 'stone' },
        { x: 220, y: 930, w: 300, h: 390, style: 'stone' },
        // Checkpoint 1 island
        { x: 790, y: 940, w: 290, h: 380, style: 'stone' },

        // Section 2: Vertical Bumper Spire
        { x: 1120, y: 830, w: 200, h: 24, style: 'ice' },
        { x: 870, y: 715, w: 210, h: 24, style: 'ice' },
        { x: 1140, y: 560, w: 280, h: 28, style: 'stone' }, // Checkpoint 2

        // Section 3: Sky Toboggan -> Right Tower -> Summit Peak!
        { x: 1420, y: 710, w: 280, h: 610, style: 'stone' }, // Grounded base under Slope #2
        { x: 1890, y: 720, w: 390, h: 600, style: 'stone' },
        { x: 1810, y: 495, w: 200, h: 24, style: 'ice' },
        { x: 1960, y: 265, w: 320, h: 30, style: 'stone' }, // Final Summit (clear of Bounce Pad #2!)
      ],
      slopes: [
        { x: 220, y: 760, w: 300, h: 170, dir: 'right', style: 'ice' },
        { x: 1420, y: 560, w: 280, h: 150, dir: 'right', style: 'ice' },
      ],
      crumbles: [
        { x: 610, y: 935, w: 94, h: 20, shakeDur: 0.7 },
        { x: 1090, y: 635, w: 86, h: 20, shakeDur: 0.65 },
        { x: 1740, y: 715, w: 96, h: 20, shakeDur: 0.7 },
      ],
      bouncers: [
        { x: 2060, y: 704, w: 62, h: 16, power: -880 },
        // Open sky straight above (Final Summit starts at x: 1960!)
        { x: 1825, y: 479, w: 60, h: 16, power: -880 },
      ],
      buttons: [
        { x: 840, y: 928, w: 46, color: 'coral', latch: true },
        { x: 1945, y: 708, w: 46, color: 'mint', duration: 6.5 },
      ],
      gates: [
        { x: 520, y: 935, w: 270, h: 20, color: 'coral', kind: 'bridge' },
        // Timed safety bridge at the top of the right tower!
        { x: 2010, y: 495, w: 140, h: 20, color: 'mint', kind: 'bridge' },
      ],
      lifts: [],
      crates: [],
      hazards: [
        { x1: 1135, y1: 792, x2: 1305, y2: 792, r: 16, speed: 155 },
        { x1: 885, y1: 677, x2: 1065, y2: 677, r: 16, speed: 165 },
        { x1: 1835, y1: 457, x2: 1995, y2: 457, r: 17, speed: 170 },
      ],
      checkpoints: [
        { x: 940, y: 940 },
        { x: 1270, y: 560 },
      ],
      keys: [
        // Mid-air key right along the Sky Toboggan + Flap-Glide arc!
        { x: 1785, y: 585 },
      ],
      goal: { x: 2080, y: 191, w: 82, h: 74 },
    },

    // =========================================================================
    // LEVEL 9: Tethered Together (1960 x 900 — Rope Anchor & Swing Intro!)
    // =========================================================================
    {
      id: 9,
      name: 'Tethered Together',
      hint: 'You\'re tied together! Hold Down (S / ↓) while still to ANCHOR. Let your partner swing underneath, pump Left/Right, and press Jump to launch!',
      theme: 'night',
      width: 1960,
      height: 900,
      tether: { length: 195 },
      spawns: [
        { x: 80, y: 392 },
        { x: 150, y: 392 },
      ],
      solids: [
        // Start cliff
        { x: 0, y: 440, w: 320, h: 460, style: 'stone' },
        // Mid swing landing island (230px gap!)
        { x: 550, y: 440, w: 290, h: 460, style: 'stone' },
        // Checkpoint island
        { x: 1240, y: 400, w: 280, h: 500, style: 'ice' },
        // Final goal cliff
        { x: 1670, y: 310, w: 290, h: 590, style: 'stone' },
      ],
      crumbles: [
        { x: 910, y: 430, w: 94, h: 20, shakeDur: 0.75 },
        { x: 1080, y: 415, w: 94, h: 20, shakeDur: 0.75 },
      ],
      bouncers: [],
      buttons: [
        { x: 605, y: 428, w: 46, color: 'coral', latch: true },
      ],
      gates: [
        // Optional safety bridge after first swing if you want to pull partner across easily
        { x: 320, y: 440, w: 230, h: 20, color: 'coral', kind: 'bridge' },
      ],
      lifts: [],
      crates: [],
      hazards: [
        { x1: 995, y1: 310, x2: 995, y2: 410, r: 16, speed: 115 },
      ],
      checkpoints: [
        { x: 1380, y: 400 },
      ],
      keys: [
        // Dangle underneath the Checkpoint cliff edge on the rope to snag this!
        { x: 1585, y: 485 },
      ],
      goal: { x: 1810, y: 236, w: 82, h: 74 },
    },

    // =========================================================================
    // LEVEL 10: Pendulum Spire (1480 x 1260 — Vertical Rope Climb!)
    // =========================================================================
    {
      id: 10,
      name: 'Pendulum Spire',
      hint: 'Climb the tethered spire! Anchor on icy ledges to catch your partner, and swing under the overhang to snatch the Golden Fish.',
      theme: 'twilight',
      width: 1480,
      height: 1260,
      tether: { length: 195 },
      spawns: [
        { x: 90, y: 1112 },
        { x: 160, y: 1112 },
      ],
      solids: [
        // Base floor
        { x: 0, y: 1160, w: 540, h: 100, style: 'stone' },
        // Climbing tiers (50px+ gaps around crumble so slippery ice never gets bumper-walled!)
        { x: 460, y: 1030, w: 205, h: 24, style: 'ice' },
        { x: 840, y: 920, w: 220, h: 24, style: 'stone' },
        { x: 1080, y: 785, w: 240, h: 24, style: 'ice' },
        // Mid-tower checkpoint deck
        { x: 560, y: 680, w: 300, h: 26, style: 'stone' },
        // Upper left overhang (dangle under right edge for key!)
        { x: 140, y: 525, w: 290, h: 26, style: 'ice' },
        // Upper bridge deck
        { x: 540, y: 390, w: 260, h: 24, style: 'ice' },
        // Goal summit
        { x: 980, y: 255, w: 380, h: 30, style: 'stone' },
      ],
      crumbles: [
        { x: 715, y: 975, w: 76, h: 20, shakeDur: 0.7 },
        { x: 840, y: 325, w: 94, h: 20, shakeDur: 0.7 },
      ],
      bouncers: [
        { x: 1170, y: 769, w: 58, h: 16, power: -760 },
        { x: 240, y: 509, w: 58, h: 16, power: -760 },
      ],
      buttons: [],
      gates: [],
      lifts: [],
      crates: [],
      hazards: [
        { x1: 480, y1: 992, x2: 660, y2: 992, r: 16, speed: 140 },
        { x1: 560, y1: 352, x2: 780, y2: 352, r: 17, speed: 160 },
      ],
      checkpoints: [
        { x: 710, y: 680 },
      ],
      keys: [
        // Suspended right beneath the upper-left overhang!
        { x: 470, y: 595 },
      ],
      goal: { x: 1160, y: 181, w: 82, h: 74 },
    },

    // =========================================================================
    // LEVEL 11: Chained to the Peak (2240 x 1260 — Tether + Slopes Finale!)
    // =========================================================================
    {
      id: 11,
      name: 'Chained to the Peak',
      hint: 'Slide down the ice ramp tethered together, swing across the canyon, dangle for the Golden Fish, and conquer the peak!',
      theme: 'aurora',
      width: 2240,
      height: 1260,
      tether: { length: 205 },
      spawns: [
        { x: 56, y: 612 },
        { x: 124, y: 612 },
      ],
      solids: [
        // Start ridge + slope base
        { x: 0, y: 660, w: 220, h: 600, style: 'stone' },
        { x: 220, y: 830, w: 300, h: 430, style: 'stone' },
        // Checkpoint 1 island (after 260px swing/launch gap!)
        { x: 780, y: 840, w: 300, h: 420, style: 'stone' },
        // Mid bounce step (shifted right so Bounce Pad #1 has open sky above!)
        { x: 1210, y: 710, w: 290, h: 24, style: 'ice' },
        // Checkpoint 2 deck
        { x: 1120, y: 520, w: 300, h: 28, style: 'stone' },
        // High sky island
        { x: 1620, y: 425, w: 210, h: 24, style: 'ice' },
        // Final summit peak
        { x: 1920, y: 300, w: 320, h: 960, style: 'stone' },
      ],
      slopes: [
        { x: 220, y: 660, w: 300, h: 170, dir: 'right', style: 'ice' },
      ],
      crumbles: [
        { x: 605, y: 835, w: 94, h: 20, shakeDur: 0.7 },
        { x: 1475, y: 475, w: 92, h: 20, shakeDur: 0.7 },
      ],
      bouncers: [
        // Clear of Checkpoint 2 (ends at x: 1420) — launches cleanly UP and LEFT onto Checkpoint 2!
        { x: 1435, y: 694, w: 58, h: 16, power: -840 },
        { x: 1700, y: 409, w: 58, h: 16, power: -780 },
      ],
      buttons: [
        { x: 830, y: 828, w: 46, color: 'mint', latch: true },
      ],
      gates: [
        { x: 520, y: 835, w: 260, h: 20, color: 'mint', kind: 'bridge' },
      ],
      lifts: [],
      crates: [],
      hazards: [
        { x1: 650, y1: 690, x2: 650, y2: 810, r: 16, speed: 125 },
        { x1: 1140, y1: 672, x2: 1300, y2: 672, r: 16, speed: 145 },
        { x1: 1635, y1: 387, x2: 1815, y2: 387, r: 17, speed: 160 },
      ],
      checkpoints: [
        { x: 930, y: 840 },
        { x: 1270, y: 520 },
      ],
      keys: [
        // Dangle beneath the Checkpoint 2 cliff edge to grab it!
        { x: 1475, y: 620 },
      ],
      goal: { x: 2060, y: 226, w: 82, h: 74 },
    },

    // =========================================================================
    // LEVEL 12: Portal Momentum (1980 x 1040 — Linked Momentum Portals!)
    // =========================================================================
    {
      id: 12,
      name: 'Portal Momentum',
      hint: 'Speedy penguin goes in, speedy penguin comes out! Drop into the Cyan floor portal to blast across, then slide into the Violet portal to launch sky-high!',
      theme: 'glacier',
      width: 1980,
      height: 1040,
      spawns: [
        { x: 54, y: 272 },
        { x: 118, y: 272 },
      ],
      solids: [
        // Upper-left start ledge
        { x: 0, y: 320, w: 250, h: 720, style: 'stone' },
        // Bottom catch floor under drop shaft (holds Cyan floor portal)
        { x: 250, y: 880, w: 200, h: 160, style: 'stone' },
        // Mid wall holding Orange exit portal
        { x: 420, y: 360, w: 26, h: 170, style: 'stone' },
        // Checkpoint 1 island (landing zone from Orange portal!)
        { x: 750, y: 520, w: 330, h: 520, style: 'stone' },
        // Base beneath ice slope
        { x: 1080, y: 670, w: 340, h: 370, style: 'stone' },
        // High key shelf to the left of the Lime portal (open sky straight above Lime portal!)
        { x: 960, y: 245, w: 170, h: 22, style: 'ice' },
        // Upper Goal Summit!
        { x: 1470, y: 340, w: 510, h: 700, style: 'stone' },
      ],
      slopes: [
        // Belly-slide down this ice ramp straight into the Violet portal!
        { x: 1080, y: 520, w: 280, h: 150, dir: 'right', style: 'ice' },
      ],
      portals: [
        // Pair 1: Drop into Cyan floor -> Blast right out of Orange wall!
        { id: 'c1', pairId: 'o1', x: 295, y: 858, w: 72, h: 22, color: '#5CE1FF', exitDir: 'up' },
        { id: 'o1', pairId: 'c1', x: 446, y: 405, w: 22, h: 70, color: '#FF8A3D', exitDir: 'right' },
        // Pair 2: Slide into Violet wall -> Launch straight UP into open sky out of Lime portal!
        { id: 'v1', pairId: 'l1', x: 1378, y: 600, w: 22, h: 70, color: '#D07BFF', exitDir: 'left' },
        { id: 'l1', pairId: 'v1', x: 1175, y: 392, w: 72, h: 22, color: '#6BFF95', exitDir: 'up' },
      ],
      crumbles: [
        { x: 1320, y: 345, w: 96, h: 20, shakeDur: 0.75 },
      ],
      bouncers: [],
      buttons: [
        { x: 1530, y: 328, w: 46, color: 'coral', latch: true },
      ],
      gates: [
        // Helper bridge after reaching the upper summit
        { x: 1270, y: 340, w: 200, h: 20, color: 'coral', kind: 'bridge' },
      ],
      lifts: [],
      crates: [],
      hazards: [
        { x1: 1580, y1: 302, x2: 1790, y2: 302, r: 16, speed: 155 },
      ],
      checkpoints: [
        { x: 900, y: 520 },
      ],
      keys: [
        { x: 1045, y: 200 },
      ],
      goal: { x: 1845, y: 266, w: 82, h: 74 },
    },

    // =========================================================================
    // LEVEL 13: Dee's Path, Doo's Path (2040 x 1080 — Phased + Seesaws!)
    // =========================================================================
    {
      id: 13,
      name: "Dee's Path, Doo's Path",
      hint: 'Red ledges are DEE ONLY; Teal ledges are DOO ONLY—carry each other across! Then drop onto one end of the Seesaw to catapult your buddy sky-high!',
      theme: 'twilight',
      width: 2040,
      height: 1080,
      spawns: [
        { x: 54, y: 632 },
        { x: 118, y: 632 },
      ],
      solids: [
        // Start cliff
        { x: 0, y: 680, w: 260, h: 400, style: 'stone' },
        // Alternating DEE ONLY (owner: 0) and DOO ONLY (owner: 1) platforms!
        { x: 305, y: 660, w: 155, h: 26, owner: 0 },
        { x: 520, y: 620, w: 155, h: 26, owner: 1 },
        { x: 735, y: 580, w: 155, h: 26, owner: 0 },
        // Mid checkpoint deck
        { x: 950, y: 560, w: 270, h: 520, style: 'stone' },
        // Drop-slam ledge (85px above Checkpoint; 115px BELOW Goal Summit so you must use the Seesaw!)
        { x: 1190, y: 475, w: 120, h: 24, style: 'stone' },
        // Seesaw floor (80px below Checkpoint — easy solo jump back up so slammer is never stuck!)
        { x: 1220, y: 640, w: 340, h: 440, style: 'stone' },
        // High Goal Summit (ONLY reachable via Seesaw catapult!)
        { x: 1560, y: 360, w: 480, h: 720, style: 'stone' },
      ],
      seesaws: [
        { cx: 1410, cy: 594, baseY: 640, halfW: 115, thickness: 16 },
      ],
      crumbles: [],
      bouncers: [],
      buttons: [
        // Catapulted partner hits this to extend a Mint Step-Bridge so the slammer can climb up too!
        { x: 1605, y: 348, w: 46, color: 'mint', latch: true },
      ],
      gates: [
        { x: 1310, y: 415, w: 250, h: 20, color: 'mint', kind: 'bridge' },
      ],
      lifts: [],
      crates: [],
      hazards: [
        { x1: 1680, y1: 322, x2: 1850, y2: 322, r: 16, speed: 150 },
      ],
      checkpoints: [
        { x: 1060, y: 560 },
      ],
      keys: [
        { x: 1765, y: 280 },
      ],
      goal: { x: 1900, y: 286, w: 82, h: 74 },
    },

    // =========================================================================
    // LEVEL 14: The Ultimate Duo (2380 x 1300 — All Mechanics Grand Finale!)
    // =========================================================================
    {
      id: 14,
      name: 'The Ultimate Duo',
      hint: 'Every co-op skill combined! Carry across phased ledges, toboggan into the portal, catapult off the seesaw, and flap-glide to the summit!',
      theme: 'aurora',
      width: 2380,
      height: 1300,
      spawns: [
        { x: 54, y: 512 },
        { x: 118, y: 512 },
      ],
      solids: [
        // Start cliff
        { x: 0, y: 560, w: 210, h: 740, style: 'stone' },
        // Phased bridge to Toboggan ridge
        { x: 250, y: 540, w: 140, h: 24, owner: 0 },
        { x: 430, y: 525, w: 140, h: 24, owner: 1 },
        // Toboggan slope base
        { x: 600, y: 685, w: 320, h: 615, style: 'stone' },
        // Mid wall for Orange exit portal
        { x: 1010, y: 470, w: 26, h: 160, style: 'stone' },
        // Checkpoint 1 island
        { x: 1205, y: 620, w: 305, h: 680, style: 'stone' },
        // Drop-slam ledge (85px above Checkpoint; 115px BELOW upper ice deck — can't skip!)
        { x: 1480, y: 535, w: 115, h: 22, style: 'stone' },
        // Seesaw floor (80px below Checkpoint — slammer easily hops back up!)
        { x: 1510, y: 700, w: 340, h: 600, style: 'stone' },
        // Upper bumper ice deck (ONLY reachable via Seesaw catapult!)
        { x: 1830, y: 420, w: 290, h: 26, style: 'ice' },
        // Final Grand Summit!
        { x: 2040, y: 265, w: 340, h: 1035, style: 'stone' },
      ],
      slopes: [
        { x: 600, y: 525, w: 270, h: 160, dir: 'right', style: 'ice' },
      ],
      portals: [
        { id: 'u1', pairId: 'u2', x: 882, y: 615, w: 22, h: 70, color: '#5CE1FF', exitDir: 'left' },
        { id: 'u2', pairId: 'u1', x: 1036, y: 510, w: 22, h: 70, color: '#FF8A3D', exitDir: 'right' },
      ],
      seesaws: [
        { cx: 1690, cy: 654, baseY: 700, halfW: 115, thickness: 16 },
      ],
      crumbles: [
        { x: 1935, y: 345, w: 92, h: 20, shakeDur: 0.7 },
      ],
      bouncers: [
        { x: 1855, y: 404, w: 56, h: 16, power: -730 },
      ],
      buttons: [
        { x: 2045, y: 408, w: 46, color: 'coral', latch: true },
      ],
      gates: [
        // Extends mid-height step bridge so the slammer can climb right up after catapulting their buddy!
        { x: 1595, y: 475, w: 235, h: 20, color: 'coral', kind: 'bridge' },
      ],
      lifts: [],
      crates: [],
      hazards: [
        { x1: 1140, y1: 500, x2: 1140, y2: 630, r: 16, speed: 120 },
        { x1: 1910, y1: 382, x2: 2030, y2: 382, r: 16, speed: 155 },
      ],
      checkpoints: [
        { x: 1360, y: 620 },
        { x: 1965, y: 420 },
      ],
      keys: [
        { x: 1980, y: 275 },
      ],
      goal: { x: 2200, y: 191, w: 82, h: 74 },
    },
  ];
})(window.Waddle);
