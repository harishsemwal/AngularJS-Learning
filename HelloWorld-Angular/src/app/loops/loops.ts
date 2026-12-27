import { Component } from '@angular/core';
import { email } from '@angular/forms/signals';

@Component({
  imports: [],
  selector: 'app-loops',
  styleUrl: './loops.scss',
  templateUrl: './loops.html',
})
export class Loops {

  users = ["Anil", "Sam", "Peter", "Tony", "Harry"];

  students=[
    {name:'Anil', age:29, email: 'anil@test.com'},
    {name:'Sam', age:23, email: 'sam@test.com'},
    {name:'Harish', age:24, email: 'harish@test.com'},
    {name:'Simran', age:21, email: 'simran@test.com'},
  ]

  getName(name: string){
    console.log(name);
  }
}
