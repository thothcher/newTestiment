import { Component, ChangeDetectionStrategy, inject, CUSTOM_ELEMENTS_SCHEMA } from '@angular/core';
import { RouterLink } from '@angular/router';
import { LanguageService } from '../../services/language.service';
import { AuthService } from '../../services/auth.service';
import { NT_BOOKS } from '../../data/nt-books';
import { GREAT_FEASTS } from '../../data/liturgical-calendar';
import { HERO_IMAGE, FEATURE_IMAGES, GOSPEL_IMAGES, FEAST_IMAGES, LAYER_IMAGES } from '../../data/images';

@Component({
  selector: 'app-home',
  imports: [RouterLink],
  schemas: [CUSTOM_ELEMENTS_SCHEMA],
  changeDetection: ChangeDetectionStrategy.OnPush,
  styles: [`
    /* ── Hero ── */
    .hero {
      position: relative;
      overflow: hidden;
      padding: 6rem 0 5.5rem;
      min-height: 520px;
      display: flex;
      align-items: center;
    }
    .hero-bg {
      position: absolute;
      inset: 0;
      z-index: 0;
    }
    .hero-bg img {
      width: 100%;
      height: 100%;
      object-fit: cover;
    }
    .hero-bg::after {
      content: '';
      position: absolute;
      inset: 0;
      background: linear-gradient(135deg, rgba(30,38,64,0.92) 0%, rgba(44,55,92,0.82) 50%, rgba(61,42,94,0.78) 100%);
    }
    .hero-inner {
      position: relative;
      z-index: 1;
      max-width: 680px;
    }
    @media (max-width: 768px) {
      .hero { padding: 4rem 0; min-height: auto; }
    }
    .hero-badge {
      display: inline-flex;
      align-items: center;
      gap: 0.4rem;
      padding: 0.35rem 0.8rem;
      background: rgba(201,168,76,0.15);
      border: 1px solid rgba(201,168,76,0.25);
      border-radius: 2rem;
      color: var(--color-gold-light);
      font-size: 0.75rem;
      font-weight: 500;
      letter-spacing: 0.06em;
      text-transform: uppercase;
      margin-bottom: 1.5rem;
    }
    .hero-title {
      font-family: var(--font-heading);
      font-size: clamp(2.4rem, 5vw, 3.5rem);
      font-weight: 700;
      color: #fff;
      line-height: 1.15;
      margin-bottom: 0.6rem;
      letter-spacing: 0.01em;
    }
    .hero-title span { color: var(--color-gold); }
    .hero-sub {
      font-family: var(--font-scripture);
      font-size: 1.15rem;
      font-style: italic;
      color: var(--color-gold-light);
      margin-bottom: 1.2rem;
      line-height: 1.5;
    }
    .hero-desc {
      color: rgba(255,255,255,0.72);
      font-size: 1rem;
      line-height: 1.7;
      margin-bottom: 2rem;
      max-width: 520px;
    }
    .hero-actions {
      display: flex;
      gap: 1rem;
      flex-wrap: wrap;
      margin-bottom: 2.5rem;
    }
    .btn-hero-primary {
      display: inline-flex;
      align-items: center;
      gap: 0.5rem;
      padding: 0.85rem 1.8rem;
      background: var(--color-gold);
      color: var(--color-primary);
      border-radius: var(--radius-md);
      font-weight: 700;
      font-size: 0.95rem;
      letter-spacing: 0.03em;
      transition: all var(--transition-fast);
      box-shadow: 0 4px 14px rgba(201,168,76,0.35);
    }
    .btn-hero-primary:hover {
      background: var(--color-gold-light);
      transform: translateY(-1px);
    }
    .btn-hero-secondary {
      display: inline-flex;
      align-items: center;
      gap: 0.5rem;
      padding: 0.85rem 1.8rem;
      background: rgba(255,255,255,0.08);
      color: rgba(255,255,255,0.88);
      border: 1px solid rgba(255,255,255,0.2);
      border-radius: var(--radius-md);
      font-weight: 600;
      font-size: 0.95rem;
      transition: all var(--transition-fast);
    }
    .btn-hero-secondary:hover {
      background: rgba(255,255,255,0.15);
      border-color: rgba(255,255,255,0.35);
    }
    .hero-stats {
      display: flex;
      gap: 2rem;
      flex-wrap: wrap;
    }
    .hero-stat-num {
      display: block;
      font-family: var(--font-heading);
      font-size: 1.6rem;
      font-weight: 700;
      color: var(--color-gold);
    }
    .hero-stat-label {
      font-size: 0.72rem;
      color: rgba(255,255,255,0.5);
      text-transform: uppercase;
      letter-spacing: 0.07em;
    }

    /* ── Scripture Banner ── */
    .scripture-banner {
      background: var(--color-gold);
      padding: 1.1rem 0;
    }
    .scripture-banner p {
      text-align: center;
      font-family: var(--font-scripture);
      font-style: italic;
      font-size: 1.05rem;
      color: var(--color-primary);
      font-weight: 600;
    }
    .scripture-banner cite {
      font-style: normal;
      font-weight: 700;
      margin-left: 0.5rem;
      opacity: 0.75;
    }

    /* ── Features Grid ── */
    .features {
      padding: 5rem 0;
      background: var(--color-bg);
    }
    .features-grid {
      display: grid;
      grid-template-columns: repeat(3, 1fr);
      gap: 1.5rem;
      margin-top: 3rem;
    }
    @media (max-width: 900px) { .features-grid { grid-template-columns: 1fr 1fr; } }
    @media (max-width: 600px) { .features-grid { grid-template-columns: 1fr; } }
    .feature-card {
      background: var(--color-surface);
      border: 1px solid var(--color-border-light);
      border-radius: var(--radius-lg);
      display: block;
      transition: box-shadow var(--transition-normal), transform var(--transition-normal);
      text-decoration: none;
      overflow: hidden;
    }
    .feature-card:hover {
      transform: translateY(-3px);
      box-shadow: var(--shadow-lg);
    }
    .feature-card-img {
      width: 100%;
      height: 160px;
      object-fit: cover;
      display: block;
    }
    .feature-card-body {
      padding: 1.25rem 1.5rem 1.5rem;
    }
    .feature-tag {
      display: inline-block;
      padding: 0.2rem 0.6rem;
      background: rgba(44,55,92,0.06);
      color: var(--color-text-light);
      border-radius: 2rem;
      font-size: 0.68rem;
      font-weight: 600;
      text-transform: uppercase;
      letter-spacing: 0.06em;
      margin-bottom: 0.6rem;
    }
    .feature-card h3 {
      font-family: var(--font-heading);
      font-size: 1.05rem;
      font-weight: 700;
      color: var(--color-primary);
      margin-bottom: 0.5rem;
    }
    .feature-card p {
      font-size: 0.875rem;
      color: var(--color-text-light);
      line-height: 1.65;
    }

    /* ── NT Books Sample ── */
    .books-section {
      padding: 5rem 0;
      background: var(--color-surface);
    }
    .books-sample-grid {
      display: grid;
      grid-template-columns: repeat(4, 1fr);
      gap: 1rem;
      margin-top: 2.5rem;
    }
    @media (max-width: 900px) { .books-sample-grid { grid-template-columns: repeat(2, 1fr); } }
    .book-card {
      background: var(--color-surface);
      border: 1px solid var(--color-border-light);
      border-radius: var(--radius-md);
      text-align: center;
      transition: box-shadow var(--transition-fast), transform var(--transition-fast);
      text-decoration: none;
      display: block;
      overflow: hidden;
    }
    .book-card:hover {
      transform: translateY(-2px);
      box-shadow: var(--shadow-md);
    }
    .book-card-img {
      width: 100%;
      height: 140px;
      object-fit: cover;
      display: block;
    }
    .book-card-body {
      padding: 1rem;
    }
    .book-card-title {
      font-family: var(--font-heading);
      font-size: 0.85rem;
      font-weight: 700;
      color: var(--color-primary);
      margin-bottom: 0.2rem;
    }
    .book-card-author { font-size: 0.7rem; color: var(--color-text-muted); }
    .books-cta { text-align: center; margin-top: 2.5rem; }

    /* ── Feasts Section ── */
    .feasts-section {
      padding: 5rem 0;
      background: var(--color-primary);
    }
    .feasts-section .section-title { color: #fff; }
    .feasts-section .section-sub { color: rgba(255,255,255,0.6); }
    .feasts-section .section-badge {
      background: rgba(201,168,76,0.15);
      color: var(--color-gold-light);
      border: 1px solid rgba(201,168,76,0.3);
    }
    .feasts-grid {
      display: grid;
      grid-template-columns: repeat(4, 1fr);
      gap: 1rem;
      margin-top: 2.5rem;
    }
    @media (max-width: 900px) { .feasts-grid { grid-template-columns: repeat(2, 1fr); } }
    @media (max-width: 500px) { .feasts-grid { grid-template-columns: 1fr 1fr; } }
    .feast-card {
      background: rgba(255,255,255,0.04);
      border: 1px solid rgba(255,255,255,0.08);
      border-radius: var(--radius-md);
      text-align: center;
      transition: background var(--transition-fast);
      overflow: hidden;
    }
    .feast-card:hover {
      background: rgba(255,255,255,0.08);
    }
    .feast-card-img {
      width: 100%;
      height: 100px;
      object-fit: cover;
      display: block;
    }
    .feast-card-body {
      padding: 0.8rem 0.6rem;
    }
    .feast-name {
      font-family: var(--font-heading);
      font-size: 0.78rem;
      font-weight: 700;
      color: var(--color-gold-light);
      line-height: 1.3;
    }
    .feast-date {
      font-size: 0.68rem;
      color: rgba(255,255,255,0.4);
      margin-top: 0.25rem;
    }

    /* ── Study Layers CTA ── */
    .layers-section {
      padding: 5rem 0;
      background: var(--color-bg);
    }
    .layers-grid {
      display: grid;
      grid-template-columns: repeat(3, 1fr);
      gap: 1.5rem;
      margin-top: 2.5rem;
    }
    @media (max-width: 768px) { .layers-grid { grid-template-columns: 1fr; } }
    .layer-card {
      border-radius: var(--radius-lg);
      padding: 2.2rem;
      position: relative;
      overflow: hidden;
      min-height: 260px;
      display: flex;
      flex-direction: column;
      justify-content: flex-end;
    }
    .layer-card-bg {
      position: absolute;
      inset: 0;
      z-index: 0;
    }
    .layer-card-bg img {
      width: 100%;
      height: 100%;
      object-fit: cover;
    }
    .layer-card-bg::after {
      content: '';
      position: absolute;
      inset: 0;
    }
    .layer-card.children .layer-card-bg::after {
      background: linear-gradient(to top, rgba(40,80,140,0.92) 0%, rgba(74,144,196,0.6) 100%);
    }
    .layer-card.seeker .layer-card-bg::after {
      background: linear-gradient(to top, rgba(30,38,64,0.92) 0%, rgba(44,55,92,0.6) 100%);
    }
    .layer-card.deep .layer-card-bg::after {
      background: linear-gradient(to top, rgba(62,36,16,0.92) 0%, rgba(90,58,26,0.6) 100%);
    }
    .layer-card > *:not(.layer-card-bg) {
      position: relative;
      z-index: 1;
    }
    .layer-badge {
      display: inline-block;
      padding: 0.25rem 0.7rem;
      background: rgba(255,255,255,0.15);
      border-radius: 2rem;
      font-size: 0.7rem;
      font-weight: 700;
      letter-spacing: 0.08em;
      color: rgba(255,255,255,0.85);
      text-transform: uppercase;
      margin-bottom: 1rem;
    }
    .layer-card h3 {
      font-family: var(--font-heading);
      font-size: 1.3rem;
      font-weight: 700;
      color: #fff;
      margin-bottom: 0.6rem;
    }
    .layer-card p {
      font-size: 0.875rem;
      color: rgba(255,255,255,0.72);
      line-height: 1.65;
      margin-bottom: 1.5rem;
    }
    .layer-link {
      display: inline-flex;
      align-items: center;
      gap: 0.4rem;
      color: var(--color-gold-light);
      font-weight: 600;
      font-size: 0.875rem;
      transition: gap var(--transition-fast);
      text-decoration: none;
    }
    .layer-link:hover { gap: 0.7rem; }

    /* ── CTA ── */
    .cta-section {
      padding: 5rem 0;
      background: var(--color-surface);
      text-align: center;
    }
    .cta-inner { max-width: 640px; margin: 0 auto; }
    .cta-title {
      font-family: var(--font-heading);
      font-size: clamp(1.8rem, 4vw, 2.4rem);
      font-weight: 700;
      color: var(--color-primary);
      margin-bottom: 1rem;
    }
    .cta-desc {
      color: var(--color-text-light);
      font-size: 1rem;
      line-height: 1.7;
      margin-bottom: 2rem;
    }
    .cta-actions { display: flex; gap: 1rem; justify-content: center; flex-wrap: wrap; }
  `],
  template: `
    <!-- ── HERO ── -->
    <section class="hero">
      <div class="hero-bg" aria-hidden="true">
        <img [src]="heroImage" alt="" />
      </div>
      <div class="container hero-inner">
        <div class="hero-content">
          <span class="hero-badge">
            Orthodox New Testament Study Platform
          </span>
          <h1 class="hero-title">
            The <span>Living</span> Word
          </h1>
          <p class="hero-sub">"Thy word is a lamp to my feet and a light to my path." — Psalm 119:105</p>
          <p class="hero-desc">
            A sacred study platform for Orthodox Christians — explore all 27 books of the New Testament
            with Patristic commentary, Greek vocabulary, liturgical context, and interactive study tools.
          </p>
          <div class="hero-actions">
            <a routerLink="/books" class="btn-hero-primary">
              Explore NT Books
              <iconify-icon icon="mdi:arrow-right" width="18" height="18" aria-hidden="true"></iconify-icon>
            </a>
            <a routerLink="/register" class="btn-hero-secondary">Begin Your Journey</a>
          </div>
          <div class="hero-stats">
            <div class="hero-stat">
              <span class="hero-stat-num">27</span>
              <span class="hero-stat-label">NT Books</span>
            </div>
            <div class="hero-stat">
              <span class="hero-stat-num">13</span>
              <span class="hero-stat-label">Church Fathers</span>
            </div>
            <div class="hero-stat">
              <span class="hero-stat-num">12</span>
              <span class="hero-stat-label">Great Feasts</span>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- ── SCRIPTURE BANNER ── -->
    <section class="scripture-banner">
      <div class="container">
        <p>
          "In the beginning was the Word, and the Word was with God, and the Word was God."
          <cite>— John 1:1</cite>
        </p>
      </div>
    </section>

    <!-- ── FEATURES ── -->
    <section class="features">
      <div class="container">
        <div class="section-header">
          <span class="section-badge">Study Tools</span>
          <h2 class="section-title">Everything You Need for Deep Study</h2>
          <p class="section-sub">From children's summaries to Patristic commentary — a complete Orthodox NT study companion</p>
        </div>
        <div class="features-grid">
          <a routerLink="/books" class="feature-card">
            <img [src]="featureImages['books']" alt="" class="feature-card-img" loading="lazy" />
            <div class="feature-card-body">
              <span class="feature-tag">Scripture</span>
              <h3>All 27 NT Books</h3>
              <p>Complete New Testament library with per-book summaries, Greek titles, authorship, themes, and liturgical significance.</p>
            </div>
          </a>
          <a routerLink="/fathers" class="feature-card">
            <img [src]="featureImages['fathers']" alt="" class="feature-card-img" loading="lazy" />
            <div class="feature-card-body">
              <span class="feature-tag">Tradition</span>
              <h3>Church Fathers</h3>
              <p>Patristic commentaries from Chrysostom, Theophylact, Basil the Great and 10 more Apostles and Fathers of the Church.</p>
            </div>
          </a>
          <a routerLink="/calendar" class="feature-card">
            <img [src]="featureImages['calendar']" alt="" class="feature-card-img" loading="lazy" />
            <div class="feature-card-body">
              <span class="feature-tag">Liturgy</span>
              <h3>Liturgical Calendar</h3>
              <p>The 12 Great Feasts, weekly liturgical readings, liturgical colors, and the Paschalion explained.</p>
            </div>
          </a>
          <a routerLink="/parables" class="feature-card">
            <img [src]="featureImages['parables']" alt="" class="feature-card-img" loading="lazy" />
            <div class="feature-card-body">
              <span class="feature-tag">Study</span>
              <h3>Parables of Christ</h3>
              <p>All key parables with verse references, Patristic interpretation, and children's summaries.</p>
            </div>
          </a>
          <a routerLink="/glossary" class="feature-card">
            <img [src]="featureImages['glossary']" alt="" class="feature-card-img" loading="lazy" />
            <div class="feature-card-body">
              <span class="feature-tag">Greek</span>
              <h3>Biblical Glossary</h3>
              <p>25+ Greek theological terms — agape, logos, metanoia, theosis, kenosis — with pronunciation and verse references.</p>
            </div>
          </a>
          <a routerLink="/memory-game" class="feature-card">
            <img [src]="featureImages['memoryGame']" alt="" class="feature-card-img" loading="lazy" />
            <div class="feature-card-body">
              <span class="feature-tag">Practice</span>
              <h3>Memory Game</h3>
              <p>Reinforce biblical vocabulary and scripture passages through an interactive memory card game.</p>
            </div>
          </a>
        </div>
      </div>
    </section>

    <!-- ── NT BOOKS SAMPLE ── -->
    <section class="books-section">
      <div class="container">
        <div class="section-header">
          <span class="section-badge">The Four Gospels</span>
          <h2 class="section-title">Begin with the Good News</h2>
          <p class="section-sub">The four canonical Gospels — eyewitness accounts of the life, death, and resurrection of Jesus Christ</p>
        </div>
        <div class="books-sample-grid">
          @for (book of gospelBooks; track book.id) {
            <a [routerLink]="['/books', book.slug]" class="book-card">
              <img [src]="gospelImages[book.slug] || ''" [alt]="book.title" class="book-card-img" loading="lazy" />
              <div class="book-card-body">
                <div class="book-card-title">{{ book.title }}</div>
                <div class="book-card-author">{{ book.author }}</div>
              </div>
            </a>
          }
        </div>
        <div class="books-cta">
          <a routerLink="/books" class="btn btn-gold">
            View All 27 Books
            <iconify-icon icon="mdi:arrow-right" width="16" height="16" aria-hidden="true"></iconify-icon>
          </a>
        </div>
      </div>
    </section>

    <!-- ── GREAT FEASTS ── -->
    <section class="feasts-section">
      <div class="container">
        <div class="section-header">
          <span class="section-badge">Holy Calendar</span>
          <h2 class="section-title">The Twelve Great Feasts</h2>
          <p class="section-sub">The chief feasts of the Orthodox Church — each commemorating a key event in the life of Christ and the Theotokos</p>
        </div>
        <div class="feasts-grid">
          @for (feast of greatFeasts; track feast.id) {
            <div class="feast-card">
              <img [src]="feastImage(feast.id)" [alt]="feast.name" class="feast-card-img" loading="lazy" />
              <div class="feast-card-body">
                <div class="feast-name">{{ feast.name }}</div>
                <div class="feast-date">{{ feast.date === 'moveable' ? 'Moveable' : feast.date }}</div>
              </div>
            </div>
          }
        </div>
        <div class="books-cta">
          <a routerLink="/calendar" class="btn btn-gold" style="margin-top:1.5rem">
            Open Liturgical Calendar
            <iconify-icon icon="mdi:calendar" width="16" height="16" aria-hidden="true"></iconify-icon>
          </a>
        </div>
      </div>
    </section>

    <!-- ── THREE STUDY LAYERS ── -->
    <section class="layers-section">
      <div class="container">
        <div class="section-header">
          <span class="section-badge">Study Modes</span>
          <h2 class="section-title">Depth for Every Seeker</h2>
          <p class="section-sub">Whether you are a child, a curious seeker, or a deep student of Tradition</p>
        </div>
        <div class="layers-grid">
          <div class="layer-card children">
            <div class="layer-card-bg" aria-hidden="true">
              <img [src]="layerImages['children']" alt="" />
            </div>
            <span class="layer-badge">For Children</span>
            <h3>Simple &amp; Visual</h3>
            <p>Every parable and book has a simple retelling for young hearts. Explore the story of Jesus through pictures and plain language.</p>
            <a routerLink="/parables" class="layer-link">
              Read the Parables
              <iconify-icon icon="mdi:arrow-right" width="14" height="14" aria-hidden="true"></iconify-icon>
            </a>
          </div>
          <div class="layer-card seeker">
            <div class="layer-card-bg" aria-hidden="true">
              <img [src]="layerImages['seeker']" alt="" />
            </div>
            <span class="layer-badge">For Seekers</span>
            <h3>Full NT Text</h3>
            <p>Read through all 27 books with summaries, key themes, and context. Discover the New Testament in your own language.</p>
            <a routerLink="/books" class="layer-link">
              Browse NT Books
              <iconify-icon icon="mdi:arrow-right" width="14" height="14" aria-hidden="true"></iconify-icon>
            </a>
          </div>
          <div class="layer-card deep">
            <div class="layer-card-bg" aria-hidden="true">
              <img [src]="layerImages['deep']" alt="" />
            </div>
            <span class="layer-badge">Deep Knowledge</span>
            <h3>Patristic Tradition</h3>
            <p>Side-by-side Patristic commentary, Greek word studies, OT cross-references, and the full Orthodox theological depth.</p>
            <a routerLink="/fathers" class="layer-link">
              Meet the Fathers
              <iconify-icon icon="mdi:arrow-right" width="14" height="14" aria-hidden="true"></iconify-icon>
            </a>
          </div>
        </div>
      </div>
    </section>

    <!-- ── CTA ── -->
    <section class="cta-section">
      <div class="container">
        <div class="cta-inner">
          <div class="divider-ornament" aria-hidden="true"></div>
          <h2 class="cta-title">Begin Your Study of the New Testament</h2>
          <p class="cta-desc">
            Create a free account to track your progress through Scripture, save notes,
            earn spiritual milestones, and unlock all features.
          </p>
          <div class="cta-actions">
            <a routerLink="/register" class="btn btn-gold">
              <iconify-icon icon="mdi:account-plus-outline" width="18" height="18" aria-hidden="true"></iconify-icon>
              Create Free Account
            </a>
            <a routerLink="/books" class="btn btn-outline-gold">
              Browse Without Account
            </a>
          </div>
        </div>
      </div>
    </section>
  `
})
export class HomePage {
  protected readonly t = inject(LanguageService);
  protected readonly auth = inject(AuthService);

  protected readonly heroImage = HERO_IMAGE;
  protected readonly featureImages = FEATURE_IMAGES;
  protected readonly gospelImages = GOSPEL_IMAGES;
  protected readonly layerImages = LAYER_IMAGES;

  protected readonly gospelBooks = NT_BOOKS.filter(b => b.group === 'gospels');
  protected readonly greatFeasts = GREAT_FEASTS;

  protected feastImage(id: number): string {
    return FEAST_IMAGES[id] || FEAST_IMAGES[4];
  }
}
