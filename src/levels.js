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
        { x: 320, y: 465, w: 220, h: 215, style: 'ice' },
        // Mid checkpoint island after crumble gap
        { x: 760, y: 465, w: 240, h: 215, style: 'stone' },
        // Slippery ice bridge deck
        { x: 1120, y: 420, w: 210, h: 26, style: 'ice' },
        // Catch platform below ice deck (punishing drop, not instant death!)
        { x: 1050, y: 585, w: 260, h: 95, style: 'stone' },
        // Final goal plateau
        { x: 1410, y: 315, w: 270, h: 365, style: 'stone' },
      ],
      crumbles: [
        { x: 600, y: 465, w: 96, h: 20 },
      ],
      bouncers: [
        // Bounce back up from the lower catch deck!
        { x: 1145, y: 569, w: 58, h: 16, power: -760 },
      ],
      buttons: [
        { x: 380, y: 453, w: 46, color: 'coral', latch: true },
        // Timed button on mid island extends final helper step
        { x: 920, y: 453, w: 46, color: 'mint', duration: 6.5 },
      ],
      gates: [
        { x: 210, y: 530, w: 110, h: 20, color: 'coral', kind: 'bridge' },
        { x: 1330, y: 375, w: 80, h: 20, color: 'mint', kind: 'bridge' },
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
        { x: 740, y: 270, w: 320, h: 28, style: 'stone' },
      ],
      crumbles: [
        { x: 725, y: 675, w: 96, h: 20 },
        { x: 625, y: 330, w: 92, h: 20 },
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
        { x: 640, y: 590, w: 250, h: 150, style: 'stone' },
        // Checkpoint plateau
        { x: 1040, y: 520, w: 270, h: 220, style: 'ice' },
        // High key shelf above checkpoint plateau
        { x: 1090, y: 335, w: 170, h: 22, style: 'stone' },
        // Right tower base
        { x: 1470, y: 520, w: 450, h: 220, style: 'stone' },
        // Summit goal deck
        { x: 1620, y: 275, w: 300, h: 26, style: 'stone' },
      ],
      crumbles: [
        { x: 315, y: 615, w: 96, h: 20, shakeDur: 0.75 },
        { x: 925, y: 555, w: 90, h: 20, shakeDur: 0.65 },
        { x: 1345, y: 520, w: 92, h: 20, shakeDur: 0.65 },
      ],
      bouncers: [
        { x: 1500, y: 504, w: 58, h: 16, power: -820 },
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
        // Final summit bridge left
        { x: 820, y: 270, w: 370, h: 28, style: 'stone' },
      ],
      crumbles: [
        { x: 1215, y: 330, w: 86, h: 20 },
      ],
      bouncers: [
        { x: 1470, y: 924, w: 58, h: 16, power: -820 },
        { x: 1355, y: 704, w: 58, h: 16, power: -790 },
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
        { x: 560, y: 1160, w: 300, h: 100, style: 'ice' },
        { x: 1030, y: 1110, w: 280, h: 150, style: 'stone' }, // Checkpoint 1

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
        // Summit path
        { x: 560, y: 285, w: 230, h: 24, style: 'ice' },
        { x: 1060, y: 230, w: 340, h: 30, style: 'stone' }, // Goal Summit!
      ],
      crumbles: [
        { x: 905, y: 1135, w: 94, h: 20, shakeDur: 0.7 },
        { x: 840, y: 265, w: 88, h: 20, shakeDur: 0.65 },
        { x: 950, y: 248, w: 88, h: 20, shakeDur: 0.65 },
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
  ];
})(window.Waddle);
