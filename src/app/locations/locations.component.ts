import { Component } from '@angular/core';

@Component({
  selector: 'app-locations',
  templateUrl: './locations.component.html',
  styleUrls: ['./locations.component.css']
})
export class LocationsComponent {
   locations = [
    { city: 'Cairo', temperature: 32, description: 'Sunny' },
    { city: 'Alexandria', temperature: 28, description: 'Cloudy' },
    { city: 'Giza', temperature: 31, description: 'Clear Sky' },
    { city: 'Luxor', temperature: 35, description: 'Hot' }
  ];
}
