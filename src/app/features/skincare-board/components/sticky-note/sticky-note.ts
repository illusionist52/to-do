import { Component, input } from '@angular/core';
import { SkincareItem } from '../../../../shared/models/skincare-item.model';

@Component({
  selector: 'app-sticky-note',
  standalone: true,
  imports: [],
  templateUrl: './sticky-note.html',
  styleUrl: './sticky-note.css'
})
export class StickyNote {

  item = input.required<SkincareItem>();

}