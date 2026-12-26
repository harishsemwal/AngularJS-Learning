import { Component } from '@angular/core';
import { ActivatedRoute } from '@angular/router';

@Component({
  imports: [],
  selector: 'app-user-dynamic-routing',
  styleUrl: './user-dynamic-routing.scss',
  templateUrl: './user-dynamic-routing.html',
})
export class UserDynamicRouting {
  name: null | string = "";
  constructor(private route: ActivatedRoute){}
  
  ngOnInit(){
    this.route.params.subscribe((params) => {
      console.log(params)
      this.name = params['name'];
    })
  }
}
