import { Component, Input } from '@angular/core';
import { ChildComponent } from '../child-component/child-component';

@Component({
  imports: [ChildComponent],
  selector: 'app-parent-component',
  styleUrl: './parent-component.scss',
  templateUrl: './parent-component.html',
})
export class ParentComponent {
  @Input() userItems:string | null ='Harish';

  username="Harish"
  cityName="Dehradun"
  onUserChange(user: string){
    this.username=user;
  }

  users=['Harish', 'Prasad', 'Semwal', 'Peter'];
  
}
