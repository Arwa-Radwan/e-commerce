import { HttpClient } from '@angular/common/http';
import { Component, inject, OnInit, signal, WritableSignal } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';
import { BrandService } from '../../core/auth/services/brand.service';
import { IBrand } from '../../core/models/ibrand.interface';
import { RouterLink } from '@angular/router';
import { TranslatePipe } from '@ngx-translate/core';

@Component({
  imports: [RouterLink, TranslatePipe],
  selector: 'app-brands',
  styleUrl: './brands.component.css',
  templateUrl: './brands.component.html',
})
export class BrandsComponent implements OnInit {
  private readonly brandService = inject(BrandService)
  brandList:WritableSignal<IBrand[]> = signal([])

  ngOnInit(): void {
    this.getAllBrand()
  }
  getAllBrand(): void{
    this.brandService.getAllBrands().subscribe({
      next: (res) => {
        this.brandList.set(res.data)
        console.log(this.brandList());
        
      },
      error: (err) => {
        console.log(err);
      }
    })
  }
}
