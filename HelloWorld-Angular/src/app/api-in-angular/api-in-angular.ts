import { Component } from '@angular/core';
import { ProductService } from '../services/product-service';
import { ApiFormInAngular } from '../api-form-in-angular/api-form-in-angular';
import { User } from '../interfaces/User';

@Component({
  imports: [ApiFormInAngular],
  selector: 'app-api-in-angular',
  styleUrl: './api-in-angular.scss',
  templateUrl: './api-in-angular.html',
})
export class ApiInAngular {
  productList: any
  userList: any
  selectedUser: User | null = null
  constructor(private productService: ProductService){

  }

  ngOnInit(){
    this.productService.getProductList().subscribe((data: any) => {
      console.log(data.products);
      this.productList=data.products;
    });

    this.productService.getUserList().subscribe((data :any) => {
      console.log(data);
      this.userList=data;
    })
  }

  addUser(user: User){
    this.productService.saveUsers(user).subscribe((data: User) => {
      console.log(data);
    })
  }

  deleteUser(id: string){
    this.productService.deleteUsers(id);
    console.log(id);
  }

  selectUpdateUser(id: string){
    this.productService.updateUsers(id).subscribe((user: User) => {
      this.selectedUser = user;
      console.log(user);
    })
  }

  updateUser(user: User){
    this.productService.updateUser(user).subscribe((data: User) => {
      console.log(data);
    });
  }
}
