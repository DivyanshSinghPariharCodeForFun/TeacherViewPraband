import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { LucideAngularModule, GripVertical, Trash2, Copy, Type, AlignLeft } from 'lucide-angular';

@Component({
  selector: 'app-text-content',
  standalone: true,
  imports: [CommonModule, LucideAngularModule],
  templateUrl: './text-content.component.html',
  styleUrl: './text-content.component.css'
})
export class TextContentComponent {
  readonly GripVertical = GripVertical;
  readonly Trash2 = Trash2;
  readonly Copy = Copy;
  readonly Type = Type;
  readonly AlignLeft = AlignLeft;

  @Input() type: 'heading' | 'paragraph' = 'paragraph';
  @Input() content: string = '';
  @Input() isEditMode: boolean = true;

  @Output() contentChange = new EventEmitter<string>();
  @Output() delete = new EventEmitter<void>();
  @Output() duplicate = new EventEmitter<void>();

  updateContent(event: Event): void {
    const target = event.target as HTMLElement;
    const newContent = target.innerText.trim();
    this.content = newContent;
    this.contentChange.emit(newContent);
  }

  onDelete(): void {
    const confirmed = confirm('Are you sure you want to delete this block?');
    if (confirmed) {
      this.delete.emit();
    }
  }

  onDuplicate(): void {
    this.duplicate.emit();
  }

  getPlaceholder(): string {
    return this.type === 'heading' 
      ? 'Click to add heading...' 
      : 'Click to add paragraph text...';
  }
}
