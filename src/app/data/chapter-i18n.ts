import { Lang } from '../services/language.service';
import { CHAPTERS } from './chapters';

/**
 * Get a localized chapter field. Falls back to English.
 * Reads data directly from CHAPTERS to avoid duplication.
 */
export function chapterText(
  chapterId: number,
  field: 'title' | 'description' | 'keyTopics' | 'summary' | 'keyPoints' | 'funFact' | 'realWorld',
  lang: Lang
): string | string[] {
  const ch = CHAPTERS.find(c => c.id === chapterId);
  if (!ch) return '';

  const langField = lang === 'en' ? field : (`${field}${lang.charAt(0).toUpperCase()}${lang.slice(1)}` as keyof typeof ch);

  if (ch[langField] != null) {
    return ch[langField] as string | string[];
  }

  // Fallback to English field
  const val = ch[field as keyof typeof ch];
  return (val as string | string[]) ?? '';
}
