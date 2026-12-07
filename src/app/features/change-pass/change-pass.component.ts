import { Component } from '@angular/core';
import { TranslatePipe } from '@ngx-translate/core';

@Component({
  imports: [TranslatePipe],
  selector: 'app-change-pass',
  styleUrl: './change-pass.component.css',
  templateUrl: './change-pass.component.html',
})
export class ChangePassComponent {}
