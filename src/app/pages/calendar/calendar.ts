import { Component, ChangeDetectionStrategy, CUSTOM_ELEMENTS_SCHEMA } from '@angular/core';
import { GREAT_FEASTS, LITURGICAL_COLORS } from '../../data/liturgical-calendar';

@Component({
  selector: 'app-calendar',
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

    .calendar-content { padding: 3rem 0 5rem; }

    .calendar-intro {
      background: linear-gradient(90deg, rgba(201,168,76,0.1), rgba(201,168,76,0.02));
      border-left: 4px solid var(--color-gold);
      border-radius: 0 var(--radius-md) var(--radius-md) 0;
      padding: 1.2rem 1.5rem;
      margin-bottom: 3rem;
      font-family: var(--font-scripture);
      font-size: 1.05rem;
      color: var(--color-text-light);
    }

    .section-heading {
      font-family: var(--font-heading);
      font-size: 1.4rem;
      font-weight: 700;
      color: var(--color-primary);
      margin-bottom: 1.5rem;
      padding-bottom: 0.6rem;
      border-bottom: 2px solid var(--color-gold);
    }

    .feasts-grid {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
      gap: 1.2rem;
      margin-bottom: 4rem;
    }

    .feast-card {
      background: var(--color-surface);
      border: 1px solid var(--color-border);
      border-radius: var(--radius-lg);
      padding: 1.4rem;
      transition: border-color var(--transition-fast), box-shadow var(--transition-fast);
    }
    .feast-card:hover {
      border-color: var(--color-gold);
      box-shadow: var(--shadow-md);
    }
    .feast-card.pascha {
      border-color: var(--color-gold);
      background: linear-gradient(135deg, var(--color-surface), rgba(201,168,76,0.05));
    }

    .feast-top {
      display: flex;
      align-items: flex-start;
      gap: 1rem;
      margin-bottom: 0.75rem;
    }
    .feast-icon { font-size: 2rem; flex-shrink: 0; }
    .feast-title {
      font-family: var(--font-heading);
      font-size: 0.95rem;
      font-weight: 700;
      color: var(--color-primary);
    }
    .feast-date {
      font-size: 0.78rem;
      color: var(--color-gold-dark);
      font-weight: 600;
      margin-top: 0.2rem;
    }
    .feast-moveable {
      font-size: 0.68rem;
      background: rgba(201,168,76,0.12);
      color: var(--color-gold-dark);
      border: 1px solid rgba(201,168,76,0.25);
      border-radius: 2rem;
      padding: 0.1rem 0.4rem;
      display: inline-block;
      margin-top: 0.3rem;
    }
    .feast-desc {
      font-size: 0.82rem;
      color: var(--color-text-muted);
      margin-bottom: 0.6rem;
      line-height: 1.5;
    }
    .feast-verse {
      font-family: var(--font-scripture);
      font-size: 0.85rem;
      font-style: italic;
      color: var(--color-text-light);
    }
    .feast-fasting {
      display: inline-flex;
      align-items: center;
      gap: 0.25rem;
      font-size: 0.68rem;
      color: var(--color-crimson, #8B2635);
      background: rgba(139,38,53,0.08);
      border-radius: 2rem;
      padding: 0.15rem 0.5rem;
      margin-top: 0.5rem;
      font-weight: 600;
    }

    .colors-section { margin-bottom: 4rem; }
    .colors-grid {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(220px, 1fr));
      gap: 1rem;
    }
    .color-card {
      background: var(--color-surface);
      border: 1px solid var(--color-border);
      border-radius: var(--radius-lg);
      padding: 1.2rem;
      display: flex;
      align-items: center;
      gap: 1rem;
    }
    .color-swatch {
      width: 40px;
      height: 40px;
      border-radius: 50%;
      flex-shrink: 0;
      border: 2px solid rgba(0,0,0,0.06);
    }
    .color-name {
      font-family: var(--font-heading);
      font-size: 0.85rem;
      font-weight: 700;
      color: var(--color-primary);
    }
    .color-meaning {
      font-size: 0.75rem;
      color: var(--color-text-muted);
      margin-top: 0.15rem;
    }
  `],
  template: `
    <div class="page-header">
      <div class="container">
        <span class="section-badge" style="margin-bottom:1rem; display:inline-block">Liturgical Year</span>
        <h1>Liturgical Calendar</h1>
        <p>The Eastern Orthodox cycle of Great Feasts and sacred commemorations</p>
      </div>
    </div>

    <div class="calendar-content">
      <div class="container">
        <p class="calendar-intro">
          The Orthodox Church sanctifies time itself through the Liturgical Year — a yearly cycle of fasts,
          feasts, and commemorations that draws the faithful into the mystery of salvation through Christ.
        </p>

        <h2 class="section-heading">The Twelve Great Feasts &amp; Pascha</h2>
        <div class="feasts-grid">
          @for (feast of greatFeasts; track feast.id) {
            <div class="feast-card" [class.pascha]="feast.paschalionOffset === 0">
              <div class="feast-top">
                <span class="feast-icon" aria-hidden="true">{{ feast.icon }}</span>
                <div>
                  <div class="feast-title">{{ feast.name }}</div>
                  @if (feast.date) {
                    <div class="feast-date">{{ feast.date }}</div>
                  }
                  @if (feast.paschalionOffset !== undefined) {
                    <span class="feast-moveable">Moveable feast</span>
                  }
                </div>
              </div>
              <p class="feast-desc">{{ feast.description }}</p>
              @if (feast.verseRef) {
                <div class="feast-verse">{{ feast.verseRef }}</div>
              }
              @if (feast.isFasting) {
                <div class="feast-fasting">
                  <iconify-icon icon="mdi:leaf" width="11" height="11" aria-hidden="true"></iconify-icon>
                  Fasting day
                </div>
              }
            </div>
          }
        </div>

        <div class="colors-section">
          <h2 class="section-heading">Liturgical Colors</h2>
          <div class="colors-grid">
            @for (color of liturgicalColors; track color.color) {
              <div class="color-card">
                <div class="color-swatch" [style.background]="color.color" aria-hidden="true"></div>
                <div>
                  <div class="color-name">{{ color.name }}</div>
                  <div class="color-meaning">{{ color.usage }}</div>
                </div>
              </div>
            }
          </div>
        </div>
      </div>
    </div>
  `
})
export class CalendarPage {
  protected readonly greatFeasts = GREAT_FEASTS;
  protected readonly liturgicalColors = LITURGICAL_COLORS;
}
