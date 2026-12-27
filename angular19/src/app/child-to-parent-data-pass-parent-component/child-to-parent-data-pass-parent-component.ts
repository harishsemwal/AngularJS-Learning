import { Component } from '@angular/core';
import { ChildToParentDataPassChildComponent } from '../child-to-parent-data-pass-child-component/child-to-parent-data-pass-child-component';

@Component({
  imports: [ChildToParentDataPassChildComponent],
  selector: 'app-child-to-parent-data-pass-parent-component',
  styleUrl: './child-to-parent-data-pass-parent-component.scss',
  templateUrl: './child-to-parent-data-pass-parent-component.html',
})
export class ChildToParentDataPassParentComponent {

  users: undefined | string[];

  handleUsers(users: string[]){
    this.users=users;
    console.log(users);
  }
}
