import { Component, signal } from '@angular/core';
import { If } from './if/if';
import { For } from './for/for';

@Component({
  selector: 'app-root',
  imports: [If, For],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {
  protected readonly title = signal('control-flow-syntax');
}
