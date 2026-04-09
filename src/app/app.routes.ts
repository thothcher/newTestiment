import { Routes } from '@angular/router';
import { authGuard, adminGuard } from './guards/auth.guard';

export const routes: Routes = [
  { path: '', loadComponent: () => import('./pages/home/home').then(m => m.HomePage) },
  { path: 'login', loadComponent: () => import('./pages/login/login').then(m => m.LoginPage) },
  { path: 'register', loadComponent: () => import('./pages/register/register').then(m => m.RegisterPage) },
  { path: 'forgot-password', loadComponent: () => import('./pages/forgot-password/forgot-password').then(m => m.ForgotPasswordPage) },

  // ── NT Study Routes ──────────────────────────────────────────
  { path: 'books', loadComponent: () => import('./pages/books/books').then(m => m.BooksPage) },
  { path: 'books/:slug', loadComponent: () => import('./pages/book-detail/book-detail').then(m => m.BookDetailPage) },
  { path: 'calendar', loadComponent: () => import('./pages/calendar/calendar').then(m => m.CalendarPage) },
  { path: 'fathers', loadComponent: () => import('./pages/fathers/fathers').then(m => m.FathersPage) },
  { path: 'parables', loadComponent: () => import('./pages/parables/parables').then(m => m.ParablesPage) },
  { path: 'glossary', loadComponent: () => import('./pages/facts/facts').then(m => m.FactsPage) },
  { path: 'memory-game', loadComponent: () => import('./pages/memory-game/memory-game').then(m => m.MemoryGamePage), canActivate: [authGuard] },

  // ── Redirects from legacy URLs ───────────────────────────────
  { path: 'chapters', redirectTo: 'books', pathMatch: 'full' },
  { path: 'chapters/:id', redirectTo: 'books/:id', pathMatch: 'full' },
  { path: 'psychologists', redirectTo: 'fathers', pathMatch: 'full' },
  { path: 'stories', redirectTo: 'parables', pathMatch: 'full' },
  { path: 'facts', redirectTo: 'glossary', pathMatch: 'full' },

  // ── Quiz & Flashcards (NT study aids) ───────────────────────
  { path: 'quiz/:chapterId', loadComponent: () => import('./pages/quiz/quiz').then(m => m.QuizPage), canActivate: [authGuard] },
  { path: 'flashcards', loadComponent: () => import('./pages/flashcards/flashcards').then(m => m.FlashcardsPage), canActivate: [authGuard] },
  { path: 'flashcards/:chapterId', loadComponent: () => import('./pages/flashcards/flashcards').then(m => m.FlashcardsPage), canActivate: [authGuard] },

  // ── User & Admin ─────────────────────────────────────────────
  { path: 'notes', loadComponent: () => import('./pages/notes/notes').then(m => m.NotesPage), canActivate: [authGuard] },
  { path: 'profile', loadComponent: () => import('./pages/profile/profile').then(m => m.ProfilePage), canActivate: [authGuard] },
  { path: 'dashboard', loadComponent: () => import('./pages/dashboard/dashboard').then(m => m.DashboardPage), canActivate: [authGuard] },
  { path: 'achievements', redirectTo: 'dashboard', pathMatch: 'full' },
  { path: 'contact', loadComponent: () => import('./pages/contact/contact').then(m => m.ContactPage) },
  { path: 'faq', loadComponent: () => import('./pages/faq/faq').then(m => m.FaqPage) },
  { path: 'playground', loadComponent: () => import('./pages/playground/playground').then(m => m.PlaygroundPage) },
  { path: 'admin', loadComponent: () => import('./pages/admin/admin').then(m => m.AdminPage), canActivate: [authGuard, adminGuard] },
  { path: '**', redirectTo: '' }
];
