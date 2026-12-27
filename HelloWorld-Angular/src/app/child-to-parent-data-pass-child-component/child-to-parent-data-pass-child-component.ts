import { Component, EventEmitter, Output } from '@angular/core';

@Component({
  imports: [],
  selector: 'app-child-to-parent-data-pass-child-component',
  styleUrl: './child-to-parent-data-pass-child-component.scss',
  templateUrl: './child-to-parent-data-pass-child-component.html',
})
export class ChildToParentDataPassChildComponent {
  @Output() getUsers = new EventEmitter();
  users=['Harish', 'Prasad', 'Semwal', 'Peter', 'Harry'];

  // ngOnInit(){
  //   this.getUsers.emit(this.users);
  // }

  loadData(){
    this.getUsers.emit(this.users);
  }
}
