import { HttpClient } from '@angular/common/http';
import { Injectable, Service } from '@angular/core';
import { Observable } from 'rxjs';
import { User } from '../interfaces/User';

@Injectable({
  providedIn: 'root',
})
export class ProductService {
  constructor(private http: HttpClient) {
    console.log('Product Service');
  }

  getProductService() {
    return [
      { name: 'Mobile', branch: 'Samsung', price: '2000' },
      { name: 'Tablet', branch: 'Tablet', price: '2000' },
      { name: 'Smartphone', branch: 'Smartphone', price: '2000' },
    ];
  }

  getProductList() {
    const url = 'https://dummyjson.com/products';
    return this.http.get(url);
  }

  getUserList(): Observable<User[]> {
    const url = 'http://localhost:3000/users';
    return this.http.get<User[]>(url);
  }

  saveUsers(user: User): Observable<User> {
    const url = 'http://localhost:3000/users';
    return this.http.post<User>(url, { user });
  }

  deleteUsers(id: string){
    const url = 'http://localhost:3000/delete';
    this.http.delete(url + '/' + id);
  }

  updateUsers(id: string): Observable<User>{
    const url = 'http://localhost:3000/users';
    return this.http.get<User>(url + '/' + id);
  }

  updateUser(user: User): Observable<User>{
    const url = 'http://localhost:3000/users';
    return this.http.put<User>(url + '/' + user.id, user);
  }
}
