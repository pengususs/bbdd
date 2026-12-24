window.Waddle = window.Waddle || {};

(function (W) {
  W.LEVELS = [
    // =========================================================================
    // LEVEL 1: Frostbite Crossing (1680 x 680 â€” Wide Glacier Warmup)
    // =========================================================================
    {
      id: 1,
      hint: 'Stack or toss to climb, watch the slippery ice & crumbling ledges, and press Down (S / â†“) to belly-flop slide!',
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
        // High ledge (135px up â€” stack or toss!)
        { x: 320, y: 465, w: 200, h: 215, style: 'ice' },
        // Mid checkpoint island (270px gap â€” must use crumbling ice!)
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
    // LEVEL 2: Slippery Spire (1120 x 1180 â€” Vertical Tower Climb!)
    // =========================================================================
    {
      id: 2,
      hint: 'Climb the tower! Watch out for knockback snowballsâ€”getting bonked sends you tumbling down. Duck with S / â†“ or jump!',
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
    // LEVEL 3: Crumble & Yeet (1920 x 740 â€” Toss + Timed Sprint Gauntlet)
    // =========================================================================
    {
      id: 3,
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
    // LEVEL 4: Twin Ascent (1620 x 1020 â€” Split-Path Co-op Relay)
    // =========================================================================
    {
      id: 4,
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
    // LEVEL 5: Penguin Jump Quest (1960 x 1260 â€” The Grand Finale!)
    // =========================================================================
    {
      id: 5,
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
        { x: 1045, y: 1110, w: 265, h: 150, style: 'stone' }, // Checkpoint 1 (230px + 50px up â€” must use crumble!)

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
    // LEVEL 6: Penguin Toboggan (2120 x 980 â€” Slopes & Flap-Glide Intro!)
    // =========================================================================
    {
      id: 6,
      hint: 'Hold Down (S / â†“) to belly-slide down the ice slopes for huge speed, then jump & hold Jump to flap-glide across!',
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
    // LEVEL 7: Flutter Canyon (2260 x 960 â€” Clean Slopes, Canyon & Crate Lift!)
    // =========================================================================
    {
      id: 7,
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
    // LEVEL 8 (2280 x 1320 â€” Boost-Catch Start + Bumper Spire + Sky Toboggan!)
    // =========================================================================
    {
      id: 8,
      hint: 'Boost & catch onto the opening ice shelf, climb the slippery bumper spire, then toboggan across the sky for the Golden Fish!',
      theme: 'twilight',
      width: 2280,
      height: 1320,
      spawns: [
        { x: 54, y: 1032 },
        { x: 118, y: 1032 },
      ],
      solids: [
        // Section 1: Boost + Ledge-Catch start (no slope!)
        { x: 0, y: 1080, w: 280, h: 240, style: 'stone' },
        { x: 300, y: 945, w: 260, h: 375, style: 'ice' },
        // Checkpoint 1 island
        { x: 790, y: 940, w: 290, h: 380, style: 'stone' },

        // Section 2: Vertical Bumper Spire
        { x: 1120, y: 830, w: 200, h: 24, style: 'ice' },
        { x: 870, y: 715, w: 210, h: 24, style: 'ice' },
        { x: 1140, y: 560, w: 280, h: 28, style: 'stone' }, // Checkpoint 2

        // Section 3: Sky Toboggan -> Right Tower -> Summit Peak!
        { x: 1420, y: 710, w: 280, h: 610, style: 'stone' }, // Grounded base under Sky Slope
        { x: 1890, y: 720, w: 390, h: 600, style: 'stone' },
        { x: 1810, y: 495, w: 200, h: 24, style: 'ice' },
        { x: 1960, y: 265, w: 320, h: 30, style: 'stone' }, // Final Summit (clear of Bounce Pad #2!)
      ],
      slopes: [
        { x: 1420, y: 560, w: 280, h: 150, dir: 'right', style: 'ice' },
      ],
      crumbles: [
        { x: 635, y: 940, w: 88, h: 20, shakeDur: 0.7 },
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
        { x: 560, y: 940, w: 230, h: 20, color: 'coral', kind: 'bridge' },
        { x: 2010, y: 495, w: 140, h: 20, color: 'mint', kind: 'bridge' },
      ],
      lifts: [],
      crates: [],
      hazards: [
        { x1: 325, y1: 907, x2: 535, y2: 907, r: 16, speed: 140 },
        { x1: 1135, y1: 792, x2: 1305, y2: 792, r: 16, speed: 155 },
        { x1: 885, y1: 677, x2: 1065, y2: 677, r: 16, speed: 165 },
        { x1: 1835, y1: 457, x2: 1995, y2: 457, r: 17, speed: 170 },
      ],
      checkpoints: [
        { x: 940, y: 940 },
        { x: 1270, y: 560 },
      ],
      keys: [
        { x: 1785, y: 585 },
      ],
      goal: { x: 2080, y: 191, w: 82, h: 74 },
    },

    // =========================================================================
    // LEVEL 9: Tethered Together (1960 x 900 â€” Rope Anchor & Swing Intro!)
    // =========================================================================
    {
      id: 9,
      hint: 'You\'re tied together! Hold Down (S / â†“) while still to ANCHOR. Let your partner swing underneath, pump Left/Right, and press Jump to launch!',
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
    // LEVEL 10: Pendulum Spire (1480 x 1260 â€” Vertical Rope Climb!)
    // =========================================================================
    {
      id: 10,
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
    // LEVEL 11: Chained to the Peak (2240 x 1260 â€” Tether + Slopes Finale!)
    // =========================================================================
    {
      id: 11,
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
        // Clear of Checkpoint 2 (ends at x: 1420) â€” launches cleanly UP and LEFT onto Checkpoint 2!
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
    // LEVEL 12 (2040 x 1040 â€” Crate Lift Opening + Grounded Catapult Seesaw!)
    // =========================================================================
    {
      id: 12,
      hint: 'Weigh down the Mint Lift with the Crate to reach Checkpoint 1, then drop onto the Seesaw to catapult your partner to the summit!',
      theme: 'glacier',
      width: 2040,
      height: 1040,
      spawns: [
        { x: 54, y: 692 },
        { x: 118, y: 692 },
      ],
      solids: [
        // Start Crate Bowl (fresh opening â€” no slope!)
        { x: 0, y: 740, w: 460, h: 300, style: 'stone' },
        // Checkpoint 1 island (reached via Mint Lift!)
        { x: 640, y: 540, w: 440, h: 500, style: 'stone' },
        // Drop-slam ledge (45px clear of Seesaw's left tip!)
        { x: 985, y: 455, w: 120, h: 24, style: 'stone' },
        // Seesaw floor (80px below Checkpoint 1 â€” slammer easily hops back up!)
        { x: 1080, y: 620, w: 340, h: 420, style: 'stone' },
        // High Ice Deck (ONLY reachable via Seesaw catapult!)
        { x: 1420, y: 340, w: 260, h: 26, style: 'ice' },
        // Final Goal Summit!
        { x: 1740, y: 295, w: 300, h: 745, style: 'stone' },
      ],
      seesaws: [
        { cx: 1265, cy: 574, baseY: 620, halfW: 115, thickness: 16 },
      ],
      crumbles: [],
      bouncers: [],
      buttons: [
        { x: 350, y: 728, w: 46, color: 'mint', latch: false },
        { x: 1610, y: 328, w: 46, color: 'coral', latch: true },
      ],
      gates: [
        { x: 1105, y: 395, w: 315, h: 20, color: 'coral', kind: 'bridge' },
      ],
      lifts: [
        { x1: 500, y1: 720, x2: 500, y2: 545, w: 94, h: 20, color: 'mint', speed: 165 },
      ],
      crates: [
        { x: 240, y: 702 },
      ],
      hazards: [
        { x1: 1450, y1: 302, x2: 1590, y2: 302, r: 16, speed: 150 },
      ],
      checkpoints: [
        { x: 840, y: 540 },
      ],
      keys: [
        { x: 1525, y: 265 },
      ],
      goal: { x: 1870, y: 221, w: 82, h: 74 },
    },

    // =========================================================================
    // LEVEL 13: Dee's Path, Doo's Path (2040 x 1080 â€” Phased + Seesaws!)
    // =========================================================================
    {
      id: 13,
      hint: 'Red ledges are DEE ONLY; Teal ledges are DOO ONLYâ€”carry each other across! Then drop onto one end of the Seesaw to catapult your buddy sky-high!',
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
        // Drop-slam ledge (45px clear of Seesaw's left tip!)
        { x: 1135, y: 475, w: 115, h: 24, style: 'stone' },
        // Seesaw floor (80px below Checkpoint â€” easy solo jump back up so slammer is never stuck!)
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
        { x: 1250, y: 415, w: 310, h: 20, color: 'mint', kind: 'bridge' },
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
    // LEVEL 14: The Ultimate Duo (2360 x 1300 â€” Phased + Slope + Seesaw Finale!)
    // =========================================================================
    {
      id: 14,
      hint: 'Carry across the phased ledges, belly-slide off the ice ramp across the chasm, catapult off the seesaw, and climb to the summit!',
      theme: 'aurora',
      width: 2360,
      height: 1300,
      spawns: [
        { x: 54, y: 492 },
        { x: 118, y: 492 },
      ],
      solids: [
        // Start cliff
        { x: 0, y: 540, w: 210, h: 760, style: 'stone' },
        // Phased bridge to Toboggan ridge (50px gaps!)
        { x: 260, y: 520, w: 140, h: 24, owner: 0 },
        { x: 450, y: 500, w: 140, h: 24, owner: 1 },
        // Toboggan slope solid base
        { x: 640, y: 660, w: 300, h: 640, style: 'stone' },
        // Checkpoint 1 island (after 260px ski-jump / crumble gap!)
        { x: 1200, y: 670, w: 310, h: 630, style: 'stone' },
        // Drop-slam ledge (45px clear of Seesaw's left tip!)
        { x: 1415, y: 585, w: 115, h: 22, style: 'stone' },
        // Seesaw floor (80px below Checkpoint 1 â€” slammer easily hops back up!)
        { x: 1510, y: 750, w: 340, h: 550, style: 'stone' },
        // Upper bumper ice deck (flush against 2040, zero solid overlap!)
        { x: 1845, y: 470, w: 195, h: 26, style: 'ice' },
        // Final Grand Summit!
        { x: 2040, y: 310, w: 320, h: 990, style: 'stone' },
      ],
      slopes: [
        { x: 640, y: 500, w: 300, h: 160, dir: 'right', style: 'ice' },
      ],
      seesaws: [
        { cx: 1690, cy: 704, baseY: 750, halfW: 115, thickness: 16 },
      ],
      crumbles: [
        { x: 1025, y: 665, w: 88, h: 20, shakeDur: 0.7 },
        { x: 1935, y: 390, w: 82, h: 20, shakeDur: 0.7 },
      ],
      bouncers: [
        { x: 1855, y: 454, w: 56, h: 16, power: -760 },
      ],
      buttons: [
        // Positioned cleanly on the ice deck (1975..2021, clear of wall at 2040!)
        { x: 1975, y: 458, w: 46, color: 'coral', latch: true },
      ],
      gates: [
        { x: 1530, y: 525, w: 315, h: 20, color: 'coral', kind: 'bridge' },
      ],
      lifts: [],
      crates: [],
      hazards: [
        { x1: 1070, y1: 540, x2: 1070, y2: 650, r: 16, speed: 120 },
        { x1: 1900, y1: 432, x2: 1965, y2: 432, r: 15, speed: 145 },
      ],
      checkpoints: [
        { x: 1360, y: 670 },
        { x: 1965, y: 470 },
      ],
      keys: [
        { x: 1975, y: 325 },
      ],
      goal: { x: 2190, y: 236, w: 82, h: 74 },
    },

    // =========================================================================
    // LEVEL 15: Split Shift (2180 x 1040 â€” Phased Carry + Crate Lift + Timed Bridge!)
    // =========================================================================
    {
      id: 15,
      hint: 'Tied together over Red & Teal ledges! Carry each other across, bring the Crate over the timed bridge for the Mint Lift, and grab the key.',
      theme: 'glacier',
      width: 2180,
      height: 1040,
      tether: { length: 215 },
      spawns: [
        { x: 54, y: 512 },
        { x: 118, y: 512 },
      ],
      solids: [
        // Start cliff
        { x: 0, y: 560, w: 220, h: 480, style: 'stone' },
        // Alternating DEE ONLY (0) & DOO ONLY (1) ledges (50px gaps!)
        { x: 270, y: 535, w: 140, h: 24, owner: 0 },
        { x: 460, y: 510, w: 140, h: 24, owner: 1 },
        // Mid cliff (holds Crate & Timed Coral Button!)
        { x: 650, y: 510, w: 290, h: 530, style: 'stone' },
        // Checkpoint 1 island (after 250px timed Coral Bridge!)
        { x: 1190, y: 510, w: 340, h: 530, style: 'stone' },
        // Phased bridge step after open-sky Mint Lift
        { x: 1700, y: 315, w: 140, h: 24, owner: 1 },
        // Goal cliff
        { x: 1895, y: 295, w: 285, h: 745, style: 'stone' },
      ],
      crumbles: [],
      bouncers: [],
      buttons: [
        // Timed bridge to carry the Crate across!
        { x: 865, y: 498, w: 46, color: 'coral', duration: 7.0 },
        // Put the Crate on this Mint Hold Button to raise the open-sky Mint Lift!
        { x: 1410, y: 498, w: 46, color: 'mint', latch: false },
      ],
      gates: [
        { x: 940, y: 510, w: 250, h: 20, color: 'coral', kind: 'bridge' },
      ],
      lifts: [
        // 100% open sky above!
        { x1: 1555, y1: 490, x2: 1555, y2: 320, w: 94, h: 20, color: 'mint', speed: 165 },
      ],
      crates: [
        { x: 740, y: 472 },
      ],
      hazards: [
        { x1: 1065, y1: 390, x2: 1065, y2: 495, r: 16, speed: 120 },
        { x1: 1720, y1: 277, x2: 1820, y2: 277, r: 15, speed: 130 },
      ],
      checkpoints: [
        { x: 1280, y: 510 },
      ],
      keys: [
        { x: 1770, y: 235 },
      ],
      goal: { x: 2015, y: 221, w: 82, h: 74 },
    },

    // =========================================================================
    // LEVEL 16: Catch Me! (1920 x 1260 â€” Boost + Ledge-Catch + Rope Tether!)
    // =========================================================================
    {
      id: 16,
      hint: 'Boost your partner onto high ledges, then jump up so they can grab & pull you over the edge! Use the rope to swing and snag the key.',
      theme: 'night',
      width: 1920,
      height: 1260,
      tether: { length: 200 },
      spawns: [
        { x: 64, y: 1092 },
        { x: 132, y: 1092 },
      ],
      solids: [
        // Starting base
        { x: 0, y: 1140, w: 360, h: 120, style: 'stone' },
        // Step 1: 135px Boost + Ledge-Catch!
        { x: 380, y: 1005, w: 270, h: 255, style: 'ice' },
        // Checkpoint 1 (after 245px crumble chasm!)
        { x: 895, y: 940, w: 255, h: 320, style: 'stone' },
        // Swing landing deck (230px pendulum gap!)
        { x: 1380, y: 910, w: 270, h: 350, style: 'stone' },
        // Step 2: 135px Boost + Ledge-Catch onto bounce deck!
        { x: 1620, y: 775, w: 240, h: 24, style: 'ice' },
        // Checkpoint 2 deck (clear of bounce pad at x: 1775!)
        { x: 1200, y: 560, w: 340, h: 28, style: 'stone' },
        // Step 3: 135px Boost + Ledge-Catch up to upper ice deck!
        { x: 1260, y: 425, w: 240, h: 24, style: 'ice' },
        // Goal Summit!
        { x: 1630, y: 290, w: 290, h: 30, style: 'stone' },
      ],
      crumbles: [
        { x: 720, y: 975, w: 92, h: 20, shakeDur: 0.7 },
        { x: 1525, y: 360, w: 78, h: 20, shakeDur: 0.7 },
      ],
      bouncers: [
        // 100% open sky above (Checkpoint 2 ends at x: 1540!)
        { x: 1765, y: 759, w: 58, h: 16, power: -860 },
      ],
      buttons: [],
      gates: [],
      lifts: [],
      crates: [],
      hazards: [
        { x1: 420, y1: 967, x2: 615, y2: 967, r: 16, speed: 145 },
        { x1: 1280, y1: 387, x2: 1475, y2: 387, r: 16, speed: 150 },
      ],
      checkpoints: [
        { x: 1020, y: 940 },
        { x: 1370, y: 560 },
      ],
      keys: [
        // Dangle beneath the left edge of Checkpoint 2 on the rope to grab it!
        { x: 1140, y: 655 },
      ],
      goal: { x: 1750, y: 216, w: 82, h: 74 },
    },

    // =========================================================================
    // LEVEL 17: Seesaw Express (2300 x 1140 â€” Double Catapult Seesaws + Slope!)
    // =========================================================================
    {
      id: 17,
      hint: 'Slam the first seesaw to launch your buddy up, toboggan down the glacier slope, then master the second seesaw to reach the summit!',
      theme: 'twilight',
      width: 2300,
      height: 1140,
      spawns: [
        { x: 54, y: 592 },
        { x: 118, y: 592 },
      ],
      solids: [
        // Start deck
        { x: 0, y: 640, w: 240, h: 500, style: 'stone' },
        // Drop-slam ledge #1 (45px clear of Seesaw #1's left tip!)
        { x: 150, y: 555, w: 115, h: 24, style: 'stone' },
        // Seesaw #1 floor (80px below Start â€” slammer easily hops back up!)
        { x: 240, y: 720, w: 340, h: 420, style: 'stone' },
        // High Ledge #1 (ONLY reachable via Seesaw #1!)
        { x: 580, y: 440, w: 280, h: 700, style: 'stone' },
        // Solid base beneath Ice Slope
        { x: 860, y: 610, w: 300, h: 530, style: 'stone' },
        // Checkpoint 1 island (after 240px slope-launch / crumble chasm!)
        { x: 1400, y: 620, w: 270, h: 520, style: 'stone' },
        // Drop-slam ledge #2 (45px clear of Seesaw #2's left tip!)
        { x: 1580, y: 535, w: 115, h: 24, style: 'stone' },
        // Seesaw #2 floor (80px below Checkpoint 1 â€” slammer easily hops back up!)
        { x: 1670, y: 700, w: 340, h: 440, style: 'stone' },
        // Final Goal Summit (ONLY reachable via Seesaw #2!)
        { x: 2010, y: 420, w: 290, h: 720, style: 'stone' },
      ],
      slopes: [
        { x: 860, y: 440, w: 300, h: 170, dir: 'right', style: 'ice' },
      ],
      seesaws: [
        { cx: 425, cy: 674, baseY: 720, halfW: 115, thickness: 16 },
        { cx: 1855, cy: 654, baseY: 700, halfW: 115, thickness: 16 },
      ],
      crumbles: [
        { x: 1240, y: 615, w: 88, h: 20, shakeDur: 0.7 },
      ],
      bouncers: [],
      buttons: [
        { x: 625, y: 428, w: 46, color: 'coral', latch: true },
        { x: 2050, y: 408, w: 46, color: 'mint', latch: true },
      ],
      gates: [
        { x: 265, y: 495, w: 315, h: 20, color: 'coral', kind: 'bridge' },
        { x: 1695, y: 475, w: 315, h: 20, color: 'mint', kind: 'bridge' },
      ],
      lifts: [],
      crates: [],
      hazards: [
        { x1: 1280, y1: 485, x2: 1280, y2: 595, r: 16, speed: 125 },
        { x1: 1430, y1: 582, x2: 1620, y2: 582, r: 16, speed: 145 },
      ],
      checkpoints: [
        { x: 1520, y: 620 },
      ],
      keys: [
        { x: 2110, y: 370 },
      ],
      goal: { x: 2175, y: 346, w: 82, h: 74 },
    },

    // =========================================================================
    // LEVEL 18: DeeDoo Championship (2480 x 1300 â€” Phased + Slope + Boost + Seesaw!)
    // =========================================================================
    {
      id: 18,
      hint: 'The ultimate DeeDoo test! Phased carry, glacier toboggan launch, boost & catch for Key #1, grounded seesaw catapult, and a bumper summit!',
      theme: 'aurora',
      width: 2480,
      height: 1300,
      spawns: [
        { x: 54, y: 472 },
        { x: 118, y: 472 },
      ],
      solids: [
        // Start ridge
        { x: 0, y: 520, w: 210, h: 780, style: 'stone' },
        // Phased bridge (50px gaps!)
        { x: 260, y: 505, w: 140, h: 24, owner: 0 },
        { x: 450, y: 490, w: 140, h: 24, owner: 1 },
        // Ice slope solid base
        { x: 640, y: 650, w: 300, h: 650, style: 'stone' },
        // Checkpoint 1 island (after 280px toboggan ski-jump / crumble gap!)
        { x: 1220, y: 660, w: 330, h: 640, style: 'stone' },
        // 135px Boost + Ledge-Catch deck (holds Key #1!)
        { x: 1220, y: 525, w: 200, h: 24, style: 'ice' },
        // Drop-slam ledge (45px clear of Seesaw's left tip!)
        { x: 1465, y: 575, w: 110, h: 24, style: 'stone' },
        // Seesaw floor (80px below Checkpoint 1 â€” slammer easily hops back up!)
        { x: 1550, y: 740, w: 340, h: 560, style: 'stone' },
        // High Bumper Ice Deck (flush against 2120, zero solid overlap!)
        { x: 1890, y: 460, w: 230, h: 26, style: 'ice' },
        // Final Championship Summit!
        { x: 2120, y: 280, w: 360, h: 1020, style: 'stone' },
      ],
      slopes: [
        { x: 640, y: 490, w: 300, h: 160, dir: 'right', style: 'ice' },
      ],
      seesaws: [
        { cx: 1735, cy: 694, baseY: 740, halfW: 115, thickness: 16 },
      ],
      crumbles: [
        { x: 1035, y: 655, w: 88, h: 20, shakeDur: 0.7 },
        { x: 1995, y: 355, w: 78, h: 20, shakeDur: 0.7 },
      ],
      bouncers: [
        // 100% open sky above (Final Summit starts at x: 2120!)
        { x: 1905, y: 444, w: 58, h: 16, power: -780 },
      ],
      buttons: [
        // Positioned cleanly on the ice deck (2050..2096, clear of wall at 2120!)
        { x: 2050, y: 448, w: 46, color: 'coral', latch: true },
      ],
      gates: [
        { x: 1575, y: 515, w: 315, h: 20, color: 'coral', kind: 'bridge' },
      ],
      lifts: [],
      crates: [],
      hazards: [
        { x1: 1080, y1: 530, x2: 1080, y2: 640, r: 16, speed: 125 },
        { x1: 1240, y1: 487, x2: 1400, y2: 487, r: 15, speed: 140 },
        { x1: 1970, y1: 422, x2: 2040, y2: 422, r: 16, speed: 150 },
      ],
      checkpoints: [
        { x: 1465, y: 660 },
        { x: 2030, y: 460 },
      ],
      keys: [
        { x: 1320, y: 470 },
        { x: 2035, y: 300 },
      ],
      goal: { x: 2295, y: 206, w: 82, h: 74 },
    },

    // =========================================================================
    // LEVEL 19: Bounce Relay (2160 x 1260 â€” Phased Carry + Timed Bridge + Bounce Tower!)
    // =========================================================================
    {
      id: 19,
      hint: 'Tethered bounce tower! Bounce onto the phased ledges together, sprint the timed bridge, and chain the open-sky bouncers to the peak!',
      theme: 'night',
      width: 2160,
      height: 1260,
      tether: { length: 215 },
      spawns: [
        { x: 46, y: 1072 },
        { x: 96, y: 1072 },
      ],
      solids: [
        // Start floor
        { x: 0, y: 1120, w: 240, h: 140, style: 'stone' },
        // Phased sky ledges (55px gaps!)
        { x: 310, y: 890, w: 160, h: 24, owner: 0 },
        { x: 525, y: 860, w: 160, h: 24, owner: 1 },
        // Checkpoint 1 deck (holds Timed Coral Button)
        { x: 740, y: 840, w: 280, h: 420, style: 'stone' },
        // Checkpoint 2 climb base (after 260px timed bridge!)
        { x: 1280, y: 820, w: 300, h: 440, style: 'stone' },
        // Mid ice deck (reached via Bounce Pad #2!)
        { x: 1120, y: 580, w: 300, h: 24, style: 'ice' },
        // Final Goal Summit!
        { x: 1560, y: 320, w: 340, h: 30, style: 'stone' },
      ],
      crumbles: [
        { x: 1385, y: 360, w: 86, h: 20, shakeDur: 0.7 },
      ],
      bouncers: [
        // All 3 bounce pads have 100% unobstructed sky above them!
        { x: 155, y: 1104, w: 58, h: 16, power: -850 },
        { x: 1485, y: 804, w: 58, h: 16, power: -860 },
        { x: 1140, y: 564, w: 58, h: 16, power: -850 },
      ],
      buttons: [
        { x: 940, y: 828, w: 46, color: 'coral', duration: 6.5 },
      ],
      gates: [
        { x: 1020, y: 840, w: 260, h: 20, color: 'coral', kind: 'bridge' },
      ],
      lifts: [],
      crates: [],
      hazards: [
        { x1: 1150, y1: 710, x2: 1150, y2: 815, r: 16, speed: 120 },
        { x1: 1215, y1: 542, x2: 1395, y2: 542, r: 16, speed: 155 },
      ],
      checkpoints: [
        { x: 840, y: 840 },
        { x: 1360, y: 820 },
      ],
      keys: [
        { x: 1428, y: 310 },
      ],
      goal: { x: 1715, y: 246, w: 82, h: 74 },
    },

    // =========================================================================
    // LEVEL 20 (2240 x 1140 â€” Roped Bounce Opening + Ice Slope + Crate Lift!)
    // =========================================================================
    {
      id: 20,
      hint: 'Bounce onto the high cliff together, slide tethered down the glacier ramp into the Crate Bowl, ride the Mint Lift, and dangle for the key!',
      theme: 'glacier',
      width: 2240,
      height: 1140,
      tether: { length: 205 },
      spawns: [
        { x: 54, y: 712 },
        { x: 122, y: 712 },
      ],
      solids: [
        // Lower bounce start (fresh vertical opening â€” no slope at start!)
        { x: 0, y: 760, w: 280, h: 380, style: 'stone' },
        // Mid ice landing
        { x: 340, y: 570, w: 240, h: 570, style: 'ice' },
        // Checkpoint 1 island (after 170px swing gap!)
        { x: 750, y: 570, w: 290, h: 570, style: 'stone' },
        // Grounded base beneath Ice Slope
        { x: 1040, y: 730, w: 260, h: 410, style: 'stone' },
        // Checkpoint 2 Crate Bowl (holds Crate & Mint Hold Button!)
        { x: 1300, y: 730, w: 340, h: 410, style: 'stone' },
        // Upper Ice Ledge after Mint Lift
        { x: 1790, y: 460, w: 180, h: 24, style: 'ice' },
        // Final Goal Cliff!
        { x: 2030, y: 375, w: 210, h: 765, style: 'stone' },
      ],
      slopes: [
        { x: 1040, y: 570, w: 260, h: 160, dir: 'right', style: 'ice' },
      ],
      crumbles: [],
      bouncers: [
        { x: 205, y: 744, w: 58, h: 16, power: -840 },
      ],
      buttons: [
        { x: 1525, y: 718, w: 46, color: 'mint', latch: false },
      ],
      gates: [],
      lifts: [
        { x1: 1660, y1: 710, x2: 1660, y2: 465, w: 94, h: 20, color: 'mint', speed: 165 },
      ],
      crates: [
        { x: 1410, y: 692 },
      ],
      hazards: [
        { x1: 660, y1: 460, x2: 660, y2: 560, r: 16, speed: 120 },
        { x1: 1810, y1: 422, x2: 1950, y2: 422, r: 16, speed: 145 },
      ],
      checkpoints: [
        { x: 890, y: 570 },
        { x: 1350, y: 730 },
      ],
      keys: [
        { x: 1995, y: 560 },
      ],
      goal: { x: 2105, y: 301, w: 82, h: 74 },
    },

    // =========================================================================
    // LEVEL 21 (2320 x 1260 â€” Roped Phased Opening + Dual Dangle Keys!)
    // =========================================================================
    {
      id: 21,
      hint: 'Cross the Red & Teal ledges while tied together, anchor to dangle for BOTH Golden Fish Keys underneath the cliffs, and swing to the peak!',
      theme: 'twilight',
      width: 2320,
      height: 1260,
      tether: { length: 205 },
      spawns: [
        { x: 54, y: 562 },
        { x: 122, y: 562 },
      ],
      solids: [
        // Start cliff (fresh phased opening â€” no slope!)
        { x: 0, y: 610, w: 220, h: 650, style: 'stone' },
        { x: 270, y: 610, w: 150, h: 24, owner: 0 },
        { x: 470, y: 610, w: 150, h: 24, owner: 1 },
        // Checkpoint 1 island
        { x: 760, y: 610, w: 280, h: 650, style: 'stone' },
        // Mid slippery ice island (230px pendulum gap!)
        { x: 1270, y: 590, w: 260, h: 670, style: 'ice' },
        // Checkpoint 2 deck (135px Boost + Ledge-Catch up from 590 -> 455!)
        { x: 1580, y: 455, w: 280, h: 805, style: 'stone' },
        // Final Goal Peak (220px gap with crumble!)
        { x: 2080, y: 360, w: 240, h: 900, style: 'stone' },
      ],
      crumbles: [
        { x: 1930, y: 410, w: 84, h: 20, shakeDur: 0.7 },
      ],
      bouncers: [],
      buttons: [],
      gates: [],
      lifts: [],
      crates: [],
      hazards: [
        { x1: 1295, y1: 552, x2: 1500, y2: 552, r: 16, speed: 150 },
      ],
      checkpoints: [
        { x: 910, y: 610 },
        { x: 1710, y: 455 },
      ],
      keys: [
        { x: 1100, y: 710 },
        { x: 1915, y: 560 },
      ],
      goal: { x: 2170, y: 286, w: 82, h: 74 },
    },

    // =========================================================================
    // LEVEL 22 (2520 x 1360 â€” Timed Bridge Opening + Seesaw + Phased Summit!)
    // =========================================================================
    {
      id: 22,
      hint: 'Sprint the timed bridge past two bumpers, catapult off the seesaw, carry across phased sky steps, and bounce to the double-key peak!',
      theme: 'aurora',
      width: 2520,
      height: 1360,
      spawns: [
        { x: 54, y: 782 },
        { x: 118, y: 782 },
      ],
      solids: [
        // Start ridge (fresh timed-bridge opening â€” no slope!)
        { x: 0, y: 830, w: 300, h: 530, style: 'stone' },
        // Checkpoint 1 island (after 490px double-bumper timed bridge!)
        { x: 790, y: 830, w: 330, h: 530, style: 'stone' },
        // Drop-slam ledge (45px clear of Seesaw's left tip!)
        { x: 1030, y: 745, w: 115, h: 24, style: 'stone' },
        // Seesaw floor (80px below Checkpoint 1 â€” slammer easily hops back up!)
        { x: 1120, y: 910, w: 340, h: 450, style: 'stone' },
        // Checkpoint 2 Ice Deck (ONLY reachable via Seesaw catapult!)
        { x: 1460, y: 630, w: 270, h: 26, style: 'ice' },
        // Phased Sky Steps (50px gaps!)
        { x: 1780, y: 575, w: 120, h: 24, owner: 0 },
        { x: 1950, y: 520, w: 120, h: 24, owner: 1 },
        // Neutral Bounce Deck (flush against 2230, zero solid overlap!)
        { x: 2120, y: 490, w: 110, h: 26, style: 'stone' },
        // High Key #1 Deck (left of Bounce Pad!)
        { x: 1840, y: 300, w: 240, h: 24, style: 'ice' },
        // Everest Peak Summit (clear of Bounce Pad at x: 2145..2203!)
        { x: 2230, y: 275, w: 290, h: 1085, style: 'stone' },
      ],
      seesaws: [
        { cx: 1305, cy: 864, baseY: 910, halfW: 115, thickness: 16 },
      ],
      crumbles: [],
      bouncers: [
        { x: 2145, y: 474, w: 58, h: 16, power: -840 },
      ],
      buttons: [
        { x: 230, y: 818, w: 46, color: 'mint', duration: 7.5 },
        { x: 1665, y: 618, w: 46, color: 'coral', latch: true },
      ],
      gates: [
        { x: 300, y: 830, w: 490, h: 20, color: 'mint', kind: 'bridge' },
        { x: 1145, y: 685, w: 315, h: 20, color: 'coral', kind: 'bridge' },
      ],
      lifts: [],
      crates: [],
      hazards: [
        { x1: 455, y1: 715, x2: 455, y2: 815, r: 16, speed: 125 },
        { x1: 645, y1: 715, x2: 645, y2: 815, r: 16, speed: 145 },
        { x1: 1490, y1: 592, x2: 1640, y2: 592, r: 16, speed: 150 },
        { x1: 1865, y1: 262, x2: 2055, y2: 262, r: 16, speed: 160 },
      ],
      checkpoints: [
        { x: 960, y: 830 },
        { x: 1590, y: 630 },
      ],
      keys: [
        { x: 1960, y: 245 },
        { x: 2280, y: 230 },
      ],
      goal: { x: 2380, y: 201, w: 82, h: 74 },
    },

    // =========================================================================
    // LEVEL 23: Swing Shift (2260 x 1140 â€” Pure Pendulum Swing Playground!)
    // =========================================================================
    {
      id: 23,
      hint: 'Anchor at the cliff edges (S / â†“) so your partner can pendulum-swing across the chasms and dangle beneath Checkpoint 1 for the Golden Fish!',
      theme: 'night',
      width: 2260,
      height: 1140,
      tether: { length: 205 },
      spawns: [
        { x: 54, y: 432 },
        { x: 122, y: 432 },
      ],
      solids: [
        // Start cliff
        { x: 0, y: 480, w: 250, h: 660, style: 'stone' },
        // Mid Island (230px pendulum chasm!)
        { x: 480, y: 480, w: 270, h: 660, style: 'stone' },
        // Checkpoint 1 Island (after crumble gauntlet!)
        { x: 1150, y: 455, w: 280, h: 685, style: 'stone' },
        // Slippery Ice Island (230px pendulum chasm!)
        { x: 1660, y: 435, w: 250, h: 705, style: 'ice' },
        // Goal Cliff (120px step up + 60px gap â€” Boost+Catch or swing-launch!)
        { x: 1970, y: 315, w: 290, h: 825, style: 'stone' },
      ],
      crumbles: [
        { x: 830, y: 470, w: 88, h: 20, shakeDur: 0.7 },
        { x: 1005, y: 460, w: 88, h: 20, shakeDur: 0.7 },
      ],
      bouncers: [],
      buttons: [
        { x: 530, y: 468, w: 46, color: 'coral', latch: true },
      ],
      gates: [
        { x: 250, y: 480, w: 230, h: 20, color: 'coral', kind: 'bridge' },
      ],
      lifts: [],
      crates: [],
      hazards: [
        { x1: 960, y1: 350, x2: 960, y2: 455, r: 16, speed: 125 },
        { x1: 1685, y1: 397, x2: 1885, y2: 397, r: 16, speed: 155 },
      ],
      checkpoints: [
        { x: 1290, y: 455 },
      ],
      keys: [
        // Dangle off Checkpoint 1's right edge on the rope!
        { x: 1495, y: 565 },
      ],
      goal: { x: 2100, y: 241, w: 82, h: 74 },
    },

    // =========================================================================
    // LEVEL 24: Tether Tower (1520 x 1360 â€” Vertical Rope-Bound Tower Climb!)
    // =========================================================================
    {
      id: 24,
      hint: 'Climb the vertical rope tower! Boost & catch onto icy tiers, anchor to catch falls, dangle off the left cliff for the key, and reach the peak!',
      theme: 'twilight',
      width: 1520,
      height: 1360,
      tether: { length: 195 },
      spawns: [
        { x: 70, y: 1192 },
        { x: 140, y: 1192 },
      ],
      solids: [
        // Base floor
        { x: 0, y: 1240, w: 460, h: 120, style: 'stone' },
        // Tier 1: 135px Boost + Ledge-Catch!
        { x: 480, y: 1105, w: 230, h: 24, style: 'ice' },
        // Tier 2: Right bounce deck
        { x: 905, y: 970, w: 255, h: 26, style: 'stone' },
        // Checkpoint 1 Deck (clear of Bounce Pad #1 at x: 1065!)
        { x: 680, y: 740, w: 300, h: 28, style: 'stone' },
        // Tier 3: 135px Boost + Ledge-Catch slippery ice overhang (dangle off left edge for key!)
        { x: 340, y: 605, w: 280, h: 24, style: 'ice' },
        // Tier 4: Upper Deck (clear of Bounce Pad #2 at x: 360!)
        { x: 610, y: 390, w: 260, h: 24, style: 'ice' },
        // Goal Summit!
        { x: 1065, y: 260, w: 375, h: 30, style: 'stone' },
      ],
      crumbles: [
        { x: 765, y: 1030, w: 84, h: 20, shakeDur: 0.7 },
        { x: 925, y: 320, w: 84, h: 20, shakeDur: 0.7 },
      ],
      bouncers: [
        // Both bounce pads have 100% open sky above!
        { x: 1065, y: 954, w: 58, h: 16, power: -850 },
        { x: 360, y: 589, w: 58, h: 16, power: -850 },
      ],
      buttons: [],
      gates: [],
      lifts: [],
      crates: [],
      hazards: [
        { x1: 445, y1: 567, x2: 595, y2: 567, r: 16, speed: 145 },
        { x1: 635, y1: 352, x2: 845, y2: 352, r: 16, speed: 160 },
      ],
      checkpoints: [
        { x: 830, y: 740 },
      ],
      keys: [
        // Dangle off the left edge of Tier 3 on the rope!
        { x: 275, y: 710 },
      ],
      goal: { x: 1240, y: 186, w: 82, h: 74 },
    },

    // =========================================================================
    // LEVEL 25 (2480 x 1320 â€” Rope-Bound Boost-Catch + Dual Dangle Keys Finale!)
    // =========================================================================
    {
      id: 25,
      hint: 'Final rope-bound climb! Boost & catch up the opening cliffs, swing across the bumper chasm, dangle for BOTH keys, and sprint to the peak!',
      theme: 'aurora',
      width: 2480,
      height: 1320,
      tether: { length: 205 },
      spawns: [
        { x: 54, y: 672 },
        { x: 122, y: 672 },
      ],
      solids: [
        // Fresh Boost + Ledge-Catch opening (no slope!)
        { x: 0, y: 720, w: 280, h: 600, style: 'stone' },
        { x: 310, y: 590, w: 250, h: 730, style: 'ice' },
        // Checkpoint 1 Island (190px swing gap!)
        { x: 750, y: 590, w: 280, h: 730, style: 'stone' },
        // Mid Slippery Ice Island (230px pendulum chasm!)
        { x: 1260, y: 570, w: 270, h: 750, style: 'ice' },
        // Checkpoint 2 Deck (135px Boost + Ledge-Catch up from 570 -> 435!)
        { x: 1590, y: 435, w: 280, h: 885, style: 'stone' },
        // Grand Summit Peak!
        { x: 2130, y: 330, w: 350, h: 990, style: 'stone' },
      ],
      crumbles: [
        { x: 1960, y: 390, w: 86, h: 20, shakeDur: 0.7 },
      ],
      bouncers: [],
      buttons: [],
      gates: [],
      lifts: [],
      crates: [],
      hazards: [
        { x1: 340, y1: 552, x2: 530, y2: 552, r: 16, speed: 140 },
        { x1: 1145, y1: 455, x2: 1145, y2: 565, r: 16, speed: 125 },
        { x1: 1285, y1: 532, x2: 1500, y2: 532, r: 16, speed: 155 },
        { x1: 2080, y1: 275, x2: 2080, y2: 380, r: 16, speed: 130 },
      ],
      checkpoints: [
        { x: 890, y: 590 },
        { x: 1730, y: 435 },
      ],
      keys: [
        { x: 1095, y: 700 },
        { x: 1935, y: 545 },
      ],
      goal: { x: 2300, y: 256, w: 82, h: 74 },
    },
  ];
})(window.Waddle);
