import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
@Component({
  imports: [FormsModule],
  selector: 'app-two-way-binding',
  styleUrl: './two-way-binding.scss',
  templateUrl: './two-way-binding.html',
})
export class TwoWayBinding {
  name="Harish"

  changeName(event: Event){
    let val = (event.target as HTMLInputElement).value;
    this.name=val;
  }
}
