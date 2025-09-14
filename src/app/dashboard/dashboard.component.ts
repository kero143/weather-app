import { Component } from '@angular/core';

@Component({
  selector: 'app-dashboard',
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.css']
})
export class DashboardComponent {
   weather = {
    city: 'Cairo',
    temperature: 32,
    description: 'Sunny',
    humidity: 40,
    windSpeed: 12
  };
}
