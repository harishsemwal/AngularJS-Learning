import { Component } from '@angular/core';
import { RouterLink, RouterOutlet } from '@angular/router';

@Component({
  imports: [RouterLink, RouterOutlet],
  selector: 'app-route-lazy-loading',
  styleUrl: './route-lazy-loading.scss',
  templateUrl: './route-lazy-loading.html',
})
export class RouteLazyLoading {}
