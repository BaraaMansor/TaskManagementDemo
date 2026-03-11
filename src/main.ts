/// <reference types="@angular/localize" />

import { loadTranslations } from '@angular/localize';
import { bootstrapApplication } from '@angular/platform-browser';
import { appConfig } from './app/app.config';
import { AppComponent } from './app/app.component';
import arTranslations from '../messages.ar.json';

const locale = (localStorage.getItem('app_locale') ?? 'en') as 'en' | 'ar';

if (locale === 'ar') {
  document.documentElement.lang = 'ar';
  document.documentElement.dir = 'rtl';

  loadTranslations(arTranslations.translations);
} else {
  document.documentElement.lang = 'en';
  document.documentElement.dir = 'ltr';
}

bootstrapApplication(AppComponent, appConfig).catch((err) =>
  console.error(err),
);
