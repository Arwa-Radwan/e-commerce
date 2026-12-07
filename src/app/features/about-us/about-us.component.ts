import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { TranslatePipe } from '@ngx-translate/core';

@Component({
  imports: [RouterLink, TranslatePipe],
  selector: 'app-about-us',
  styleUrl: './about-us.component.css',
  templateUrl: './about-us.component.html',
})
export class AboutUsComponent {}
