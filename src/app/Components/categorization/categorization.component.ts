import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { LucideAngularModule, GripVertical, Trash2, Copy, Plus, X } from 'lucide-angular';

interface CategoryItem {
  id: string;
  text: string;
}

interface Category {
  id: string;
  title: string;
  items: CategoryItem[];
}

interface CategorizationData {
  availableItems: CategoryItem[];
  categories: Category[];
}

@Component({
  selector: 'app-categorization',
  standalone: true,
  imports: [CommonModule, LucideAngularModule],
  templateUrl: './categorization.component.html',
  styleUrl: './categorization.component.css'
})
export class CategorizationComponent {
  @Input() data: CategorizationData = {
    availableItems: [
      { id: 'item-1', text: 'Mars' },
      { id: 'item-2', text: 'Jupiter' },
      { id: 'item-3', text: 'Earth' }
    ],
    categories: [
      { id: 'cat-1', title: 'ROCKY PLANETS', items: [] },
      { id: 'cat-2', title: 'GAS GIANTS', items: [] }
    ]
  };
  @Input() isEditMode: boolean = true;
  @Output() dataChange = new EventEmitter<CategorizationData>();
  @Output() duplicate = new EventEmitter<void>();
  @Output() delete = new EventEmitter<void>();

  readonly GripVertical = GripVertical;
  readonly Trash2 = Trash2;
  readonly Copy = Copy;
  readonly Plus = Plus;
  readonly X = X;

  draggedItem: CategoryItem | null = null;
  draggedFromCategory: string | null = null;

  onDragStart(item: CategoryItem, fromCategory: string | null): void {
    this.draggedItem = item;
    this.draggedFromCategory = fromCategory;
  }

  onDragOver(event: DragEvent): void {
    event.preventDefault();
  }

  onDrop(event: DragEvent, targetCategoryId: string): void {
    event.preventDefault();
    if (!this.draggedItem) return;

    const newData = {
      availableItems: [...this.data.availableItems],
      categories: this.data.categories.map(c => ({
        ...c,
        items: [...c.items]
      }))
    };

    if (this.draggedFromCategory === null) {
      newData.availableItems = newData.availableItems.filter(i => i.id !== this.draggedItem!.id);
    } else {
      const sourceCategory = newData.categories.find(c => c.id === this.draggedFromCategory);
      if (sourceCategory) {
        sourceCategory.items = sourceCategory.items.filter(i => i.id !== this.draggedItem!.id);
      }
    }

    const targetCategory = newData.categories.find(c => c.id === targetCategoryId);
    if (targetCategory) {
      targetCategory.items.push({ ...this.draggedItem });
    }

    this.draggedItem = null;
    this.draggedFromCategory = null;
    this.dataChange.emit(newData);
  }

  onDropToAvailable(event: DragEvent): void {
    event.preventDefault();
    if (!this.draggedItem || this.draggedFromCategory === null) return;

    const newData = {
      availableItems: [...this.data.availableItems],
      categories: this.data.categories.map(c => ({
        ...c,
        items: [...c.items]
      }))
    };
    
    const sourceCategory = newData.categories.find(c => c.id === this.draggedFromCategory);
    if (sourceCategory) {
      sourceCategory.items = sourceCategory.items.filter(i => i.id !== this.draggedItem!.id);
      newData.availableItems.push({ ...this.draggedItem });
    }

    this.draggedItem = null;
    this.draggedFromCategory = null;
    this.dataChange.emit(newData);
  }

  addAvailableItem(): void {
    const newItem: CategoryItem = {
      id: `item-${Date.now()}`,
      text: 'New Item'
    };
    const newData = {
      availableItems: [...this.data.availableItems, newItem],
      categories: this.data.categories.map(c => ({
        ...c,
        items: [...c.items]
      }))
    };
    this.dataChange.emit(newData);
  }

  removeAvailableItem(itemId: string): void {
    const newData = {
      availableItems: this.data.availableItems.filter(i => i.id !== itemId),
      categories: this.data.categories.map(c => ({
        ...c,
        items: [...c.items]
      }))
    };
    this.dataChange.emit(newData);
  }

  updateAvailableItemText(itemId: string, event: Event): void {
    const target = event.target as HTMLElement;
    const newText = target.textContent || '';
    const newData = {
      availableItems: this.data.availableItems.map(i => 
        i.id === itemId ? { ...i, text: newText } : i
      ),
      categories: this.data.categories.map(c => ({
        ...c,
        items: [...c.items]
      }))
    };
    this.dataChange.emit(newData);
  }

  addCategory(): void {
    const newCategory: Category = {
      id: `cat-${Date.now()}`,
      title: 'NEW CATEGORY',
      items: []
    };
    const newData = {
      availableItems: [...this.data.availableItems],
      categories: [...this.data.categories, newCategory]
    };
    this.dataChange.emit(newData);
  }

  removeCategory(categoryId: string): void {
    if (this.data.categories.length <= 1) return;
    const category = this.data.categories.find(c => c.id === categoryId);
    const itemsToReturn = category && category.items.length > 0 ? category.items : [];
    
    const newData = {
      availableItems: [...this.data.availableItems, ...itemsToReturn],
      categories: this.data.categories
        .filter(c => c.id !== categoryId)
        .map(c => ({
          ...c,
          items: [...c.items]
        }))
    };
    this.dataChange.emit(newData);
  }

  updateCategoryTitle(categoryId: string, event: Event): void {
    const target = event.target as HTMLElement;
    const newTitle = target.textContent || '';
    const newData = {
      availableItems: [...this.data.availableItems],
      categories: this.data.categories.map(c => 
        c.id === categoryId ? { ...c, title: newTitle, items: [...c.items] } : { ...c, items: [...c.items] }
      )
    };
    this.dataChange.emit(newData);
  }

  removeCategoryItem(categoryId: string, itemId: string): void {
    const category = this.data.categories.find(c => c.id === categoryId);
    const item = category?.items.find(i => i.id === itemId);
    
    if (!item) return;
    
    const newData = {
      availableItems: [...this.data.availableItems, item],
      categories: this.data.categories.map(c => 
        c.id === categoryId 
          ? { ...c, items: c.items.filter(i => i.id !== itemId) }
          : { ...c, items: [...c.items] }
      )
    };
    this.dataChange.emit(newData);
  }

  onDuplicate(): void {
    this.duplicate.emit();
  }

  onDelete(): void {
    this.delete.emit();
  }
}
