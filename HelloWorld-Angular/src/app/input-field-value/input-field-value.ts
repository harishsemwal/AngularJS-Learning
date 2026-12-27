import { Component } from '@angular/core';

@Component({
  imports: [],
  selector: 'app-input-field-value',
  styleUrl: './input-field-value.scss',
  templateUrl: './input-field-value.html',
})
export class InputFieldValue {
  name=""
  displayName=""
  email=""
  getName(event: Event){
    const val=(event.target as HTMLInputElement).value
    this.name=val;
  }
  showName(){
    this.displayName=this.name;
  }
  setName(){
    this.displayName="Sam"
  }

  getEmail(email: string){
    this.email= email;
  }

  setEmail(email: string){
    this.email="semwal@123";
  }


}
