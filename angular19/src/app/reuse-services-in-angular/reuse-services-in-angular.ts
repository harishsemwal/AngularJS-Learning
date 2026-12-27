import { Component } from '@angular/core';
import { ProductService } from '../services/product-service';

@Component({
  imports: [],
  selector: 'app-reuse-services-in-angular',
  styleUrl: './reuse-services-in-angular.scss',
  templateUrl: './reuse-services-in-angular.html',
})
export class ReuseServicesInAngular {
  productDataList:
    {
      name: string;
      branch: string;
      price: string;
    }[] | undefined;

  constructor(private productService: ProductService) {}

  getProductData() {
    this.productDataList = this.productService.getProductService();
  }
}
