import { Component } from '@angular/core';

@Component({
  imports: [],
  selector: 'app-dynamic-styling',
  styleUrl: './dynamic-styling.scss',
  templateUrl: './dynamic-styling.html',
})
export class DynamicStyling {
  bgColor = "blue"
  fontSize = "30"
  headingSizeBig = "40px"
  headingSizeSmall = "15px"

  zoom=false

  handleZoom(){
    this.zoom = !this.zoom;
  }
}
