import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { LucideAngularModule, GripVertical, Trash2, Copy, ChevronDown, ChevronUp } from 'lucide-angular';

interface AccordionItem {
  id: string;
  title: string;
  content: string;
  isExpanded: boolean;
}

@Component({
  selector: 'app-vertical-expansion',
  standalone: true,
  imports: [CommonModule, LucideAngularModule],
  templateUrl: './vertical-expansion.component.html',
  styleUrl: './vertical-expansion.component.css'
})
export class VerticalExpansionComponent {
  readonly GripVertical = GripVertical;
  readonly Trash2 = Trash2;
  readonly Copy = Copy;
  readonly ChevronDown = ChevronDown;
  readonly ChevronUp = ChevronUp;

  @Input() items: AccordionItem[] = [];
  @Input() isEditMode: boolean = true;

  @Output() itemsChange = new EventEmitter<AccordionItem[]>();
  @Output() delete = new EventEmitter<void>();
  @Output() duplicate = new EventEmitter<void>();

  ngOnInit(): void {
    if (this.items.length === 0 && this.isEditMode) {
      this.addItem();
    }
  }

  toggleExpand(itemId: string): void {
    const item = this.items.find(i => i.id === itemId);
    if (item) {
      item.isExpanded = !item.isExpanded;
      this.emitChange();
    }
  }

  addItem(): void {
    const newItem: AccordionItem = {
      id: `item-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
      title: '',
      content: '',
      isExpanded: false
    };
    this.items.push(newItem);
    this.emitChange();
  }

  removeItem(itemId: string): void {
    if (this.items.length <= 1) {
      alert('You must have at least one item');
      return;
    }
    const confirmed = confirm('Delete this item?');
    if (confirmed) {
      this.items = this.items.filter(i => i.id !== itemId);
      this.emitChange();
    }
  }

  updateItemTitle(itemId: string, event: Event): void {
    const target = event.target as HTMLElement;
    const item = this.items.find(i => i.id === itemId);
    if (item) {
      item.title = target.innerText.trim();
      this.emitChange();
    }
  }

  updateItemContent(itemId: string, event: Event): void {
    const target = event.target as HTMLElement;
    const item = this.items.find(i => i.id === itemId);
    if (item) {
      item.content = target.innerText.trim();
      this.emitChange();
    }
  }

  emitChange(): void {
    this.itemsChange.emit(this.items);
  }

  onDelete(): void {
    const confirmed = confirm('Are you sure you want to delete this expansion set?');
    if (confirmed) {
      this.delete.emit();
    }
  }

  onDuplicate(): void {
    this.duplicate.emit();
  }
}
