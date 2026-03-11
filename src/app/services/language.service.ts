import { Injectable, signal } from '@angular/core';

export type Locale = 'en' | 'ar';

const LOCALE_KEY = 'app_locale';

@Injectable({ providedIn: 'root' })
export class LanguageService {
  readonly locale = signal<Locale>(
    (localStorage.getItem(LOCALE_KEY) as Locale) ?? 'en',
  );

  get isRtl(): boolean {
    return this.locale() === 'ar';
  }
  toggle(): void {
    const next: Locale = this.locale() === 'en' ? 'ar' : 'en';
    localStorage.setItem(LOCALE_KEY, next);
    window.location.reload();
  }
}
