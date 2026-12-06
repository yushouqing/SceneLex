import type { BilingualText, GrammarExercise, SceneDialogue, SceneStory, VocabTag } from '@/types/scenelex';

/**
 * Curated semantic visual motif keys rendered as Editorial Ligne-Claire SVG
 * illustrations in `EditorialMotifs.tsx` and `TopicVisualBoardArtwork.tsx`.
 */
export type VisualMotif =
  | 'wave-greeting'
  | 'id-form'
  | 'school-building'
  | 'study-books'
  | 'graduation-cap'
  | 'speech-bubbles'
  | 'weather-sun'
  | 'telephone'
  | 'numbers-calc'
  | 'ruler-measure'
  | 'clock-time'
  | 'calendar-date'
  | 'shapes-colors'
  | 'compass-position'
  | 'money-wallet'
  | 'shopping-bag'
  | 'family-people'
  | 'portrait-face'
  | 'baby-care'
  | 'document-seal'
  | 'heart-emotion'
  | 'house-home'
  | 'key-lease'
  | 'apartment-building'
  | 'garden-yard'
  | 'dining-table'
  | 'sofa-living'
  | 'bath-tub'
  | 'bed-bedroom'
  | 'broom-clean'
  | 'wrench-repair'
  | 'fruit-basket'
  | 'vegetables'
  | 'meat-protein'
  | 'fish-seafood'
  | 'grocery-cart'
  | 'package-jar'
  | 'cooking-pot'
  | 'knife-utensil'
  | 'burger-fastfood'
  | 'restaurant-plate'
  | 'tshirt-casual'
  | 'winter-coat'
  | 'pajamas-sleep'
  | 'hardhat-uniform'
  | 'shoes-bag'
  | 'fabric-pattern'
  | 'sewing-needle'
  | 'laundry-wash'
  | 'body-anatomy'
  | 'toothbrush-hygiene'
  | 'thermometer-symptom'
  | 'stethoscope-clinic'
  | 'pill-pharmacy'
  | 'firstaid-cross'
  | 'tooth-dental'
  | 'hospital-bed'
  | 'city-skyline'
  | 'traffic-light'
  | 'mall-store'
  | 'bank-vault'
  | 'library-books'
  | 'mail-post'
  | 'car-license'
  | 'gavel-law'
  | 'shield-safety'
  | 'alert-disaster'
  | 'bus-transit'
  | 'road-sign'
  | 'map-pin'
  | 'car-sedan'
  | 'car-engine'
  | 'airplane-travel'
  | 'briefcase-job'
  | 'laptop-office'
  | 'factory-gear'
  | 'plant-farm'
  | 'hotel-key'
  | 'hammer-tool'
  | 'helmet-construction'
  | 'essay-pen'
  | 'math-formula'
  | 'science-flask'
  | 'globe-history'
  | 'computer-web'
  | 'planet-space'
  | 'tree-flower'
  | 'animal-wildlife'
  | 'solar-energy'
  | 'park-bench'
  | 'beach-wave'
  | 'camp-outdoor'
  | 'ball-sport'
  | 'camera-photo'
  | 'music-note'
  | 'gift-holiday'
  | 'action-talk'
  | 'action-move'
  | 'action-write'
  | 'action-check';

export interface TopicVocabDraft {
  /** English word or phrase */
  word: string;
  /** Accurate IPA */
  ipa: string;
  /** Simplified Chinese */
  zhCN: string;
  /** Traditional Chinese */
  zhTW: string;
  /** Part of speech, e.g. 'noun' | 'verb phrase' | 'adjective' */
  partOfSpeech: string;
  /** CEFR / Core3000 / AWL tags */
  tags: VocabTag[];
  /** Natural English collocation */
  collocation: string;
  /** Authentic bilingual example sentence */
  example: BilingualText;
  /** Editorial visual motif drawn on the tile */
  motif: VisualMotif;
  /** Optional usage/cultural tip */
  note?: BilingualText;
}

export interface TopicCurriculum {
  /** Exact topic code from units.ts, e.g. '1.1', '3.8', '11.10' */
  code: string;
  /** Exact unitId from units.ts */
  unitId: string;
  /** URL-safe unique scene slug */
  slug: string;
  /** Bilingual scene title */
  title: BilingualText;
  /** Bilingual learning summary subtitle */
  subtitle: BilingualText;
  /** 8 core object/concept vocabulary items (badges 1..8) */
  objects: TopicVocabDraft[];
  /** 4 core action/verb phrase items (badges A..D) */
  actions: TopicVocabDraft[];
  /** 2 bonus More Vocabulary terms */
  moreVocabulary: Array<{
    term: string;
    definition: BilingualText;
  }>;
  /** Topic-specific micro-grammar tip */
  grammarTip: {
    title: BilingualText;
    rules: BilingualText[];
  };
  /** 3 interactive grammar exercises */
  grammarExercises: GrammarExercise[];
  /** Bilingual contextual story */
  story: SceneStory;
  /** Interactive roleplay dialogue */
  dialogues: SceneDialogue[];
  /** Copyable AI roleplay prompt */
  roleplayPrompt: string;
}
