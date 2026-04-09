/**
 * Type definitions for JSLearn — JavaScript learning platform data.
 */

export interface CodeExample {
  title: string;
  titleKa?: string;
  titleRu?: string;
  code: string;
  output?: string;
}

export interface Chapter {
  id: number;
  title: string;
  titleKa: string;
  titleRu?: string;
  titleHy?: string;
  titleAz?: string;
  description: string;
  descriptionKa: string;
  descriptionRu?: string;
  descriptionHy?: string;
  descriptionAz?: string;
  icon: string;
  keyTopics: string[];
  keyTopicsKa: string[];
  keyTopicsRu?: string[];
  keyTopicsHy?: string[];
  keyTopicsAz?: string[];
  summary: string;
  summaryKa?: string;
  summaryRu?: string;
  summaryHy?: string;
  summaryAz?: string;
  keyPoints: string[];
  keyPointsKa?: string[];
  keyPointsRu?: string[];
  keyPointsHy?: string[];
  keyPointsAz?: string[];
  funFact: string;
  funFactKa?: string;
  funFactRu?: string;
  funFactHy?: string;
  funFactAz?: string;
  realWorld: string;
  realWorldKa?: string;
  realWorldRu?: string;
  realWorldHy?: string;
  realWorldAz?: string;
  keyFigures?: string[];
  keyFiguresKa?: string[];
  keyFiguresRu?: string[];
  keyFiguresHy?: string[];
  keyFiguresAz?: string[];
  codeExamples?: CodeExample[];
}

export interface QuizQuestion {
  id: string;
  question: string;
  questionKa?: string;
  questionRu?: string;
  questionHy?: string;
  options: string[];
  optionsKa?: string[];
  optionsRu?: string[];
  optionsHy?: string[];
  correctIndex: number;
  explanation: string;
  explanationKa?: string;
  explanationRu?: string;
  explanationHy?: string;
}

export interface Quiz {
  id: string;
  chapterId: number;
  title: string;
  titleKa?: string;
  titleRu?: string;
  titleHy?: string;
  questions: QuizQuestion[];
}

export interface KeyFigure {
  name: string;
  nameKa: string;
  nameRu?: string;
  nameHy?: string;
  nameAz?: string;
  years: string;
  photo: string;
  nationality: string;
  nationalityKa?: string;
  nationalityRu?: string;
  nationalityHy?: string;
  nationalityAz?: string;

  contribution: string;
  contributionKa?: string;
  contributionRu?: string;
  contributionHy?: string;
  details: string;
  detailsKa?: string;
  detailsRu?: string;
  detailsHy?: string;
  field: string;
  fieldKa?: string;
  fieldRu?: string;
  fieldHy?: string;
  fieldAz?: string;
  contributionAz?: string;
  detailsAz?: string;
}

export interface Fact {
  id: number;
  text: string;
  textKa: string;
  textRu?: string;
  textHy?: string;
  textAz?: string;
  source: string;
  category: string;
  icon: string;
  term?: string;
  title?: string;
}

export interface Story {
  id: number;
  title: string;
  titleKa: string;
  titleRu?: string;
  titleHy?: string;
  titleAz?: string;
  chapterId: number;
  content: string;
  contentKa: string;
  contentRu?: string;
  contentHy?: string;
  contentAz?: string;
  moral: string;
  moralKa: string;
  moralRu?: string;
  moralHy?: string;
  moralAz?: string;
  icon: string;
  term?: string;
}


export interface MemoryCard {
  id: number;
  term: string;
  termKa?: string;
  termRu?: string;
  termHy?: string;
  termAz?: string;
  definition: string;
  definitionKa?: string;
  definitionRu?: string;
  definitionHy?: string;
  definitionAz?: string;
  category: string;
}

// ─────────────────────────────────────────────────────────────
//  THE LIVING WORD — New Testament Data Models
// ─────────────────────────────────────────────────────────────

/** Liturgical group the book belongs to */
export type NTBookGroup = 'gospels' | 'acts' | 'pauline' | 'general' | 'revelation';

/** The three user experience layers */
export type StudyLayer = 'children' | 'seeker' | 'deep';

/** A single NT book (Matthew → Revelation) */
export interface NTBook {
  id: number;
  slug: string;                 // e.g. 'matthew'
  abbreviation: string;         // e.g. 'Mt'
  title: string;                // English canonical title
  titleKa?: string;
  titleRu?: string;
  titleHy?: string;
  greekTitle?: string;          // Greek original title
  group: NTBookGroup;
  chapterCount: number;
  author: string;               // Tradition-based attribution
  dateWritten?: string;         // Approximate date e.g. "c. 80–90 AD"
  themes: string[];             // Key theological themes
  summary: string;              // 1–2 sentence summary
  summaryKa?: string;
  summaryRu?: string;
  summaryHy?: string;
  childrenSummary: string;      // Simplified summary for children's view
  childrenSummaryKa?: string;
  childrenSummaryRu?: string;
  icon: string;                 // Iconify icon id
  iconSymbol?: string;          // Liturgical symbol (e.g. 'eagle' for John)
  liturgicalColor?: string;     // CSS color for feast days
  sortOrder: number;
}

/** A Greek word with its definition and Orthodox theological context */
export interface GreekWord {
  greek: string;                // e.g. "ἀγάπη"
  transliteration: string;      // e.g. "agape"
  pronunciation?: string;
  definition: string;
  definitionKa?: string;
  orthodoxContext: string;      // Orthodox theological significance
  orthodoxContextKa?: string;
  category: 'christology' | 'ecclesiology' | 'soteriology' | 'liturgy' | 'ethics' | 'eschatology' | 'general';
  occurrences?: string[];       // verse references
}

/** A NT parable or narrative passage */
export interface Parable {
  id: number;
  slug?: string;
  title: string;
  titleKa?: string;
  titleRu?: string;
  titleHy?: string;
  bookId: number;               // references NTBook.id
  bookSlug: string;
  chapter: number;
  verseStart: number;
  verseEnd: number;
  content: string;              // simplified parable text
  contentKa?: string;
  contentRu?: string;
  contentHy?: string;
  moral: string;                // Orthodox spiritual lesson
  moralKa?: string;
  moralRu?: string;
  moralHy?: string;
  icon: string;
  liturgicalRelevance?: string; // When this passage is read in the liturgy
  childrenVersion?: string;     // Very simplified version for children
}

/** A Church Father or Apostle profile */
export interface ChurchFather {
  id: number;
  name: string;
  nameKa?: string;
  nameRu?: string;
  nameHy?: string;
  title: string;                // e.g. 'Apostle', 'Archbishop of Constantinople'
  titleKa?: string;
  years: string;                // e.g. 'c. 347–407 AD'
  feastDay: string;             // e.g. 'November 13'
  photo: string;                // icon image URL or placeholder
  nationality?: string;
  contribution: string;
  contributionKa?: string;
  majorWorks: string[];
  knownFor: string;
  knownForKa?: string;
  category: 'apostle' | 'evangelist' | 'father' | 'confessor';
  prayerQuote?: string;         // A famous short quote for contemplation
}

/** A piece of Patristic wisdom (replaces Fact) */
export interface PatristicWisdom {
  id: number;
  text: string;
  textKa?: string;
  textRu?: string;
  textHy?: string;
  fatherName: string;
  fatherSlug?: string;          // links to ChurchFather
  sourceWork?: string;          // e.g. 'Homilies on Matthew'
  topic: string;                // e.g. 'prayer', 'love', 'repentance'
  icon: string;
  verseRef?: string;            // optional supporting verse
}

/** A biblical vocabulary term (replaces MemoryCard) */
export interface BiblicalTerm {
  id: number;
  term: string;
  termKa?: string;
  termRu?: string;
  termHy?: string;
  greekWord?: string;
  transliteration?: string;
  definition: string;
  definitionKa?: string;
  definitionRu?: string;
  definitionHy?: string;
  category: 'greek' | 'theology' | 'liturgy' | 'person' | 'place' | 'symbol' | 'christology' | 'eschatology';
  verseRef?: string;
}

/** A single liturgical day's reading appointment */
export interface LiturgicalReading {
  id: number;
  month: number;
  day: number;
  feastName?: string;
  feastNameKa?: string;
  feastCategory: 'great' | 'middle' | 'small' | 'weekday' | 'fast';
  liturgicalColor: string;      // CSS color string
  gospelRef?: string;           // e.g. 'John 1:1-18'
  epistleRef?: string;          // e.g. 'Romans 3:21-26'
  otRef?: string;               // OT reading for Vespers
  bookId?: number;              // primary NTBook featured
  tone?: number;                // Octoechos tone 1-8
  note?: string;
  noteKa?: string;
}

/** An OT cross-reference linked to an NT verse */
export interface CrossReference {
  id: number;
  ntBookId: number;
  ntChapter: number;
  ntVerse: number;
  otBook: string;               // e.g. 'Isaiah'
  otChapter: number;
  otVerse: number;
  otText: string;               // OT passage text
  ntText: string;               // NT passage text
  relationshipType: 'fulfillment' | 'allusion' | 'typology' | 'quotation';
  note?: string;
}

/** A Patristic commentary on a specific NT verse */
export interface PatristicComment {
  id: number;
  bookId: number;
  chapter: number;
  verse: number;
  fatherName: string;
  sourceWork: string;
  text: string;
  textKa?: string;
}

/** Scripture memory quiz question */
export interface ScriptureQuestion {
  id: string;
  bookId: number;
  chapter?: number;
  verseRef?: string;
  verseText?: string;
  question: string;
  questionKa?: string;
  questionRu?: string;
  questionHy?: string;
  options: string[];
  optionsKa?: string[];
  optionsRu?: string[];
  optionsHy?: string[];
  correctIndex: number;
  explanation: string;
  explanationKa?: string;
  explanationRu?: string;
  explanationHy?: string;
  difficulty: 'children' | 'seeker' | 'deep';
}

/** A scripture memory quiz for a given NT book */
export interface ScriptureQuiz {
  id: string;
  bookId: number;
  bookSlug: string;
  title: string;
  titleKa?: string;
  questions: ScriptureQuestion[];
}
