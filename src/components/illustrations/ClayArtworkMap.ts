/**
 * Registry of Pixar-grade 3D Polymer Clay Isometric Diorama WebP artworks
 * stored in `public/scenes/` (1200x760 crisp WebP, ~65–85 KB each),
 * paired with pixel-calibrated interactive hotspot boxes so every numbered pin
 * sits squarely on top of the exact 3D clay object in the artwork.
 */
export interface CalibratedHotspotBox {
  x: number;
  y: number;
  w: number;
  h: number;
  badgeX: number;
  badgeY: number;
}

export const CLAY_ARTWORK_BY_SCENE_ID: Record<string, string> = {
  'unit-03-kitchen': '/scenes/kitchen-vocabulary.webp',
  'unit-02-people': '/scenes/daily-routines-feelings.webp',
  'unit-08-transportation': '/scenes/airport-travel-hub.webp',
};

export const CLAY_HOTSPOT_OVERRIDES: Record<string, Record<string, CalibratedHotspotBox>> = {
  'unit-03-kitchen': {
    'kitchen-cabinet': { x: 235, y: 12, w: 280, h: 205, badgeX: 365, badgeY: 105 },
    'kitchen-sink': { x: 755, y: 365, w: 195, h: 165, badgeX: 855, badgeY: 460 },
    'kitchen-dish-rack': { x: 910, y: 525, w: 115, h: 85, badgeX: 965, badgeY: 565 },
    'kitchen-coffee-maker': { x: 622, y: 585, w: 72, h: 92, badgeX: 658, badgeY: 632 },
    'kitchen-garbage-disposal': { x: 760, y: 530, w: 140, h: 105, badgeX: 825, badgeY: 582 },
    'kitchen-dishwasher': { x: 865, y: 590, w: 185, h: 155, badgeX: 965, badgeY: 675 },
    'kitchen-refrigerator': { x: 88, y: 380, w: 235, h: 315, badgeX: 205, badgeY: 530 },
    'kitchen-freezer': { x: 88, y: 165, w: 235, h: 210, badgeX: 205, badgeY: 275 },
    'kitchen-toaster': { x: 968, y: 365, w: 135, h: 140, badgeX: 1035, badgeY: 445 },
    'kitchen-blender': { x: 438, y: 195, w: 86, h: 168, badgeX: 480, badgeY: 280 },
    'kitchen-microwave': { x: 330, y: 255, w: 120, h: 160, badgeX: 385, badgeY: 335 },
    'kitchen-stove': { x: 485, y: 330, w: 185, h: 98, badgeX: 565, badgeY: 388 },
    'kitchen-oven': { x: 475, y: 432, w: 155, h: 135, badgeX: 548, badgeY: 495 },
    'kitchen-counter': { x: 342, y: 575, w: 270, h: 165, badgeX: 455, badgeY: 660 },
    'kitchen-cutting-board': { x: 655, y: 378, w: 165, h: 92, badgeX: 735, badgeY: 424 },
    'kitchen-frying-pan': { x: 605, y: 300, w: 105, h: 98, badgeX: 655, badgeY: 348 },
    'kitchen-action-rinse': { x: 845, y: 345, w: 100, h: 80, badgeX: 892, badgeY: 382 },
    'kitchen-action-preheat': { x: 518, y: 420, w: 98, h: 72, badgeX: 565, badgeY: 455 },
    'kitchen-action-chop': { x: 695, y: 352, w: 120, h: 72, badgeX: 752, badgeY: 385 },
    'kitchen-action-wipe': { x: 695, y: 585, w: 135, h: 105, badgeX: 760, badgeY: 640 },
  },
  'unit-02-people': {
    'ppl-alarm-clock': { x: 108, y: 375, w: 92, h: 110, badgeX: 154, badgeY: 428 },
    'ppl-family-photo': { x: 158, y: 145, w: 168, h: 185, badgeX: 242, badgeY: 235 },
    'ppl-passport': { x: 375, y: 140, w: 84, h: 115, badgeX: 416, badgeY: 196 },
    'ppl-birth-cert': { x: 448, y: 180, w: 112, h: 88, badgeX: 504, badgeY: 222 },
    'ppl-commuter-bag': { x: 448, y: 295, w: 92, h: 100, badgeX: 494, badgeY: 345 },
    'ppl-glasses': { x: 495, y: 345, w: 86, h: 64, badgeX: 538, badgeY: 376 },
    'ppl-confident': { x: 240, y: 290, w: 128, h: 130, badgeX: 304, badgeY: 355 },
    'ppl-exhausted': { x: 195, y: 410, w: 195, h: 130, badgeX: 290, badgeY: 475 },
    'ppl-relieved': { x: 890, y: 355, w: 135, h: 175, badgeX: 956, badgeY: 440 },
    'ppl-anxious': { x: 910, y: 215, w: 155, h: 140, badgeX: 988, badgeY: 285 },
    'ppl-proud': { x: 730, y: 390, w: 118, h: 175, badgeX: 788, badgeY: 475 },
    'ppl-curly-hair': { x: 568, y: 395, w: 130, h: 165, badgeX: 632, badgeY: 472 },
    'ppl-act-wakeup': { x: 110, y: 485, w: 115, h: 85, badgeX: 166, badgeY: 526 },
    'ppl-act-catchup': { x: 505, y: 495, w: 140, h: 120, badgeX: 575, badgeY: 555 },
    'ppl-act-stress': { x: 988, y: 390, w: 115, h: 155, badgeX: 1045, badgeY: 465 },
    'ppl-act-celebrate': { x: 655, y: 505, w: 125, h: 110, badgeX: 718, badgeY: 560 },
  },
  'unit-08-transportation': {
    'tr-boarding-pass': { x: 195, y: 265, w: 110, h: 185, badgeX: 250, badgeY: 350 },
    'tr-security': { x: 410, y: 205, w: 190, h: 195, badgeX: 505, badgeY: 295 },
    'tr-carryon': { x: 580, y: 305, w: 88, h: 130, badgeX: 624, badgeY: 370 },
    'tr-gate': { x: 145, y: 65, w: 320, h: 205, badgeX: 295, badgeY: 170 },
    'tr-baggage-claim': { x: 735, y: 215, w: 235, h: 160, badgeX: 855, badgeY: 295 },
    'tr-customs': { x: 665, y: 255, w: 105, h: 155, badgeX: 718, badgeY: 325 },
    'tr-windshield': { x: 665, y: 425, w: 135, h: 115, badgeX: 732, badgeY: 482 },
    'tr-mirror': { x: 625, y: 505, w: 115, h: 95, badgeX: 682, badgeY: 552 },
    'tr-trunk': { x: 795, y: 405, w: 130, h: 135, badgeX: 860, badgeY: 472 },
    'tr-spare-tire': { x: 905, y: 470, w: 92, h: 75, badgeX: 952, badgeY: 505 },
    'tr-jumper': { x: 905, y: 535, w: 105, h: 65, badgeX: 958, badgeY: 565 },
    'tr-yield': { x: 398, y: 405, w: 92, h: 165, badgeX: 444, badgeY: 465 },
    'tr-act-checkin': { x: 195, y: 380, w: 110, h: 80, badgeX: 250, badgeY: 420 },
    'tr-act-security': { x: 360, y: 295, w: 115, h: 95, badgeX: 418, badgeY: 342 },
    'tr-act-board': { x: 320, y: 175, w: 135, h: 95, badgeX: 388, badgeY: 222 },
    'tr-act-declare': { x: 668, y: 355, w: 95, h: 65, badgeX: 715, badgeY: 388 },
  },
};

export function getClayArtworkUrl(sceneId: string): string | undefined {
  return CLAY_ARTWORK_BY_SCENE_ID[sceneId];
}
