import { Component, Input } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { User } from '../interfaces/User';

@Component({
  imports: [FormsModule],
  selector: 'app-api-form-in-angular',
  styleUrl: './api-form-in-angular.scss',
  templateUrl: './api-form-in-angular.html',
})
export class ApiFormInAngular {
  @Input() selectedUser: User | null = null;

  addUser(user: User){
    console.log(user);
    
  }
}
