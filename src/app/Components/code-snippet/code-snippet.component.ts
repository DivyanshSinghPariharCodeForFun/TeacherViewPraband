import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { LucideAngularModule, GripVertical, Trash2, Copy, Code } from 'lucide-angular';

@Component({
  selector: 'app-code-snippet',
  standalone: true,
  imports: [CommonModule, LucideAngularModule],
  templateUrl: './code-snippet.component.html',
  styleUrl: './code-snippet.component.css'
})
export class CodeSnippetComponent {
  readonly GripVertical = GripVertical;
  readonly Trash2 = Trash2;
  readonly Copy = Copy;
  readonly Code = Code;

  @Input() title: string = 'BUBBLE SORT IMPLEMENTATION';
  @Input() language: string = 'JavaScript';
  @Input() code: string = `function bubbleSort(arr) {
  let n = arr.length;
  for (let i = 0; i < n; i++) {
    for (let j = 0; j < n - i - 1; j++) {
      if (arr[j] > arr[j + 1]) {
        // Swap elements
        let temp = arr[j];
        arr[j] = arr[j + 1];
        arr[j + 1] = temp;
      }
    }
  }
  return arr;
}`;
  @Input() isEditMode: boolean = true;

  @Output() titleChange = new EventEmitter<string>();
  @Output() codeChange = new EventEmitter<string>();
  @Output() delete = new EventEmitter<void>();
  @Output() duplicate = new EventEmitter<void>();

  updateTitle(event: Event): void {
    const target = event.target as HTMLElement;
    this.title = target.innerText.trim();
    this.titleChange.emit(this.title);
  }

  updateCode(event: Event): void {
    const target = event.target as HTMLTextAreaElement;
    this.code = target.value;
    this.codeChange.emit(this.code);
  }

  copyCode(): void {
    navigator.clipboard.writeText(this.code);
  }

  onDelete(): void {
    this.delete.emit();
  }

  onDuplicate(): void {
    this.duplicate.emit();
  }
}
