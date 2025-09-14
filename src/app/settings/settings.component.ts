import { Component } from '@angular/core';

@Component({
  selector: 'app-settings',
  templateUrl: './settings.component.html',
  styleUrls: ['./settings.component.css']
})
export class SettingsComponent {
  unit: string = 'Celsius'; 
  theme: string = 'light'; 
  saveSettings() {
    console.log('Settings saved:', {
      unit: this.unit,
      theme: this.theme
    });
    alert('Settings saved successfully!');
  }
}
