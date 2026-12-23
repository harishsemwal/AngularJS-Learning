import { Component } from '@angular/core';
import { count } from 'rxjs';

@Component({
  imports: [],
  selector: 'app-counter-app',
  styleUrl: './counter-app.scss',
  templateUrl: './counter-app.html',
})
export class CounterApp {
  counter:number=0;
  // plusClick(){
  //   this.counter=this.counter+1;
  // }
  
  // minusClick(){
  //   this.counter=this.counter-1;
  // }

  // resetClick(){
  //   this.counter=0;
  // }

  handleCalculation(calculation:string){
    if(calculation=="minus" && this.counter>0)
      this.counter=this.counter-1;
    else if(calculation=="plus")
      this.counter=this.counter+1;
    else
      this.counter=0;

  }
}
