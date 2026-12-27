import { Component, Input } from '@angular/core';

@Component({
  imports: [],
  selector: 'app-child-component',
  styleUrl: './child-component.scss',
  templateUrl: './child-component.html',
})
export class ChildComponent {
  @Input() user: string='';
  @Input() city: string='';
}
