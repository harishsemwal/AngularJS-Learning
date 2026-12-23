import { Component } from '@angular/core';

@Component({
  imports: [],
  selector: 'app-conditions',
  styleUrl: './conditions.scss',
  templateUrl: './conditions.html',
})
export class Conditions {
  display=false
  toggleVar=false
  hide(){
    this.display=false
  }
  show(){
    this.display=true
  }
  toggle(){
    this.display=!this.display;
  }

  toggleDiv(){
    this.toggleVar=!this.toggleVar;
  }

  // else if

  color : number = 1;
  handleColor(num: number){
    this.color=num;
  }
  handleInput(event: Event){
    this.color= parseInt((event.target as HTMLInputElement).value)
  }


  // Switch Case in Angluar:

  colorSwitch : string = "red";

  handleSwitchColor(color : string){
    this.colorSwitch = color;
  }

}
