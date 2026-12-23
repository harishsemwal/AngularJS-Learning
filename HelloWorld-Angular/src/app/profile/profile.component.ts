import { Component } from "@angular/core";
import { Register } from "../register/register";
import { Signup } from "../signup/signup";


@Component({
    selector: 'app-profile',
    // template:`<h1>Profile</h1>`, 
    // styles: `h1{color: aqua;}`
    templateUrl: './profile.component.html',
    styleUrl: './profile.component.scss',
    imports: [Register, Signup]
})

export class Profile{
      title = 'Harish Semwal';
  sum:number=0
  name='harish'
  user1='semwal'
  count: number = 0;
  data: string | number="hello"
  declare: any = "semwal"

  handleClickEvent(){
    console.log("Function Called..")
    this.otherMethodCalled();
  }


  otherMethodCalled(){
    let x = 5;
    console.log("Other Mehtod called...")
  }

  myName:string="Harish Semwal"

  updateName(){
    let x = 5;
    this.myName="Prasad"
    this.data=5
    // this.myName=1
  }

  sumof(a:number, b:number){
    this.sum = a + b;
  }

  plusClick(){
    this.count=this.count+1;
  }
  
  minusClick(){
    this.count=this.count-1;
  }
}