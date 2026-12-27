import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  imports: [RouterLink],
  selector: 'app-dynamic-routing-home-page',
  styleUrl: './dynamic-routing-home-page.scss',
  templateUrl: './dynamic-routing-home-page.html',
})
export class DynamicRoutingHomePage {
  users=[
    {
      id:'1',
      name: 'Harish',
      age: 28,
      email: 'semwal22@gmail.com'
    },
    {
      id:'2',
      name: 'Prasad',
      age: 28,
      email: 'gsdre22@gmail.com'
    },
    {
      id:'3',
      name: 'semwal',
      age: 23,
      email: 'trfse@gmail.com'
    },
    {
      id:'4',
      name: 'Peter',
      age: 26,
      email: 'dserf22@gmail.com'
    },
    {
      id:'5',
      name: 'Boby',
      age: 22,
      email: 'sewer22@gmail.com'
    },
  ]
}
