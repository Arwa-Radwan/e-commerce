import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { TranslatePipe } from '@ngx-translate/core';

@Component({
  imports: [RouterLink, TranslatePipe],
  selector: 'app-not-found',
  styleUrl: './notfound.component.css',
  templateUrl: './notfound.component.html',
})
export class NotfoundComponent {}
