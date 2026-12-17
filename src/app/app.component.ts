import { Component } from '@angular/core';
import { RadioGroupAlignment } from 'igniteui-angular';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss']
})
export class AppComponent {
  title = 'igx-radio-group-alignment';
  alignment;

  onClickVertical() {
    this.alignment = RadioGroupAlignment.vertical;
  }

  onClickHorizontal() {
    this.alignment = RadioGroupAlignment.horizontal;
  }
}
