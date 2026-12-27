import { Component, effect, signal } from '@angular/core';

@Component({
  imports: [],
  selector: 'app-effect',
  styleUrl: './effect.scss',
  templateUrl: './effect.html',
})
export class Effect {
  username = signal('Anil');
  toggleCount = signal(0);
  display = false;

  constructor() {
    effect(() => {
      if (this.toggleCount() == 2) {
        this.display = true;
        setTimeout(() => {
          this.display = false;
        }, 2000);
      } else {
        this.display = false;
      }
    });
  }

  updateCount(){
    this.toggleCount.set(this.toggleCount()+1);
  }
}
