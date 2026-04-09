import { Component, ChangeDetectionStrategy, signal, inject, CUSTOM_ELEMENTS_SCHEMA } from '@angular/core';
import { LanguageService } from '../../services/language.service';
import { NT_PARABLES } from '../../data/parables';
import { Parable } from '../../data/types';

@Component({
  selector: 'app-parables',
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

    .parables-content { padding: 3rem 0 5rem; }

    .parables-list {
      display: flex;
      flex-direction: column;
      gap: 1rem;
      max-width: 820px;
      margin: 0 auto;
    }

    .parable-card {
      background: var(--color-surface);
      border: 1px solid var(--color-border);
      border-radius: var(--radius-lg);
      overflow: hidden;
      transition: border-color var(--transition-fast);
    }
    .parable-card.expanded {
      border-color: var(--color-gold);
    }

    .parable-header {
      display: flex;
      align-items: center;
      gap: 1rem;
      padding: 1.25rem 1.5rem;
      cursor: pointer;
      user-select: none;
    }
    .parable-header:hover { background: rgba(0,0,0,0.02); }

    .parable-icon {
      width: 44px;
      height: 44px;
      border-radius: 50%;
      background: rgba(201,168,76,0.1);
      border: 2px solid rgba(201,168,76,0.25);
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: 1.3rem;
      flex-shrink: 0;
    }

    .parable-heading { flex: 1; }
    .parable-title {
      font-family: var(--font-heading);
      font-size: 1.05rem;
      font-weight: 700;
      color: var(--color-primary);
      margin-bottom: 0.2rem;
    }
    .parable-ref {
      font-size: 0.75rem;
      color: var(--color-gold-dark);
      font-weight: 600;
    }

    .expand-icon {
      width: 32px;
      height: 32px;
      border-radius: 50%;
      background: var(--color-bg);
      display: flex;
      align-items: center;
      justify-content: center;
      color: var(--color-primary);
      flex-shrink: 0;
      transition: background var(--transition-fast);
    }
    .parable-card.expanded .expand-icon {
      background: rgba(201,168,76,0.15);
      color: var(--color-gold-dark);
    }

    .parable-body {
      padding: 0 1.5rem 1.75rem 4.5rem;
      border-top: 1px solid var(--color-border);
    }

    .parable-text {
      font-family: var(--font-scripture);
      font-size: 1.05rem;
      font-style: italic;
      color: var(--color-text-light);
      line-height: 1.85;
      margin: 1.25rem 0;
    }

    .moral-box {
      background: linear-gradient(90deg, rgba(201,168,76,0.08), rgba(201,168,76,0.02));
      border-left: 4px solid var(--color-gold);
      border-radius: 0 var(--radius-md) var(--radius-md) 0;
      padding: 1rem 1.25rem;
      margin-bottom: 1rem;
    }
    .moral-label {
      font-size: 0.68rem;
      font-weight: 700;
      text-transform: uppercase;
      letter-spacing: 0.1em;
      color: var(--color-gold-dark);
      margin-bottom: 0.4rem;
      display: flex;
      align-items: center;
      gap: 0.3rem;
    }
    .moral-text {
      font-size: 0.88rem;
      color: var(--color-text-light);
      line-height: 1.7;
    }

    .children-box {
      background: rgba(74,144,196,0.06);
      border: 1px solid rgba(74,144,196,0.2);
      border-radius: var(--radius-md);
      padding: 0.9rem 1.1rem;
    }
    .children-label {
      font-size: 0.68rem;
      font-weight: 700;
      text-transform: uppercase;
      letter-spacing: 0.08em;
      color: #4A90C4;
      margin-bottom: 0.35rem;
      display: flex;
      align-items: center;
      gap: 0.3rem;
    }
    .children-text {
      font-size: 0.85rem;
      color: var(--color-text-light);
      line-height: 1.65;
    }

    .liturgy-ref {
      margin-top: 0.75rem;
      font-size: 0.75rem;
      color: var(--color-text-muted);
      display: flex;
      align-items: center;
      gap: 0.3rem;
    }
  `],
  template: `
    <div class="page-header">
      <div class="container">
        <span class="section-badge" style="margin-bottom:1rem; display:inline-block">Holy Scripture</span>
        <h1>Parables of Christ</h1>
        <p>The Kingdom of Heaven speaks in stories — each parable a door into the mystery of God's love</p>
      </div>
    </div>

    <div class="parables-content">
      <div class="container">
        <div class="parables-list">
          @for (parable of parables; track parable.id) {
            <article class="parable-card" [class.expanded]="expandedId() === parable.id">
              <div
                class="parable-header"
                (click)="toggle(parable.id)"
                (keydown.enter)="toggle(parable.id)"
                (keydown.space)="toggle(parable.id); $event.preventDefault()"
                role="button"
                tabindex="0"
                [attr.aria-expanded]="expandedId() === parable.id"
                [attr.aria-controls]="'parable-body-' + parable.id">
                <div class="parable-icon" aria-hidden="true">{{ parable.icon }}</div>
                <div class="parable-heading">
                  <div class="parable-title">{{ getTitle(parable) }}</div>
                  <div class="parable-ref">
                    {{ bookAbbr(parable.bookSlug) }} {{ parable.chapter }}:{{ parable.verseStart }}–{{ parable.verseEnd }}
                  </div>
                </div>
                <div class="expand-icon" aria-hidden="true">
                  <iconify-icon
                    [attr.icon]="expandedId() === parable.id ? 'mdi:chevron-up' : 'mdi:chevron-down'"
                    width="18" height="18">
                  </iconify-icon>
                </div>
              </div>

              @if (expandedId() === parable.id) {
                <div class="parable-body" [id]="'parable-body-' + parable.id" role="region">
                  <p class="parable-text">{{ getContent(parable) }}</p>

                  <div class="moral-box">
                    <div class="moral-label">
                      <iconify-icon icon="mdi:cross" width="10" height="10" aria-hidden="true"></iconify-icon>
                      Orthodox Interpretation
                    </div>
                    <p class="moral-text">{{ getMoral(parable) }}</p>
                  </div>

                  @if (parable.childrenVersion) {
                    <div class="children-box">
                      <div class="children-label">
                        <iconify-icon icon="mdi:sheep" width="11" height="11" aria-hidden="true"></iconify-icon>
                        For Children
                      </div>
                      <p class="children-text">{{ parable.childrenVersion }}</p>
                    </div>
                  }

                  @if (parable.liturgicalRelevance) {
                    <div class="liturgy-ref">
                      <iconify-icon icon="mdi:calendar-star" width="13" height="13" aria-hidden="true"></iconify-icon>
                      {{ parable.liturgicalRelevance }}
                    </div>
                  }
                </div>
              }
            </article>
          }
        </div>
      </div>
    </div>
  `
})
export class ParablesPage {
  protected readonly t = inject(LanguageService);
  protected readonly expandedId = signal<number | null>(null);
  protected readonly parables: Parable[] = NT_PARABLES;

  protected toggle(id: number): void {
    this.expandedId.update(curr => curr === id ? null : id);
  }

  protected getTitle(p: Parable): string {
    const lang = this.t.lang();
    if (lang === 'ka' && p.titleKa) return p.titleKa;
    if (lang === 'ru' && p.titleRu) return p.titleRu;
    if (lang === 'hy' && p.titleHy) return p.titleHy;
    return p.title;
  }

  protected getContent(p: Parable): string {
    const lang = this.t.lang();
    if (lang === 'ka' && p.contentKa) return p.contentKa;
    if (lang === 'ru' && p.contentRu) return p.contentRu;
    return p.content;
  }

  protected getMoral(p: Parable): string {
    const lang = this.t.lang();
    if (lang === 'ka' && p.moralKa) return p.moralKa;
    if (lang === 'ru' && p.moralRu) return p.moralRu;
    return p.moral;
  }

  protected bookAbbr(slug: string): string {
    const map: Record<string, string> = {
      matthew: 'Mt', mark: 'Mk', luke: 'Lk', john: 'Jn',
      romans: 'Rom', acts: 'Acts',
    };
    return map[slug] ?? slug;
  }
}
