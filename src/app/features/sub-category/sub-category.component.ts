import { Component, inject, OnInit, signal, WritableSignal } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { CategoreisService } from '../../core/auth/services/categoreis.service';
import { ICategory } from '../../core/models/icategory.interface';
import { TranslatePipe } from '@ngx-translate/core';

@Component({
  imports: [RouterLink, TranslatePipe],
  selector: 'app-sub-category',
  styleUrl: './sub-category.component.css',
  templateUrl: './sub-category.component.html',
})
export class SubCategoryComponent implements OnInit {
  private readonly categoreisService = inject(CategoreisService);
  private readonly activatedRoute = inject(ActivatedRoute);

  category: WritableSignal<ICategory | null> = signal(null);
  subcategories: WritableSignal<any[]> = signal([]);
  isLoading: WritableSignal<boolean> = signal(true)
  ngOnInit(): void {
    this.activatedRoute.paramMap.subscribe((params) => {
      const categoryId = params.get('id');
      if (categoryId) {
        this.getSpecificCategory(categoryId);
        this.getSubcategoriesOfCategory(categoryId);
      }
    });
  }

  getSpecificCategory(categoryId: string): void {
    this.categoreisService.getSpecificCategory(categoryId).subscribe({
      next: (res) => this.category.set(res.data),
      error: (err) => console.log(err),
    });
  }

  getSubcategoriesOfCategory(categoryId: string): void {
    this.isLoading.set(true);
    this.categoreisService.getSubcategoriesOfCategory(categoryId).subscribe({
         next: (res) => {
      this.subcategories.set(res.data);
      this.isLoading.set(false);
    },
    error: (err) => {
      console.log(err);
      this.isLoading.set(false);
    },
    });
  }
}
