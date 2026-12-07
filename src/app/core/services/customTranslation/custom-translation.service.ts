import { DOCUMENT, isPlatformBrowser } from '@angular/common';
import { inject, PLATFORM_ID, Service, signal } from '@angular/core';
import { TranslateService } from '@ngx-translate/core';

export type AppLang = 'en' | 'ar';

@Service()
export class CustomTranslationService {
  private readonly translate = inject(TranslateService);
  private readonly platformId = inject(PLATFORM_ID);
  private readonly document = inject(DOCUMENT);

  currentLang = signal<AppLang>('en');

  constructor() {
    if (isPlatformBrowser(this.platformId)) {
      const saved = localStorage.getItem('lang');
      if (saved === 'ar' || saved === 'en') {
        this.currentLang.set(saved);
      }
    }
  }

  // ينادى عليها مرة واحدة عند بداية التطبيق (app.ts)
  init(): void {
    this.setLanguage(this.currentLang());
  }

  setLanguage(lang: AppLang): void {
    this.currentLang.set(lang);
    this.translate.use(lang);

    if (isPlatformBrowser(this.platformId)) {
      localStorage.setItem('lang', lang);
    }
    this.changeDirection();
  }

  toggleLanguage(): void {
    this.setLanguage(this.currentLang() === 'en' ? 'ar' : 'en');
  }

  changeDirection(): void {
    const html = this.document.documentElement;
    const lang = this.currentLang();
    html.dir = lang === 'ar' ? 'rtl' : 'ltr';
    html.lang = lang;
  }
}