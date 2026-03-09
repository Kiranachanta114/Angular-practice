import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Players } from './players/players';
@Component({
  selector: 'app-root',
  imports: [RouterOutlet,Players],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('app5');
  
}
