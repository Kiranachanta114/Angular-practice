import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Products } from './products';
import { C1 } from './c1/c1';
import { C2 } from './c2/c2';
@Component({
  selector: 'app-root',
  imports: [RouterOutlet,C1,C2],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('app6');
}
