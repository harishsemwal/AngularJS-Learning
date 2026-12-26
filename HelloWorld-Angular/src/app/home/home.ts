import { Component } from '@angular/core';
import { Header } from '../header/header';
import { Router, RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';

@Component({
  imports: [RouterLink],
  selector: 'app-home',
  styleUrl: './home.scss',
  templateUrl: './home.html',
})
export class Home {

  constructor(private router: Router){}

  goToProfile(){
    this.router.navigate(['profile-routing'], {queryParams:{name: 'Harish Semwal'}})
  }
}
