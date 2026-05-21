import { Component, signal } from '@angular/core';

@Component({
  selector: 'app-skincare-board',
  standalone: true,
  imports: [],
  templateUrl: './skincare-board.html',
  styleUrl: './skincare-board.css'
})
export class SkincareBoard {

  routineItems = signal([
    'Face wash',
    'Moisturizer',
    'Vitamin C Serum',
    'Sunscreen'
  ]);

}