import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { LucideAngularModule, Copy, Trash2, Plus, X, MessageSquareQuote } from 'lucide-angular';

interface DecisionOption {
  id: string;
  title: string;
  description: string;
}

interface DecisionPointData {
  title: string;
  scenario: string;
  options: DecisionOption[];
}

@Component({
  selector: 'app-decision-point',
  standalone: true,
  imports: [CommonModule, LucideAngularModule],
  templateUrl: './decision-point.component.html',
  styleUrl: './decision-point.component.css'
})
export class DecisionPointComponent {
  @Input() data: DecisionPointData = {
    title: 'DECISION POINT',
    scenario: 'Describe a complex situation here where the learner must make a choice between multiple valid perspectives.',
    options: [
      { id: 'opt-1', title: 'Option A: First Perspective', description: '' },
      { id: 'opt-2', title: 'Option B: Second Perspective', description: '' }
    ]
  };

  @Input() isEditMode: boolean = true;
  @Output() dataChange = new EventEmitter<DecisionPointData>();
  @Output() duplicate = new EventEmitter<void>();
  @Output() delete = new EventEmitter<void>();

  readonly Copy = Copy;
  readonly Trash2 = Trash2;
  readonly Plus = Plus;
  readonly X = X;
  readonly MessageSquareQuote = MessageSquareQuote;
  readonly String = String;

  selectedOptionId: string | null = null;

  updateTitle(event: Event): void {
    const target = event.target as HTMLElement;
    const newData = {
      ...this.data,
      title: target.textContent?.trim() || this.data.title
    };
    this.dataChange.emit(newData);
  }

  updateScenario(event: Event): void {
    const target = event.target as HTMLElement;
    const newData = {
      ...this.data,
      scenario: target.textContent?.trim() || this.data.scenario
    };
    this.dataChange.emit(newData);
  }

  updateOptionTitle(optionId: string, event: Event): void {
    const target = event.target as HTMLElement;
    const newTitle = target.textContent?.trim() || '';

    const newOptions = this.data.options.map(opt =>
      opt.id === optionId ? { ...opt, title: newTitle } : opt
    );

    this.dataChange.emit({
      ...this.data,
      options: newOptions
    });
  }

  updateOptionDescription(optionId: string, event: Event): void {
    const target = event.target as HTMLElement;
    const newDescription = target.textContent?.trim() || '';

    const newOptions = this.data.options.map(opt =>
      opt.id === optionId ? { ...opt, description: newDescription } : opt
    );

    this.dataChange.emit({
      ...this.data,
      options: newOptions
    });
  }

  addOption(): void {
    const optionNumber = this.data.options.length + 1;
    const optionLetter = String.fromCharCode(64 + optionNumber); // A, B, C, etc.

    const newOption: DecisionOption = {
      id: `opt-${Date.now()}`,
      title: `Option ${optionLetter}: New Perspective`,
      description: ''
    };

    this.dataChange.emit({
      ...this.data,
      options: [...this.data.options, newOption]
    });
  }

  removeOption(optionId: string): void {
    if (this.data.options.length <= 2) return; // Keep at least 2 options

    const newOptions = this.data.options.filter(opt => opt.id !== optionId);

    this.dataChange.emit({
      ...this.data,
      options: newOptions
    });
  }

  selectOption(optionId: string): void {
    if (!this.isEditMode) {
      this.selectedOptionId = optionId;
    }
  }

  resetSelection(): void {
    this.selectedOptionId = null;
  }

  onDuplicate(): void {
    this.duplicate.emit();
  }

  onDelete(): void {
    this.delete.emit();
  }
}
