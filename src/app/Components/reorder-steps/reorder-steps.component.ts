import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { LucideAngularModule, GripVertical, Trash2, Copy, Plus, Check } from 'lucide-angular';

interface ReorderStep {
  id: string;
  text: string;
  order: number;
}

@Component({
  selector: 'app-reorder-steps',
  standalone: true,
  imports: [CommonModule, LucideAngularModule],
  templateUrl: './reorder-steps.component.html',
  styleUrl: './reorder-steps.component.css'
})
export class ReorderStepsComponent {
  @Input() steps: ReorderStep[] = [
    { id: 'step-1', text: 'Observation & Question', order: 1 },
    { id: 'step-2', text: 'Hypothesis Formation', order: 2 },
    { id: 'step-3', text: 'New Scientific Step', order: 3 }
  ];
  @Input() title: string = 'REORDER STEPS';
  @Input() isEditMode: boolean = true;
  @Output() stepsChange = new EventEmitter<ReorderStep[]>();
  @Output() titleChange = new EventEmitter<string>();
  @Output() duplicate = new EventEmitter<void>();
  @Output() delete = new EventEmitter<void>();

  readonly GripVertical = GripVertical;
  readonly Trash2 = Trash2;
  readonly Copy = Copy;
  readonly Plus = Plus;
  readonly Check = Check;

  draggedStep: ReorderStep | null = null;
  draggedIndex: number = -1;

  onDragStart(step: ReorderStep, index: number): void {
    this.draggedStep = step;
    this.draggedIndex = index;
  }

  onDragOver(event: DragEvent, index: number): void {
    event.preventDefault();
  }

  onDrop(event: DragEvent, dropIndex: number): void {
    event.preventDefault();
    if (this.draggedStep === null || this.draggedIndex === -1) return;
    if (this.draggedIndex === dropIndex) return;

    const newSteps = [...this.steps];
    const [removed] = newSteps.splice(this.draggedIndex, 1);
    newSteps.splice(dropIndex, 0, removed);

    const reorderedSteps = newSteps.map((step, idx) => ({
      ...step,
      order: idx + 1
    }));

    this.draggedStep = null;
    this.draggedIndex = -1;
    this.stepsChange.emit(reorderedSteps);
  }

  addStep(): void {
    const newStep: ReorderStep = {
      id: `step-${Date.now()}`,
      text: 'New Step',
      order: this.steps.length + 1
    };
    const newSteps = [...this.steps, newStep];
    this.stepsChange.emit(newSteps);
  }

  removeStep(stepId: string): void {
    if (this.steps.length <= 1) return;
    const newSteps = this.steps
      .filter(s => s.id !== stepId)
      .map((step, idx) => ({
        ...step,
        order: idx + 1
      }));
    this.stepsChange.emit(newSteps);
  }

  updateStepText(stepId: string, event: Event): void {
    const target = event.target as HTMLElement;
    const newText = target.textContent || '';
    const newSteps = this.steps.map(s => 
      s.id === stepId ? { ...s, text: newText } : s
    );
    this.stepsChange.emit(newSteps);
  }

  updateTitle(event: Event): void {
    const target = event.target as HTMLElement;
    const newTitle = target.textContent || '';
    this.titleChange.emit(newTitle);
  }

  checkSequence(): void {
    alert('Sequence checking feature - integrate with your validation logic!');
  }

  onDuplicate(): void {
    this.duplicate.emit();
  }

  onDelete(): void {
    this.delete.emit();
  }
}
