import { Component, ChangeDetectionStrategy, signal, computed, inject, CUSTOM_ELEMENTS_SCHEMA } from '@angular/core';
import { FACTS } from '../../data/book-data';
import { LanguageService } from '../../services/language.service';
import { CATEGORY_TRANSLATIONS } from '../../data/images';
import { Fact } from '../../data/types';

@Component({
  selector: 'app-facts',
  imports: [],
  schemas: [CUSTOM_ELEMENTS_SCHEMA],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="page">
      <div class="container">
        <div class="page-header">
          <h1 class="page-title">{{ langService.t('facts.title') }}</h1>
          <p class="page-subtitle">{{ langService.t('facts.subtitle') }}</p>
        </div>

        <div class="filter-bar">
          <button class="filter-btn" [class.active]="activeCategory() === 'all'" (click)="activeCategory.set('all')">{{ langService.t('facts.all') }}</button>
          @for (cat of categories; track cat) {
            <button class="filter-btn" [class.active]="activeCategory() === cat" (click)="activeCategory.set(cat)">{{ translateCategory(cat) }}</button>
          }
        </div>

        <div class="facts-grid">
          @for (fact of filteredFacts(); track fact.id) {
            <article class="fact-card card">
              <span class="fact-category">{{ translateCategory(fact.category) }}</span>
              <p class="fact-text">{{ getFactText(fact) }}</p>
              <div class="fact-source">{{ fact.source }}</div>
            </article>
          } @empty {
            <div class="empty-state">
              <p>{{ langService.t('facts.noResults') }}</p>
            </div>
          }
        </div>
      </div>
    </div>
  `,
  styles: `
    .filter-bar {
      display: flex;
      gap: 0.5rem;
      flex-wrap: wrap;
      margin-bottom: 2rem;
    }
    .filter-btn {
      padding: 0.5rem 1.25rem;
      border: 1px solid var(--color-border-light);
      border-radius: var(--radius-full);
      background: var(--color-surface);
      color: var(--color-text-light);
      cursor: pointer;
      font-size: 0.85rem;
      transition: all var(--transition-fast);
    }
    .filter-btn:hover, .filter-btn.active {
      background: var(--color-primary);
      color: var(--color-text-on-primary);
      border-color: var(--color-primary);
    }

    .facts-grid {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(320px, 1fr));
      gap: 1.25rem;
    }

    .fact-card {
      padding: 1.5rem;
    }
    .fact-category {
      display: inline-block;
      padding: 0.2rem 0.6rem;
      background: rgba(44, 55, 92, 0.06);
      color: var(--color-text-light);
      border-radius: 2rem;
      font-size: 0.7rem;
      font-weight: 600;
      text-transform: uppercase;
      letter-spacing: 0.05em;
      margin-bottom: 0.75rem;
    }
    .fact-text {
      color: var(--color-text);
      font-size: 0.92rem;
      line-height: 1.65;
      margin-bottom: 1rem;
    }
    .fact-source {
      font-size: 0.78rem;
      color: var(--color-text-muted);
      padding-top: 0.75rem;
      border-top: 1px solid var(--color-border-light);
    }

    @media (max-width: 640px) {
      .facts-grid { grid-template-columns: 1fr; }
    }

    .empty-state {
      grid-column: 1 / -1;
      text-align: center;
      padding: 3rem;
      color: var(--color-text-muted);
    }
    .empty-state p { margin-top: 0.75rem; }
  `
})
export class FactsPage {
  protected readonly langService = inject(LanguageService);
  protected readonly activeCategory = signal('all');

  protected readonly categories = [...new Set(FACTS.map(f => f.category))];

  protected readonly filteredFacts = computed(() => {
    const cat = this.activeCategory();
    return cat === 'all' ? FACTS : FACTS.filter(f => f.category === cat);
  });

  protected translateCategory(cat: string): string {
    const lang = this.langService.lang();
    return CATEGORY_TRANSLATIONS[cat]?.[lang] ?? cat;
  }

  protected getFactText(fact: Fact): string {
    const lang = this.langService.lang();
    switch (lang) {
      case 'ka': return fact.textKa || fact.text;
      case 'ru': return fact.textRu || fact.text;
      case 'hy': return fact.textHy || fact.text;
      case 'az': return fact.textAz || fact.text;
      default: return fact.text;
    }
  }
}
