import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Header } from './header/header';
import { Home } from './home/home';
import { DynamicRoutingHomePage } from './dynamic-routing-home-page/dynamic-routing-home-page';

@Component({
  selector: 'app-root',
  imports: [DynamicRoutingHomePage, RouterOutlet],
  styleUrl: './app.component.scss',
  templateUrl: './app.component.html',
})
export class AppComponent {}
