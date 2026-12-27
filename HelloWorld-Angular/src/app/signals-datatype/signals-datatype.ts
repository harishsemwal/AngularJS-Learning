import { Component, computed, Signal, signal, WritableSignal } from '@angular/core';

@Component({
  imports: [],
  selector: 'app-signals-datatype',
  styleUrl: './signals-datatype.scss',
  templateUrl: './signals-datatype.html',
})
export class SignalsDatatype {
  data : WritableSignal<number | string> = signal(10);
  // count : Signal<number> = computed(() => 200)

  updateSignal(){
    this.data.set("Hello");
    // this.count.set(20);
    // this.data.update((value) => value + 1);  -: if we have single dataType then we can use it. 
  }
}
