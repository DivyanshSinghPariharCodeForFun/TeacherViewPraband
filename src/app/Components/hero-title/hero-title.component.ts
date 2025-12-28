import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { LucideAngularModule, Clock, User } from 'lucide-angular';

@Component({
  selector: 'app-hero-title',
  standalone: true,
  imports: [CommonModule, LucideAngularModule],
  templateUrl: './hero-title.component.html',
  styleUrl: './hero-title.component.css'
})
export class HeroTitleComponent {
  // Icons
  readonly Clock = Clock;
  readonly User = User;

  // Data
  @Input() title: string = 'Module Title';
  @Input() duration: string = '25 mins';
  @Input() author: string = 'Divyansh Singh';
  @Input() isEditMode: boolean = true;

  // Events
  @Output() titleChange = new EventEmitter<string>();
  @Output() durationChange = new EventEmitter<string>();

  updateTitle(event: Event): void {
    const target = event.target as HTMLElement;
    const newTitle = target.innerText.trim();
    this.title = newTitle;
    this.titleChange.emit(newTitle);
  }

  updateDuration(event: Event): void {
    const target = event.target as HTMLElement;
    const newDuration = target.innerText.trim();
    this.duration = newDuration;
    this.durationChange.emit(newDuration);
  }
}
