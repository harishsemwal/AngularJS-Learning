import { NgIf, NgForOf, NgFor, NgSwitch, NgSwitchCase, NgSwitchDefault } from '@angular/common';
import { Component } from '@angular/core';
import { email } from '@angular/forms/signals';

@Component({
  imports: [NgIf, NgFor, NgSwitch, NgSwitchCase, NgSwitchDefault],
  selector: 'app-directives',
  styleUrl: './directives.scss',
  templateUrl: './directives.html',
})
export class Directives {
  show = false;

  users = ["Harish", "Semwal", "Prasad", "Mahesh"];

  studentsData = [
    {
      name: 'Harish', 
      age: '27',
      email: 'anil@test.com'
    },
    {
      name: 'Prasad', 
      age: '28',
      email: 'prasad@test.com'
    },
    {
      name: 'Semwal', 
      age: '25',
      email: 'semwal@test.com'
    },
    {
      name: 'Sanjay', 
      age: '20',
      email: 'sanjay@test.com'
    }

  ]

  login = true

  block = 0;

  updateBlock(){
    this.block++;
  }

  color = 'red'
  changeColor(color: string){
    this.color=color
  }
}
