import { Component, Input } from '@angular/core';

@Component({
  imports: [],
  selector: 'app-component-life-cycle-child',
  styleUrl: './component-life-cycle-child.scss',
  templateUrl: './component-life-cycle-child.html',
})
export class ComponentLifeCycleChild {
  @Input() counter = 0
  name="Anil"
  constructor(){
    console.log("Constructor..");
    this.name="Harish"
  }

  ngOnInit(){
    console.log("ngOnInit..");
    this.name="Semwal"
  }

  ngOnChanges(){
    console.log("ngOnChanges");
  }

  ngOnDestroy(){
    console.log("Destroy..");
  }
}
