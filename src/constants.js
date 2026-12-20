window.Waddle = window.Waddle || {};

(function (W) {
  W.VIEW_W = 960;
  W.VIEW_H = 540;
  W.FIXED_DT = 1 / 60;

  W.PHYSICS = {
    GRAVITY: 1450,
    MAX_FALL: 820,
    FLAP_MAX_FALL: 215,
    FLAP_DRAG: 2400,
    FLAP_MAX_TIME: 0.65,
    FLAP_AIR_SPEED: 195,
    MOVE_ACCEL: 2450,
    AIR_ACCEL: 1750,
    ICE_ACCEL: 920,
    MAX_SPEED: 260,
    CARRY_MAX_SPEED: 218,
    SLIDE_BOOST_SPEED: 315,
    SLIDE_MAX_SPEED: 360,
    SLOPE_SLIDE_ACCEL: 720,
    SLOPE_SLIDE_MAX: 480,
    GROUND_FRICTION: 2300,
    ICE_FRICTION: 260,
    SLIDE_FRICTION: 380,
    ICE_SLIDE_FRICTION: 165,
    AIR_FRICTION: 400,
    JUMP_VEL: -570,
    CARRY_JUMP_VEL: -490,
    HEAD_BOUNCE_VEL: -625,
    ESCAPE_JUMP_VEL: -525,
    BOUNCE_PAD_VEL: -790,
    COYOTE_TIME: 0.11,
    JUMP_BUFFER: 0.11,
    TOSS_VX: 445,
    TOSS_VY: -555,
    LOB_VX: 215,
    LOB_VY: -690,
    CRATE_TOSS_VX: 395,
    CRATE_TOSS_VY: -475,
    CRATE_LOB_VX: 185,
    CRATE_LOB_VY: -600,
    GRAB_RANGE_X: 54,
    GRAB_RANGE_Y: 48,
    PENGUIN_W: 36,
    PENGUIN_H: 44,
    PENGUIN_SLIDE_H: 24,
    CRATE_SIZE: 38,
    SWING_PUMP: 620,
    SWING_JUMP_VY: -490,
  };

  W.PALETTE = {
    ink: '#1A1A1F',
    stickerWhite: '#FFFFFF',
    heartRed: '#FF2D46',
    heartGlow: '#FF6B7F',
    beak: '#F6B980',
    beakShade: '#E09B5E',
    feet: '#F6B980',
    waterTop: '#6CC7F5',
    waterDeep: '#3E9CD6',
    crateFill: '#E8B87D',
    crateTrim: '#C99252',
    gold: '#FFD24C',
    goldLight: '#FFF3B0',
    bounceTop: '#FF5E7E',
    bounceBase: '#FFFFFF',
  };

  // Both penguins match the user's chibi sticker art style:
  // Crisp white sticker border, thick black ink outline, pure white M-shaped face mask,
  // big low glossy eyes, soft peach beak & webbed feet.
  W.PENGUINS = [
    {
      id: 0,
      name: 'Dee',
      body: '#333438',       // Classic charcoal-black from user's art
      bodyShade: '#25262A',
      face: '#FFFFFF',
      badgeColor: '#FF2D46', // Signature red heart accent
      label: 'Dee',
    },
    {
      id: 1,
      name: 'Doo',
      body: '#6E7484',       // Soft baby-penguin slate grey (contrasts cleanly with P1)
      bodyShade: '#585D6B',
      face: '#FFFFFF',
      badgeColor: '#4FD1C5', // Crisp glacier-teal accent
      label: 'Doo',
    },
  ];

  W.EMOTES = ['❤️', '💢', '💦', '✨', '❗'];

  W.COLOR_MAP = {
    coral: { fill: '#FF6B7D', dark: '#D94357', light: '#FFB8C1' },
    mint: { fill: '#57D6A7', dark: '#2FA87C', light: '#B8F2DC' },
    butter: { fill: '#FFD15C', dark: '#D9A126', light: '#FFEDB8' },
    lavender: { fill: '#A88CFF', dark: '#7759D6', light: '#DCD0FF' },
  };
})(window.Waddle);
