import { Component, signal } from '@angular/core';
import { StickyNote } from './components/sticky-note/sticky-note';
import { SkincareItem } from '../../shared/models/skincare-item.model';
import { FormsModule } from '@angular/forms';
@Component({
  selector: 'app-skincare-board',
  standalone: true,
  imports: [StickyNote, FormsModule],
  templateUrl: './skincare-board.html',
  styleUrl: './skincare-board.css',
})
export class SkincareBoard {
  newRoutine = signal('');

  addRoutineItem() {
    if (!this.newRoutine().trim()) return;

    const newItem: SkincareItem = {
      id: Date.now(),
      title: this.newRoutine(),
      completed: false,
      category: 'morning',
    };

    this.routineItems.update((items) => [...items, newItem]);

    this.newRoutine.set('');
  }

  routineItems = signal<SkincareItem[]>([
    {
      id: 1,
      title: 'Cleanser',
      completed: false,
      category: 'morning',
    },
    {
      id: 2,
      title: 'Toner',
      completed: true,
      category: 'night',
    },
  ]);
}
