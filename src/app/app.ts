import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Home } from './home/home/home';
import { Home1 } from './home1/home1/home1';
import { Home2 } from './home2/home2/home2';
import { Home3 } from './home3/home3/home3';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, Home, Home1, Home2, Home3],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {
  protected readonly title = signal('angular-v20-demo2');
}
