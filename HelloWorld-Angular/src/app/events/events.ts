import { Component } from '@angular/core';

@Component({
  imports: [],
  selector: 'app-events',
  styleUrl: './events.scss',
  templateUrl: './events.html',
})
export class Events {
  handleEvents(event: any){
    console.log("function called", event);
    console.log("function called", event.type);
    console.log("function called", (event.target as Element).className);
  }
}
