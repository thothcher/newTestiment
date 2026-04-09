import { Component, ChangeDetectionStrategy, signal, computed, CUSTOM_ELEMENTS_SCHEMA } from '@angular/core';
import { CHURCH_FATHERS } from '../../data/church-fathers';
import { ChurchFather } from '../../data/types';

type FatherCategory = 'all' | 'apostle' | 'evangelist' | 'father' | 'confessor';

@Component({
  selector: 'app-fathers',
  imports: [],
  schemas: [CUSTOM_ELEMENTS_SCHEMA],
  changeDetection: ChangeDetectionStrategy.OnPush,
  styles: [`
    .page-header {
      background: linear-gradient(135deg, var(--color-primary) 0%, #1a2244 100%);
      padding: 4rem 0 3rem;
    }
    .page-header h1 {
      font-family: var(--font-heading);
      font-size: 2.4rem;
      font-weight: 700;
      color: #fff;
      margin-bottom: 0.5rem;
    }
    .page-header p { color: rgba(255,255,255,0.65); font-size: 1rem; }

    .filter-bar {
      background: var(--color-surface);
      border-bottom: 1px solid var(--color-border);
      padding: 1rem 0;
      position: sticky;
      top: 68px;
      z-index: 50;
    }
    .filter-inner {
      display: flex;
      gap: 0.5rem;
      flex-wrap: wrap;
    }
    .filter-btn {
      padding: 0.4rem 1rem;
      border-radius: 2rem;
      border: 1px solid var(--color-border);
      background: var(--color-bg);
      color: var(--color-text-light);
      font-size: 0.8rem;
      font-weight: 600;
      cursor: pointer;
      transition: all var(--transition-fast);
      font-family: inherit;
    }
    .filter-btn:hover {
      border-color: var(--color-gold);
      color: var(--color-gold-dark);
    }
    .filter-btn.active {
      background: var(--color-primary);
      border-color: var(--color-primary);
      color: #fff;
    }

    .fathers-content { padding: 3rem 0 5rem; }

    .fathers-grid {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
      gap: 1.4rem;
    }

    .father-card {
      background: var(--color-surface);
      border: 1px solid var(--color-border);
      border-radius: var(--radius-lg);
      padding: 1.6rem;
      transition: border-color var(--transition-fast), box-shadow var(--transition-fast);
      display: flex;
      flex-direction: column;
    }
    .father-card:hover {
      border-color: var(--color-gold);
      box-shadow: var(--shadow-md);
    }

    .father-top {
      display: flex;
      align-items: flex-start;
      gap: 1rem;
      margin-bottom: 1rem;
    }
    .father-icon {
      font-size: 2.5rem;
      flex-shrink: 0;
      width: 52px;
      height: 52px;
      display: flex;
      align-items: center;
      justify-content: center;
      background: rgba(201,168,76,0.1);
      border-radius: 50%;
      border: 2px solid rgba(201,168,76,0.25);
    }
    .father-name {
      font-family: var(--font-heading);
      font-size: 1.05rem;
      font-weight: 700;
      color: var(--color-primary);
    }
    .father-dates {
      font-size: 0.72rem;
      color: var(--color-text-muted);
      margin-top: 0.2rem;
    }

    .father-category-badge {
      display: inline-block;
      font-size: 0.65rem;
      font-weight: 700;
      text-transform: uppercase;
      letter-spacing: 0.05em;
      padding: 0.15rem 0.5rem;
      border-radius: 2rem;
      margin-top: 0.3rem;
    }
    .badge-apostle    { background: rgba(44,55,92,0.12); color: #2C375C; }
    .badge-evangelist { background: rgba(201,168,76,0.15); color: var(--color-gold-dark); }
    .badge-father     { background: rgba(139,38,53,0.1); color: #8B2635; }
    .badge-confessor  { background: rgba(55,110,66,0.1); color: #376E42; }

    .father-bio {
      font-size: 0.82rem;
      color: var(--color-text-muted);
      line-height: 1.6;
      margin-bottom: 1rem;
      flex: 1;
    }

    .father-quote {
      background: linear-gradient(90deg, rgba(201,168,76,0.08), rgba(201,168,76,0.02));
      border-left: 3px solid var(--color-gold);
      padding: 0.75rem 1rem;
      border-radius: 0 var(--radius-sm) var(--radius-sm) 0;
      font-family: var(--font-scripture);
      font-size: 0.88rem;
      font-style: italic;
      color: var(--color-text-light);
      line-height: 1.55;
    }

    .no-results {
      text-align: center;
      padding: 4rem;
      color: var(--color-text-muted);
    }
    .no-results iconify-icon { font-size: 3rem; margin-bottom: 1rem; display: block; }
  `],
  template: `
    <div class="page-header">
      <div class="container">
        <span class="section-badge" style="margin-bottom:1rem; display:inline-block">Holy Tradition</span>
        <h1>Church Fathers</h1>
        <p>Apostles, Evangelists, and the great teachers of the Orthodox Church</p>
      </div>
    </div>

    <div class="filter-bar">
      <div class="container filter-inner">
        <button
          class="filter-btn"
          [class.active]="activeCategory() === 'all'"
          (click)="activeCategory.set('all')"
          type="button">
          All ({{ fathers.length }})
        </button>
        @for (cat of categories; track cat.key) {
          <button
            class="filter-btn"
            [class.active]="activeCategory() === cat.key"
            (click)="activeCategory.set(cat.key)"
            type="button">
            {{ cat.label }} ({{ cat.count }})
          </button>
        }
      </div>
    </div>

    <div class="fathers-content">
      <div class="container">
        @if (filteredFathers().length === 0) {
          <div class="no-results" role="status" aria-live="polite">
            <iconify-icon icon="mdi:magnify-close" width="48" height="48" aria-hidden="true"></iconify-icon>
            <p>No figures found in this category.</p>
          </div>
        } @else {
          <div class="fathers-grid">
            @for (father of filteredFathers(); track father.id) {
              <article class="father-card">
                <div class="father-top">
                  <div class="father-icon" aria-hidden="true">
                    <iconify-icon icon="mdi:cross" width="26" height="26" aria-hidden="true"></iconify-icon>
                  </div>
                  <div>
                    <div class="father-name">{{ father.name }}</div>
                    @if (father.years) {
                      <div class="father-dates">{{ father.years }}</div>
                    }
                    <span class="father-category-badge" [class]="'badge-' + father.category">
                      {{ father.category }}
                    </span>
                  </div>
                </div>
                <p class="father-bio">{{ father.contribution }}</p>
                @if (father.prayerQuote) {
                  <blockquote class="father-quote">
                    "{{ father.prayerQuote }}"
                  </blockquote>
                }
              </article>
            }
          </div>
        }
      </div>
    </div>
  `
})
export class FathersPage {
  protected readonly fathers: ChurchFather[] = CHURCH_FATHERS;
  protected readonly activeCategory = signal<FatherCategory>('all');

  protected readonly categories = (['apostle', 'evangelist', 'father', 'confessor'] as FatherCategory[])
    .map(key => ({
      key,
      label: key.charAt(0).toUpperCase() + key.slice(1) + 's',
      count: CHURCH_FATHERS.filter(f => f.category === key).length,
    }))
    .filter(c => c.count > 0);

  protected readonly filteredFathers = computed<ChurchFather[]>(() => {
    const cat = this.activeCategory();
    return cat === 'all' ? this.fathers : this.fathers.filter(f => f.category === cat);
  });
}
