import { Component, ChangeDetectionStrategy, inject, signal, computed, OnInit, CUSTOM_ELEMENTS_SCHEMA } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { LanguageService } from '../../services/language.service';
import { getBookBySlug, NT_BOOKS, NT_GROUP_LABELS } from '../../data/nt-books';
import { NTBook } from '../../data/types';
import { BOOK_EXTRA, BookExtra } from '../../data/book-extra';

@Component({
  selector: 'app-book-detail',
  imports: [RouterLink],
  schemas: [CUSTOM_ELEMENTS_SCHEMA],
  changeDetection: ChangeDetectionStrategy.OnPush,
  styles: [`
    /* ── Page Header ────────────────────────────────────── */
    .page-header {
      background: linear-gradient(150deg, #1a2244 0%, var(--color-primary) 55%, #2d1a44 100%);
      padding: 3.5rem 0 3rem;
    }
    .back-link {
      display: inline-flex;
      align-items: center;
      gap: 0.4rem;
      color: rgba(255,255,255,0.55);
      font-size: 0.82rem;
      font-weight: 600;
      letter-spacing: 0.04em;
      margin-bottom: 1.75rem;
      text-decoration: none;
      transition: color var(--transition-fast);
    }
    .back-link:hover { color: var(--color-gold-light); }
    .book-header { display: flex; align-items: flex-start; gap: 1.5rem; }
    .book-header-icon {
      flex-shrink: 0;
      background: rgba(201,168,76,0.12);
      border: 2px solid rgba(201,168,76,0.3);
      border-radius: var(--radius-md);
      width: 68px; height: 68px;
      display: flex; align-items: center; justify-content: center;
    }
    .book-group-badge {
      display: inline-block;
      font-size: 0.65rem;
      font-weight: 700;
      letter-spacing: 0.12em;
      text-transform: uppercase;
      padding: 0.2rem 0.7rem;
      border-radius: 2rem;
      background: rgba(201,168,76,0.18);
      color: var(--color-gold-light);
      border: 1px solid rgba(201,168,76,0.3);
      margin-bottom: 0.55rem;
    }
    .book-title {
      font-family: var(--font-heading);
      font-size: clamp(1.5rem, 3.5vw, 2.3rem);
      font-weight: 700;
      color: #fff;
      margin-bottom: 0.25rem;
      line-height: 1.2;
    }
    .book-greek {
      font-family: var(--font-scripture);
      font-size: 1.1rem;
      font-style: italic;
      color: var(--color-gold-light);
      margin-bottom: 0.35rem;
    }
    .book-meta-row {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      gap: 0.75rem;
      font-size: 0.78rem;
      color: rgba(255,255,255,0.5);
      margin-top: 0.4rem;
    }
    .book-meta-row span {
      display: inline-flex;
      align-items: center;
      gap: 0.3rem;
    }
    .book-meta-separator { opacity: 0.3; }

    /* ── Layout ─────────────────────────────────────────── */
    .book-content { padding: 3rem 0 6rem; }
    .detail-grid {
      display: grid;
      grid-template-columns: minmax(0, 2.2fr) minmax(0, 1fr);
      gap: 2rem;
      align-items: start;
    }
    @media (max-width: 860px) { .detail-grid { grid-template-columns: 1fr; } }

    /* ── Sections (left column) ─────────────────────────── */
    .section-card {
      background: var(--color-surface);
      border: 1px solid var(--color-border);
      border-top: 3px solid var(--color-gold);
      border-radius: var(--radius-lg);
      padding: 1.8rem 2rem;
      margin-bottom: 1.5rem;
    }
    .section-card:last-child { margin-bottom: 0; }

    .section-heading {
      font-family: var(--font-heading);
      font-size: 1rem;
      font-weight: 700;
      color: var(--color-primary);
      margin-bottom: 1.1rem;
      display: flex;
      align-items: center;
      gap: 0.5rem;
    }
    .section-heading iconify-icon {
      color: var(--color-gold);
      flex-shrink: 0;
    }

    /* ── Historical Context ──────────────────────────────── */
    .context-box {
      background: linear-gradient(135deg, rgba(44,55,92,0.05), rgba(44,55,92,0.02));
      border-left: 3px solid var(--color-gold);
      border-radius: var(--radius-sm);
      padding: 1rem 1.25rem;
      margin-bottom: 1.1rem;
      font-size: 0.9rem;
      color: var(--color-text-light);
      line-height: 1.75;
      font-style: italic;
    }
    .summary-text {
      color: var(--color-text-light);
      line-height: 1.88;
      font-size: 1rem;
    }

    /* ── Key Verses ─────────────────────────────────────── */
    .verse-list { display: flex; flex-direction: column; gap: 1.1rem; }
    .verse-block {
      border-left: 3px solid var(--color-gold);
      padding: 0.9rem 1.2rem;
      border-radius: 0 var(--radius-sm) var(--radius-sm) 0;
      background: rgba(201,168,76,0.04);
    }
    .verse-ref {
      display: inline-block;
      font-family: var(--font-heading);
      font-size: 0.7rem;
      font-weight: 700;
      letter-spacing: 0.08em;
      text-transform: uppercase;
      color: var(--color-gold);
      background: rgba(201,168,76,0.12);
      border: 1px solid rgba(201,168,76,0.25);
      border-radius: 2rem;
      padding: 0.15rem 0.6rem;
      margin-bottom: 0.5rem;
    }
    .verse-text {
      font-family: var(--font-scripture);
      font-size: 1.1rem;
      font-style: italic;
      color: var(--color-text);
      line-height: 1.7;
      margin: 0 0 0.4rem;
    }
    .verse-note {
      font-size: 0.8rem;
      color: var(--color-text-muted);
      line-height: 1.55;
    }

    /* ── Outline ────────────────────────────────────────── */
    .outline-list { display: flex; flex-direction: column; gap: 0; }
    .outline-item {
      display: flex;
      align-items: flex-start;
      gap: 1rem;
      padding: 0.85rem 0;
      border-bottom: 1px solid var(--color-border);
    }
    .outline-item:last-child { border-bottom: none; padding-bottom: 0; }
    .outline-num {
      flex-shrink: 0;
      width: 28px; height: 28px;
      border-radius: 50%;
      background: var(--color-primary);
      color: var(--color-gold-light);
      font-family: var(--font-heading);
      font-size: 0.75rem;
      font-weight: 700;
      display: flex; align-items: center; justify-content: center;
    }
    .outline-body { flex: 1; min-width: 0; }
    .outline-section-name {
      font-family: var(--font-heading);
      font-size: 0.88rem;
      font-weight: 700;
      color: var(--color-primary);
      margin-bottom: 0.15rem;
    }
    .outline-chapters-badge {
      display: inline-block;
      font-size: 0.68rem;
      font-weight: 600;
      letter-spacing: 0.06em;
      text-transform: uppercase;
      color: var(--color-gold);
      background: rgba(201,168,76,0.1);
      border: 1px solid rgba(201,168,76,0.2);
      border-radius: 2rem;
      padding: 0.1rem 0.5rem;
      margin-bottom: 0.35rem;
    }
    .outline-brief {
      font-size: 0.83rem;
      color: var(--color-text-light);
      line-height: 1.55;
    }

    /* ── Patristic Quote ────────────────────────────────── */
    .patristic-card {
      background: linear-gradient(135deg, rgba(44,55,92,0.07) 0%, rgba(44,55,92,0.03) 100%);
      border: 1px solid rgba(44,55,92,0.12);
      border-radius: var(--radius-md);
      padding: 1.5rem 1.75rem;
      position: relative;
    }
    .patristic-card::before {
      content: '\u201C';
      position: absolute;
      top: -0.4rem;
      left: 1.2rem;
      font-family: var(--font-scripture);
      font-size: 5rem;
      color: var(--color-gold);
      opacity: 0.25;
      line-height: 1;
      pointer-events: none;
    }
    .patristic-quote {
      font-family: var(--font-scripture);
      font-size: 1.05rem;
      font-style: italic;
      color: var(--color-text);
      line-height: 1.8;
      margin-bottom: 0.9rem;
      position: relative;
      padding-top: 0.5rem;
    }
    .patristic-attribution {
      font-size: 0.8rem;
      font-weight: 600;
      color: var(--color-primary);
    }
    .patristic-work {
      font-size: 0.78rem;
      color: var(--color-text-muted);
      font-weight: 400;
      font-style: italic;
    }

    /* ── Liturgical Notes ────────────────────────────────── */
    .liturgy-text {
      color: var(--color-text-light);
      line-height: 1.85;
      font-size: 0.96rem;
      margin-bottom: 1rem;
    }
    .feast-badge {
      display: inline-flex;
      align-items: center;
      gap: 0.4rem;
      font-size: 0.75rem;
      font-weight: 600;
      color: var(--color-gold);
      background: rgba(201,168,76,0.08);
      border: 1px solid rgba(201,168,76,0.25);
      border-radius: 2rem;
      padding: 0.35rem 0.85rem;
    }

    /* ── Children's Corner ───────────────────────────────── */
    .children-box {
      background: linear-gradient(135deg, rgba(74,144,196,0.06), rgba(74,144,196,0.02));
      border: 1px solid rgba(74,144,196,0.2);
      border-left: 4px solid #4A90C4;
      border-radius: var(--radius-md);
      padding: 1.2rem 1.5rem;
    }
    .children-label {
      display: inline-flex;
      align-items: center;
      gap: 0.3rem;
      font-size: 0.65rem;
      font-weight: 700;
      text-transform: uppercase;
      letter-spacing: 0.09em;
      color: #4A90C4;
      margin-bottom: 0.6rem;
    }
    .children-text {
      font-size: 0.93rem;
      color: var(--color-text-light);
      line-height: 1.78;
    }

    /* ── Themes ─────────────────────────────────────────── */
    .themes-list {
      display: flex;
      flex-wrap: wrap;
      gap: 0.5rem;
    }
    .theme-tag {
      padding: 0.3rem 0.8rem;
      background: rgba(44,55,92,0.07);
      border: 1px solid rgba(44,55,92,0.15);
      border-radius: 2rem;
      font-size: 0.78rem;
      font-weight: 600;
      color: var(--color-primary);
    }

    /* ── Sidebar ─────────────────────────────────────────── */
    .sidebar { position: sticky; top: 5rem; display: flex; flex-direction: column; gap: 1.2rem; }
    .sidebar-card {
      background: var(--color-surface);
      border: 1px solid var(--color-border);
      border-radius: var(--radius-lg);
      padding: 1.4rem 1.5rem;
    }
    .sidebar-title {
      font-family: var(--font-heading);
      font-size: 0.82rem;
      font-weight: 700;
      letter-spacing: 0.06em;
      text-transform: uppercase;
      color: var(--color-text-muted);
      margin-bottom: 0.9rem;
    }

    /* Table of Contents */
    .toc-list { list-style: none; padding: 0; margin: 0; display: flex; flex-direction: column; gap: 0.1rem; }
    .toc-list a {
      display: block;
      padding: 0.35rem 0.5rem;
      font-size: 0.82rem;
      color: var(--color-text-light);
      text-decoration: none;
      border-radius: var(--radius-sm);
      transition: background var(--transition-fast), color var(--transition-fast);
    }
    .toc-list a:hover { background: rgba(44,55,92,0.06); color: var(--color-primary); }

    /* Book info */
    .meta-row {
      display: flex;
      align-items: flex-start;
      gap: 0.5rem;
      padding: 0.5rem 0;
      border-bottom: 1px solid var(--color-border);
      font-size: 0.82rem;
    }
    .meta-row:last-child { border-bottom: none; padding-bottom: 0; }
    .meta-label {
      color: var(--color-text-muted);
      font-weight: 600;
      flex-shrink: 0;
      min-width: 72px;
    }
    .meta-value { color: var(--color-text); }

    /* Liturgical colour swatch */
    .color-swatch {
      display: flex;
      align-items: center;
      gap: 0.7rem;
      margin-top: 0.75rem;
    }
    .swatch-dot {
      width: 22px; height: 22px;
      border-radius: 50%;
      border: 2px solid rgba(0,0,0,0.1);
      flex-shrink: 0;
    }
    .swatch-label { font-size: 0.78rem; color: var(--color-text-muted); }

    /* Prev / Next navigation */
    .nav-books { display: flex; flex-direction: column; gap: 0.55rem; }
    .nav-book-link {
      display: flex;
      align-items: center;
      gap: 0.5rem;
      padding: 0.6rem 0.75rem;
      border: 1px solid var(--color-border);
      border-radius: var(--radius-md);
      text-decoration: none;
      font-size: 0.82rem;
      color: var(--color-text-light);
      transition: border-color var(--transition-fast), color var(--transition-fast), background var(--transition-fast);
    }
    .nav-book-link:hover {
      border-color: var(--color-gold);
      color: var(--color-primary);
      background: rgba(201,168,76,0.05);
    }
    .nav-book-dir {
      font-size: 0.65rem;
      font-weight: 700;
      letter-spacing: 0.08em;
      text-transform: uppercase;
      color: var(--color-text-muted);
      display: block;
    }
    .nav-book-name {
      font-family: var(--font-heading);
      font-size: 0.82rem;
      font-weight: 700;
      color: var(--color-primary);
      display: block;
      margin-top: 0.05rem;
    }

    /* ── Not Found ───────────────────────────────────────── */
    .not-found {
      text-align: center;
      padding: 6rem 2rem;
      color: var(--color-text-muted);
    }
    .not-found h2 {
      font-family: var(--font-heading);
      font-size: 1.5rem;
      color: var(--color-primary);
      margin-bottom: 0.75rem;
    }
    @media (max-width: 860px) {
      .sidebar { position: static; }
    }
  `],
  template: `
    @if (book(); as b) {
      <!-- ── Hero Header ──────────────────────────────────────── -->
      <header class="page-header">
        <div class="container">
          <a routerLink="/books" class="back-link">
            <iconify-icon icon="mdi:arrow-left" width="15" height="15" aria-hidden="true"></iconify-icon>
            {{ t.t('bookDetail.allBooks') }}
          </a>
          <div class="book-header">
            <div class="book-header-icon" aria-hidden="true">
              <iconify-icon [attr.icon]="b.icon" width="34" height="34" style="color: var(--color-gold-light)"></iconify-icon>
            </div>
            <div>
              <span class="book-group-badge">{{ groupLabel(b.group) }}</span>
              <h1 class="book-title">{{ i18nTitle() }}</h1>
              @if (b.greekTitle) {
                <div class="book-greek">{{ b.greekTitle }}</div>
              }
              <div class="book-meta-row">
                <span>
                  <iconify-icon icon="mdi:account-outline" width="13" height="13" aria-hidden="true"></iconify-icon>
                  {{ b.author }}
                </span>
                @if (b.dateWritten) {
                  <span class="book-meta-separator">·</span>
                  <span>
                    <iconify-icon icon="mdi:calendar-outline" width="13" height="13" aria-hidden="true"></iconify-icon>
                    {{ b.dateWritten }}
                  </span>
                }
                <span class="book-meta-separator">·</span>
                <span>
                  <iconify-icon icon="mdi:book-open-outline" width="13" height="13" aria-hidden="true"></iconify-icon>
                  {{ b.chapterCount }} {{ t.t('bookDetail.chapters') }}
                </span>
              </div>
            </div>
          </div>
        </div>
      </header>

      <!-- ── Content Grid ────────────────────────────────────── -->
      <div class="book-content">
        <div class="container">
          <div class="detail-grid">

            <!-- ── Main Column ──────────────────────────────── -->
            <main>

              <!-- 1. Overview -->
              <section id="overview" class="section-card" aria-labelledby="sec-overview">
                <h2 id="sec-overview" class="section-heading">
                  <iconify-icon icon="mdi:text-box-outline" width="17" height="17" aria-hidden="true"></iconify-icon>
                  {{ t.t('bookDetail.overview') }}
                </h2>
                @if (extra()?.historicalContext) {
                  <div class="context-box" role="note">{{ extra()!.historicalContext }}</div>
                }
                <p class="summary-text">{{ i18nSummary() }}</p>
              </section>

              <!-- 2. Key Verses -->
              @if (extra()?.keyVerses?.length) {
                <section id="key-verses" class="section-card" aria-labelledby="sec-verses">
                  <h2 id="sec-verses" class="section-heading">
                    <iconify-icon icon="mdi:script-text-outline" width="17" height="17" aria-hidden="true"></iconify-icon>
                    {{ t.t('bookDetail.keyVerses') }}
                  </h2>
                  <div class="verse-list">
                    @for (verse of extra()!.keyVerses; track $index) {
                      <div class="verse-block">
                        <div class="verse-ref">{{ verse.ref }}</div>
                        <p class="verse-text">{{ verse.text }}</p>
                        @if (verse.note) {
                          <p class="verse-note">{{ verse.note }}</p>
                        }
                      </div>
                    }
                  </div>
                </section>
              }

              <!-- 3. Book Structure -->
              @if (extra()?.outline?.length) {
                <section id="outline" class="section-card" aria-labelledby="sec-outline">
                  <h2 id="sec-outline" class="section-heading">
                    <iconify-icon icon="mdi:format-list-numbered" width="17" height="17" aria-hidden="true"></iconify-icon>
                    {{ t.t('bookDetail.bookStructure') }}
                  </h2>
                  <div class="outline-list" role="list">
                    @for (sec of extra()!.outline; track $index) {
                      <div class="outline-item" role="listitem">
                        <div class="outline-num" aria-hidden="true">{{ $index + 1 }}</div>
                        <div class="outline-body">
                          <div class="outline-section-name">{{ sec.section }}</div>
                          <div class="outline-chapters-badge">{{ t.t('bookDetail.chaptersLabel') }} {{ sec.chapters }}</div>
                          <div class="outline-brief">{{ sec.brief }}</div>
                        </div>
                      </div>
                    }
                  </div>
                </section>
              }

              <!-- 4. Patristic Commentary -->
              @if (extra()?.patristicQuote) {
                <section id="patristic" class="section-card" aria-labelledby="sec-patristic">
                  <h2 id="sec-patristic" class="section-heading">
                    <iconify-icon icon="mdi:chat-processing-outline" width="17" height="17" aria-hidden="true"></iconify-icon>
                    {{ t.t('bookDetail.voiceOfFathers') }}
                  </h2>
                  <figure class="patristic-card" role="figure">
                    <blockquote class="patristic-quote">{{ extra()!.patristicQuote.quote }}</blockquote>
                    <figcaption>
                      <span class="patristic-attribution">— {{ extra()!.patristicQuote.father }}</span>
                      @if (extra()!.patristicQuote.work) {
                        <br><span class="patristic-work">{{ extra()!.patristicQuote.work }}</span>
                      }
                    </figcaption>
                  </figure>
                </section>
              }

              <!-- 5. In the Orthodox Liturgy -->
              @if (extra()?.liturgicalNotes) {
                <section id="liturgy" class="section-card" aria-labelledby="sec-liturgy">
                  <h2 id="sec-liturgy" class="section-heading">
                    <iconify-icon icon="mdi:church" width="17" height="17" aria-hidden="true"></iconify-icon>
                    {{ t.t('bookDetail.inLiturgy') }}
                  </h2>
                  <p class="liturgy-text">{{ extra()!.liturgicalNotes }}</p>
                  @if (extra()!.feastConnection) {
                    <div class="feast-badge">
                      <iconify-icon icon="mdi:star-four-points" width="12" height="12" aria-hidden="true"></iconify-icon>
                      {{ extra()!.feastConnection }}
                    </div>
                  }
                </section>
              }

              <!-- 6. For Children -->
              @if (i18nChildrenSummary()) {
                <section id="children" class="section-card" aria-labelledby="sec-children">
                  <h2 id="sec-children" class="section-heading">
                    <iconify-icon icon="mdi:sheep" width="17" height="17" aria-hidden="true"></iconify-icon>
                    {{ t.t('bookDetail.forChildren') }}
                  </h2>
                  <div class="children-box">
                    <div class="children-label">
                      <iconify-icon icon="mdi:star-four-points" width="10" height="10" aria-hidden="true"></iconify-icon>
                      {{ t.t('bookDetail.simpleVersion') }}
                    </div>
                    <p class="children-text">{{ i18nChildrenSummary() }}</p>
                  </div>
                </section>
              }

              <!-- 7. Key Themes -->
              @if (b.themes.length) {
                <section id="themes" class="section-card" aria-labelledby="sec-themes">
                  <h2 id="sec-themes" class="section-heading">
                    <iconify-icon icon="mdi:tag-multiple-outline" width="17" height="17" aria-hidden="true"></iconify-icon>
                    {{ t.t('bookDetail.keyThemes') }}
                  </h2>
                  <div class="themes-list" role="list">
                    @for (theme of b.themes; track $index) {
                      <span class="theme-tag" role="listitem">{{ theme }}</span>
                    }
                  </div>
                </section>
              }

            </main>

            <!-- ── Sidebar ───────────────────────────────────── -->
            <aside class="sidebar" aria-label="Book navigation and information">

              <!-- Table of Contents -->
              <div class="sidebar-card">
                <div class="sidebar-title">{{ t.t('bookDetail.inThisArticle') }}</div>
                <nav aria-label="Section links">
                  <ul class="toc-list">
                    <li><a href="#overview">{{ t.t('bookDetail.overview') }}</a></li>
                    @if (extra()?.keyVerses?.length) {
                      <li><a href="#key-verses">{{ t.t('bookDetail.keyVerses') }}</a></li>
                    }
                    @if (extra()?.outline?.length) {
                      <li><a href="#outline">{{ t.t('bookDetail.bookStructure') }}</a></li>
                    }
                    @if (extra()?.patristicQuote) {
                      <li><a href="#patristic">{{ t.t('bookDetail.voiceOfFathers') }}</a></li>
                    }
                    @if (extra()?.liturgicalNotes) {
                      <li><a href="#liturgy">{{ t.t('bookDetail.inLiturgy') }}</a></li>
                    }
                    @if (i18nChildrenSummary()) {
                      <li><a href="#children">{{ t.t('bookDetail.forChildren') }}</a></li>
                    }
                    @if (b.themes.length) {
                      <li><a href="#themes">{{ t.t('bookDetail.keyThemes') }}</a></li>
                    }
                  </ul>
                </nav>
              </div>

              <!-- Book Information -->
              <div class="sidebar-card">
                <div class="sidebar-title">{{ t.t('bookDetail.bookInfo') }}</div>
                <div class="meta-row">
                  <span class="meta-label">{{ t.t('bookDetail.author') }}</span>
                  <span class="meta-value">{{ b.author }}</span>
                </div>
                @if (b.dateWritten) {
                  <div class="meta-row">
                    <span class="meta-label">{{ t.t('bookDetail.written') }}</span>
                    <span class="meta-value">{{ b.dateWritten }}</span>
                  </div>
                }
                <div class="meta-row">
                  <span class="meta-label">{{ t.t('bookDetail.chaptersLabel') }}</span>
                  <span class="meta-value">{{ b.chapterCount }}</span>
                </div>
                <div class="meta-row">
                  <span class="meta-label">{{ t.t('bookDetail.group') }}</span>
                  <span class="meta-value">{{ groupLabel(b.group) }}</span>
                </div>
                @if (b.abbreviation) {
                  <div class="meta-row">
                    <span class="meta-label">{{ t.t('bookDetail.abbreviation') }}</span>
                    <span class="meta-value">{{ b.abbreviation }}</span>
                  </div>
                }
                @if (b.iconSymbol) {
                  <div class="meta-row">
                    <span class="meta-label">{{ t.t('bookDetail.symbol') }}</span>
                    <span class="meta-value">{{ b.iconSymbol }}</span>
                  </div>
                }
                @if (b.liturgicalColor) {
                  <div class="color-swatch" aria-label="Liturgical colour">
                    <div class="swatch-dot" [style.background]="b.liturgicalColor"></div>
                    <span class="swatch-label">{{ t.t('bookDetail.liturgicalColour') }}</span>
                  </div>
                }
              </div>

              <!-- Prev / Next Navigation -->
              @if (prevBook() || nextBook()) {
                <div class="sidebar-card">
                  <div class="sidebar-title">{{ t.t('bookDetail.navigateBooks') }}</div>
                  <div class="nav-books">
                    @if (prevBook(); as prev) {
                      <a [routerLink]="['/books', prev.slug]" class="nav-book-link">
                        <iconify-icon icon="mdi:arrow-left" width="14" height="14" aria-hidden="true"></iconify-icon>
                        <div>
                          <span class="nav-book-dir">{{ t.t('bookDetail.previous') }}</span>
                          <span class="nav-book-name">{{ prev.title }}</span>
                        </div>
                      </a>
                    }
                    @if (nextBook(); as next) {
                      <a [routerLink]="['/books', next.slug]" class="nav-book-link" style="flex-direction: row-reverse; text-align: right;">
                        <iconify-icon icon="mdi:arrow-right" width="14" height="14" aria-hidden="true"></iconify-icon>
                        <div>
                          <span class="nav-book-dir">{{ t.t('bookDetail.next') }}</span>
                          <span class="nav-book-name">{{ next.title }}</span>
                        </div>
                      </a>
                    }
                  </div>
                </div>
              }

            </aside>
          </div>
        </div>
      </div>

    } @else {
      <div class="not-found">
        <h2>{{ t.t('bookDetail.notFound') }}</h2>
        <p>{{ t.t('bookDetail.notFoundDesc') }}</p>
        <a routerLink="/books" class="btn btn-gold" style="margin-top:1.5rem; display:inline-flex">
          {{ t.t('bookDetail.backToBooks') }}
        </a>
      </div>
    }
  `
})
export class BookDetailPage implements OnInit {
  private readonly route = inject(ActivatedRoute);
  protected readonly t = inject(LanguageService);

  protected readonly book = signal<NTBook | undefined>(undefined);

  protected readonly extra = computed((): BookExtra | undefined => {
    const b = this.book();
    if (!b) return undefined;
    return BOOK_EXTRA[b.slug];
  });

  protected readonly prevBook = computed((): NTBook | undefined => {
    const b = this.book();
    if (!b) return undefined;
    return NT_BOOKS.find(book => book.sortOrder === b.sortOrder - 1);
  });

  protected readonly nextBook = computed((): NTBook | undefined => {
    const b = this.book();
    if (!b) return undefined;
    return NT_BOOKS.find(book => book.sortOrder === b.sortOrder + 1);
  });

  protected readonly i18nTitle = computed(() => {
    const b = this.book();
    if (!b) return '';
    const lang = this.t.lang();
    if (lang === 'ka' && b.titleKa) return b.titleKa;
    if (lang === 'ru' && b.titleRu) return b.titleRu;
    if (lang === 'hy' && b.titleHy) return b.titleHy;
    return b.title;
  });

  protected readonly i18nSummary = computed(() => {
    const b = this.book();
    if (!b) return '';
    const lang = this.t.lang();
    if (lang === 'ka' && b.summaryKa) return b.summaryKa;
    if (lang === 'ru' && b.summaryRu) return b.summaryRu;
    return b.summary;
  });

  protected readonly i18nChildrenSummary = computed(() => {
    const b = this.book();
    if (!b) return '';
    const lang = this.t.lang();
    if (lang === 'ka' && b.childrenSummaryKa) return b.childrenSummaryKa;
    return b.childrenSummary ?? '';
  });

  ngOnInit() {
    const slug = this.route.snapshot.paramMap.get('slug') ?? '';
    this.book.set(getBookBySlug(slug));
  }

  protected groupLabel(group: string): string {
    return NT_GROUP_LABELS[group as keyof typeof NT_GROUP_LABELS] ?? group;
  }
}
