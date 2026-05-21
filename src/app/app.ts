import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { SkincareBoard } from "./features/skincare-board/skincare-board";

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, SkincareBoard],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('to-do');
}
