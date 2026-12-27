import { afterNextRender, afterRenderEffect, Component, ViewChild } from '@angular/core';
import { ComponentLifeCycleChild } from '../component-life-cycle-child/component-life-cycle-child';
import { NgIf } from '@angular/common';

@Component({
  imports: [ComponentLifeCycleChild, NgIf],
  selector: 'app-component-life-cycle',
  styleUrl: './component-life-cycle.scss',
  templateUrl: './component-life-cycle.html',
})
export class ComponentLifeCycle {
  @ViewChild('user') ComponentLifeCycleChild: any

  constructor(){
    afterRenderEffect(() => {
      console.log("afterRender", this.ComponentLifeCycleChild.counter);
      
    })
    afterNextRender(()=> {
      console.log("afterNextRender", this.ComponentLifeCycleChild.counter);
    })
  }
  counter=0;

  updateCounter(){
    this.counter++;
  }
}
