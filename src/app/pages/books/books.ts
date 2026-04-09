import { Component, ChangeDetectionStrategy, inject, signal, computed, CUSTOM_ELEMENTS_SCHEMA } from '@angular/core';
import { RouterLink } from '@angular/router';
import { LanguageService } from '../../services/language.service';
import { NT_BOOKS, getBooksByGroup, NT_GROUP_LABELS } from '../../data/nt-books';
import { NTBook, NTBookGroup } from '../../data/types';

type GroupKey = 'all' | 'gospels' | 'acts' | 'pauline' | 'general' | 'revelation';

@Component({
  selector: 'app-books',
  imports: [RouterLink],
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

    .books-content {
      padding: 3rem 0 5rem;
    }

    .group-section { margin-bottom: 3rem; }
    .group-title {
      font-family: var(--font-heading);
      font-size: 1.1rem;
      font-weight: 700;
      color: var(--color-primary);
      margin-bottom: 1.2rem;
      padding-bottom: 0.6rem;
      border-bottom: 2px solid var(--color-gold);
      display: flex;
      align-items: center;
      gap: 0.5rem;
    }
    .group-count {
      font-size: 0.72rem;
      background: rgba(201,168,76,0.15);
      color: var(--color-gold-dark);
      padding: 0.15rem 0.5rem;
      border-radius: 2rem;
      font-weight: 700;
    }

    .books-grid {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(220px, 1fr));
      gap: 1.2rem;
    }
    .book-card {
      background: var(--color-surface);
      border: 1px solid var(--color-border);
      border-radius: var(--radius-lg);
      padding: 1.5rem;
      display: block;
      text-decoration: none;
      transition: all var(--transition-fast);
      position: relative;
    }
    .book-card::after {
      content: '';
      position: absolute;
      bottom: 0;
      left: 1.5rem;
      right: 1.5rem;
      height: 2px;
      background: var(--color-gold);
      opacity: 0;
      transition: opacity var(--transition-fast);
    }
    .book-card:hover {
      border-color: var(--color-gold);
      transform: translateY(-3px);
      box-shadow: var(--shadow-md);
    }
    .book-card:hover::after { opacity: 1; }
    .book-icon { font-size: 2rem; display: block; margin-bottom: 0.75rem; }
    .book-abbr {
      font-family: var(--font-heading);
      font-size: 0.65rem;
      font-weight: 700;
      letter-spacing: 0.1em;
      text-transform: uppercase;
      color: var(--color-gold-dark);
      margin-bottom: 0.2rem;
    }
    .book-title-en {
      font-family: var(--font-heading);
      font-size: 1rem;
      font-weight: 700;
      color: var(--color-primary);
      margin-bottom: 0.2rem;
    }
    .book-greek {
      font-family: var(--font-scripture);
      font-size: 0.85rem;
      font-style: italic;
      color: var(--color-text-muted);
      margin-bottom: 0.6rem;
    }
    .book-author {
      font-size: 0.75rem;
      color: var(--color-text-muted);
      display: flex;
      align-items: center;
      gap: 0.3rem;
    }
    .book-chapters-badge {
      position: absolute;
      top: 1rem;
      right: 1rem;
      background: rgba(201,168,76,0.1);
      color: var(--color-gold-dark);
      border: 1px solid rgba(201,168,76,0.25);
      border-radius: var(--radius-sm);
      font-size: 0.65rem;
      font-weight: 700;
      padding: 0.15rem 0.4rem;
    }
  `],
  template: `
    <div class="page-header">
      <div class="container">
        <span class="section-badge" style="margin-bottom:1rem; display:inline-block">27 Books</span>
        <h1>New Testament Books</h1>
        <p>Explore the complete New Testament — Gospels, Letters, and Revelation</p>
      </div>
    </div>

    <div class="filter-bar">
      <div class="container filter-inner">
        <button
          class="filter-btn"
          [class.active]="activeGroup() === 'all'"
          (click)="activeGroup.set('all')"
          type="button">
          All Books (27)
        </button>
        @for (g of groups; track g.key) {
          <button
            class="filter-btn"
            [class.active]="activeGroup() === g.key"
            (click)="activeGroup.set(g.key)"
            type="button">
            {{ g.label }} ({{ g.count }})
          </button>
        }
      </div>
    </div>

    <div class="books-content">
      <div class="container">
        @if (activeGroup() === 'all') {
          @for (g of groups; track g.key) {
            <div class="group-section">
              <div class="group-title">
                {{ g.label }}
                <span class="group-count">{{ g.count }} books</span>
              </div>
              <div class="books-grid">
                @for (book of getGroupBooks(g.key); track book.id) {
                  <a [routerLink]="['/books', book.slug]" class="book-card">
                    <span class="book-icon" aria-hidden="true">{{ book.icon }}</span>
                    <div class="book-abbr">{{ book.abbreviation }}</div>
                    <div class="book-title-en">{{ book.title }}</div>
                    <div class="book-greek">{{ book.greekTitle }}</div>
                    <div class="book-author">
                      <iconify-icon icon="mdi:account-outline" width="12" height="12" aria-hidden="true"></iconify-icon>
                      {{ book.author }}
                    </div>
                    <span class="book-chapters-badge">{{ book.chapterCount }} ch.</span>
                  </a>
                }
              </div>
            </div>
          }
        } @else {
          <div class="books-grid">
            @for (book of filteredBooks(); track book.id) {
              <a [routerLink]="['/books', book.slug]" class="book-card">
                <span class="book-icon" aria-hidden="true">{{ book.icon }}</span>
                <div class="book-abbr">{{ book.abbreviation }}</div>
                <div class="book-title-en">{{ book.title }}</div>
                <div class="book-greek">{{ book.greekTitle }}</div>
                <div class="book-author">
                  <iconify-icon icon="mdi:account-outline" width="12" height="12" aria-hidden="true"></iconify-icon>
                  {{ book.author }}
                </div>
                <span class="book-chapters-badge">{{ book.chapterCount }} ch.</span>
              </a>
            }
          </div>
        }
      </div>
    </div>
  `
})
export class BooksPage {
  protected readonly t = inject(LanguageService);
  protected readonly activeGroup = signal<GroupKey>('all');

  protected readonly groups: Array<{ key: NTBookGroup; label: string; count: number }> = [
    { key: 'gospels', label: NT_GROUP_LABELS['gospels'], count: getBooksByGroup('gospels').length },
    { key: 'acts', label: NT_GROUP_LABELS['acts'], count: getBooksByGroup('acts').length },
    { key: 'pauline', label: NT_GROUP_LABELS['pauline'], count: getBooksByGroup('pauline').length },
    { key: 'general', label: NT_GROUP_LABELS['general'], count: getBooksByGroup('general').length },
    { key: 'revelation', label: NT_GROUP_LABELS['revelation'], count: getBooksByGroup('revelation').length },
  ];

  protected readonly filteredBooks = computed<NTBook[]>(() => {
    const g = this.activeGroup();
    return g === 'all' ? NT_BOOKS : getBooksByGroup(g);
  });

  protected getGroupBooks(group: NTBookGroup): NTBook[] {
    return getBooksByGroup(group);
  }
}
