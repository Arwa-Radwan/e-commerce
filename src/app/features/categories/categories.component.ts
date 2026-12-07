import { Component, inject, OnInit, signal, WritableSignal } from '@angular/core';
import { CategoreisService } from '../../core/auth/services/categoreis.service';
import { ICategory } from '../../core/models/icategory.interface';
import { RouterLink } from '@angular/router';
import { TranslatePipe } from '@ngx-translate/core';

@Component({
  imports: [RouterLink, TranslatePipe],
  selector: 'app-categories',
  styleUrl: './categories.component.css',
  templateUrl: './categories.component.html',
})
export class CategoriesComponent implements OnInit {
  private readonly categoreisService = inject(CategoreisService)
  categoryData: WritableSignal<ICategory[]> = signal([])
  isLoading: WritableSignal<boolean> = signal(true)
  ngOnInit(): void {
    this.getAllCategories()
  }


  getAllCategories():void{
    this.categoreisService.getAllCategories().subscribe({
      next: (res) => {
        this.categoryData.set(res.data)
        console.log(this.categoryData());
        
      },
      error: (err) => {
        console.log(err);
      }
    })
  }
}
