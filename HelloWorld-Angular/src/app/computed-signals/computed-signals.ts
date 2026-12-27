import { Component, computed, signal} from '@angular/core';

@Component({
  imports: [],
  selector: 'app-computed-signals',
  styleUrl: './computed-signals.scss',
  templateUrl: './computed-signals.html',
})
export class ComputedSignals {

  x = 10
  y = 20

  z = this.x + this.y;

  showValue(){
    console.log(this.z); // 30 
    this.x = 100;
    console.log(this.z); // 30
  }

  a = signal(10);
  b = signal(20);

  c = computed(() => this.a() + this.b());

  showComputedValue(){
    console.log(this.c()); // 30 
    // this.a.set(100);
    console.log(this.c()); // 130
  }

  updateA(){
    this.a.set(400);
  }
}
