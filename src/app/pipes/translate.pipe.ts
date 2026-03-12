import { Pipe, PipeTransform, inject } from '@angular/core';
import { LanguageService } from '../services/language.service';
import en from '../../../messages.json';
import ar from '../../../messages.ar.json';

const TRANSLATIONS: Record<string, Record<string, string>> = {
  en: en.translations,
  ar: ar.translations,
};

@Pipe({ name: 'translate', standalone: true, pure: false })
export class TranslatePipe implements PipeTransform {
  private lang = inject(LanguageService);

  transform(key: string): string {
    const normalized = key.replace(/-([a-z])/g, (_, c: string) =>
      c.toUpperCase(),
    );
    return TRANSLATIONS[this.lang.locale()][normalized] ?? key;
  }
}
