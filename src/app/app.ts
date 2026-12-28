import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { StartPage } from './pages/start-page/start-page';

@Component({
  imports: [RouterOutlet,StartPage],
  selector: 'app-root',
  styleUrl: './app.scss',
  templateUrl: './app.html',
})
export class App {
  protected readonly title = signal('angularapp');
}
