import { Component } from '@angular/core';

@Component({
  selector: 'app-maps',
  templateUrl: './maps.component.html',
  styleUrls: ['./maps.component.css']
})
export class MapsComponent {

  url: string = 'https://www.google.com/maps/embed/v1/view?key=YOUR_API_KEY&center=0,0&zoom=1';

  updateMap(location: string) {
    if (location) {
      this.url = `https://www.google.com/maps/embed/v1/place?key=YOUR_API_KEY&q=${encodeURIComponent(location)}`;
  
}
  }
}
