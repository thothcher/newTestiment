/**
 * Curated image URLs for the app — replacing generic emoji/MDI icons.
 * Sources: Unsplash (static URLs, no API key), Wikimedia Commons (public domain).
 * Format: ?w=WIDTH&h=HEIGHT&fit=crop&auto=format&q=80
 */

// ── Hero & Page Headers ─────────────────────────────────────
export const HERO_IMAGE = 'https://images.unsplash.com/photo-1507842217343-583bb7270b66?w=1400&h=600&fit=crop&auto=format&q=80';
export const GLOSSARY_HERO = 'https://images.unsplash.com/photo-1456513080510-7bf3a84b82f8?w=1400&h=400&fit=crop&auto=format&q=80';
export const FATHERS_HERO = 'https://images.unsplash.com/photo-1548407260-da850faa41e8?w=1400&h=400&fit=crop&auto=format&q=80';

// ── Feature section images ──────────────────────────────────
export const FEATURE_IMAGES: Record<string, string> = {
  books:      'https://images.unsplash.com/photo-1524995997946-a1c2e315a42f?w=400&h=260&fit=crop&auto=format&q=80',
  fathers:    'https://images.unsplash.com/photo-1548407260-da850faa41e8?w=400&h=260&fit=crop&auto=format&q=80',
  calendar:   'https://images.unsplash.com/photo-1513128034602-7814ccaddd4e?w=400&h=260&fit=crop&auto=format&q=80',
  parables:   'https://images.unsplash.com/photo-1501785888041-af3ef285b470?w=400&h=260&fit=crop&auto=format&q=80',
  glossary:   'https://images.unsplash.com/photo-1457369804613-52c61a468e7d?w=400&h=260&fit=crop&auto=format&q=80',
  memoryGame: 'https://images.unsplash.com/photo-1606326608606-aa0b62935f2b?w=400&h=260&fit=crop&auto=format&q=80',
};

// ── Gospel book images ──────────────────────────────────────
export const GOSPEL_IMAGES: Record<string, string> = {
  matthew: 'https://images.unsplash.com/photo-1504052434569-70ad5836ab65?w=400&h=300&fit=crop&auto=format&q=80',
  mark:    'https://images.unsplash.com/photo-1509021436665-8f07dbf5bf1d?w=400&h=300&fit=crop&auto=format&q=80',
  luke:    'https://images.unsplash.com/photo-1490533562178-7460e28f7fba?w=400&h=300&fit=crop&auto=format&q=80',
  john:    'https://images.unsplash.com/photo-1473186578172-c141e6798cf4?w=400&h=300&fit=crop&auto=format&q=80',
};

// ── Great Feast images (keyed by numeric feast id) ──────────
export const FEAST_IMAGES: Record<number, string> = {
  1:  'https://images.unsplash.com/photo-1474552226712-ac0f0961a954?w=360&h=240&fit=crop&auto=format&q=80',
  2:  'https://images.unsplash.com/photo-1445445290350-18a3b86e0b5a?w=360&h=240&fit=crop&auto=format&q=80',
  3:  'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=360&h=240&fit=crop&auto=format&q=80',
  4:  'https://images.unsplash.com/photo-1512389142860-9c449e58a814?w=360&h=240&fit=crop&auto=format&q=80',
  5:  'https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?w=360&h=240&fit=crop&auto=format&q=80',
  6:  'https://images.unsplash.com/photo-1548407260-da850faa41e8?w=360&h=240&fit=crop&auto=format&q=80',
  7:  'https://images.unsplash.com/photo-1490750967868-88aa4f44baee?w=360&h=240&fit=crop&auto=format&q=80',
  8:  'https://images.unsplash.com/photo-1416339306562-f3d12fefd36f?w=360&h=240&fit=crop&auto=format&q=80',
  9:  'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=360&h=240&fit=crop&auto=format&q=80',
  10: 'https://images.unsplash.com/photo-1475924156734-496f6cac6ec1?w=360&h=240&fit=crop&auto=format&q=80',
  11: 'https://images.unsplash.com/photo-1470252649378-9c29740c9fa8?w=360&h=240&fit=crop&auto=format&q=80',
  12: 'https://images.unsplash.com/photo-1518837695005-2083093ee35b?w=360&h=240&fit=crop&auto=format&q=80',
};

// ── Study layer images ──────────────────────────────────────
export const LAYER_IMAGES: Record<string, string> = {
  children: 'https://images.unsplash.com/photo-1503676260728-1c00da094a0b?w=600&h=400&fit=crop&auto=format&q=80',
  seeker:   'https://images.unsplash.com/photo-1481627834876-b7833e8f5570?w=600&h=400&fit=crop&auto=format&q=80',
  deep:     'https://images.unsplash.com/photo-1461360228754-6e81c478b882?w=600&h=400&fit=crop&auto=format&q=80',
};

// ── Fact category images ────────────────────────────────────
export const FACT_CATEGORY_IMAGES: Record<string, string> = {
  'ისტორია':    'https://images.unsplash.com/photo-1461360228754-6e81c478b882?w=80&h=80&fit=crop&auto=format&q=80',
  'ენა':        'https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=80&h=80&fit=crop&auto=format&q=80',
  'ეკოსისტემა': 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=80&h=80&fit=crop&auto=format&q=80',
  'ბრაუზერი':   'https://images.unsplash.com/photo-1558618666-fcd25c85f82e?w=80&h=80&fit=crop&auto=format&q=80',
  'წარმადობა':  'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=80&h=80&fit=crop&auto=format&q=80',
};

// ── Category translation map (Georgian categories → all langs) ──
export const CATEGORY_TRANSLATIONS: Record<string, Record<string, string>> = {
  'ისტორია':    { en: 'History', ka: 'ისტორია', ru: 'История', hy: 'Patmutyun', az: 'Tarix' },
  'ენა':        { en: 'Language', ka: 'ენა', ru: 'Язык', hy: 'Lezu', az: 'Dil' },
  'ეკოსისტემა': { en: 'Ecosystem', ka: 'ეკოსისტემა', ru: 'Экосистема', hy: 'Ekosistem', az: 'Ekosistem' },
  'ბრაუზერი':   { en: 'Browser', ka: 'ბრაუზერი', ru: 'Браузер', hy: 'Brauzer', az: 'Brauzer' },
  'წარმადობა':  { en: 'Performance', ka: 'წარმადობა', ru: 'Производительность', hy: 'Katarumnakyut', az: 'Performans' },
};
