import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import {HeaderComponent} from './compoment/header/header.component';
import {CountComponent} from './compoment/count/count.component';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, HeaderComponent, CountComponent],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent {
  title = 'untitled2';
}
