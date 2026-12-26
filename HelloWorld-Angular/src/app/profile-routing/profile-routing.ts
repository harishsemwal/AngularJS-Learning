import { Component } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';

@Component({
  imports: [],
  selector: 'app-profile-routing',
  styleUrl: './profile-routing.scss',
  templateUrl: './profile-routing.html',
})
export class ProfileRouting {

  constructor(private route: ActivatedRoute){}

  username: string | null =""

  ngOnInit(): void{
    // Link Click Data Pass

    // this.username = this.route.snapshot.paramMap.get('name');
    // console.log(name);


    // button Click Data Pass
    // this.route.queryParams.subscribe(params => {
    //   console.log(params);
    //   this.username = params['name'];
    // })

    // Pass with Router
    this.route.data.subscribe(data=> {
      this.username = data['name'];
    })
  }
}
