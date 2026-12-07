import { Component, signal, PLATFORM_ID, inject, OnInit } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { NavbarComponent } from './layouts/navbar/navbar.component';
import { FooterComponent } from './layouts/footer/footer.component';
 import { register } from 'swiper/element/bundle';
import { NgxSpinnerComponent } from 'ngx-spinner';
import { TranslateService } from '@ngx-translate/core';
import { CustomTranslationService } from './core/services/customTranslation/custom-translation.service';
import { isPlatformBrowser } from '@angular/common';
@Component({
  imports: [RouterOutlet, NavbarComponent, FooterComponent, NgxSpinnerComponent],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App implements OnInit {
  protected readonly title = signal('e-commerce');
  private translate = inject(TranslateService);
  private readonly myTranslation = inject(CustomTranslationService)
  private readonly platFormId = inject(PLATFORM_ID)
ngOnInit(): void {
  // register Swiper custom elements
register();
}



    constructor() {
         this.translate.addLangs(['ar', 'en']);
        if(isPlatformBrowser(this.platFormId)){
            if(localStorage.getItem('lag')){
          this.translate.use(localStorage.getItem('lang')!);

          this.myTranslation.changeDirection()
         }
        }

    }
}
