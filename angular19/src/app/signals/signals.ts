import { Component, effect, signal } from '@angular/core';
import { single } from 'rxjs';

@Component({
  imports: [],
  selector: 'app-signals',
  styleUrl: './signals.scss',
  templateUrl: './signals.html',
})
export class Signals {
  count = signal(10);
  x= 20;

  constructor(){
    effect(() => {
      console.log(this.x);
      console.log(this.count);
    })
  }

  updateValue(){
    this.x = 30;
    this.count = signal(400);
    this.count.set(200);
  }

  countTrack = signal(10)

}
