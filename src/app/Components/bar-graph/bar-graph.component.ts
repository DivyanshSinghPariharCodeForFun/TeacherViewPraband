import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { LucideAngularModule, GripVertical, Trash2, Copy, Plus, X, BarChart3 } from 'lucide-angular';

interface DataBar {
  id: string;
  label: string;
  value: number;
  color: string;
}

interface BarGraphData {
  title: string;
  yAxisLabel: string;
  xAxisLabel: string;
  bars: DataBar[];
  maxValue: number;
}

@Component({
  selector: 'app-bar-graph',
  standalone: true,
  imports: [CommonModule, LucideAngularModule],
  templateUrl: './bar-graph.component.html',
  styleUrl: './bar-graph.component.css'
})
export class BarGraphComponent {
  @Input() data: BarGraphData = {
    title: 'EDUCATIONAL DATA TRENDS',
    yAxisLabel: 'SUCCESS RATE (%)',
    xAxisLabel: 'STUDENT DEMOGRAPHICS',
    bars: [
      { id: 'bar-1', label: 'COHORT A', value: 75, color: '#6366f1' },
      { id: 'bar-2', label: 'COHORT B', value: 85, color: '#6366f1' }
    ],
    maxValue: 100
  };
  @Input() isEditMode: boolean = true;
  @Output() dataChange = new EventEmitter<BarGraphData>();
  @Output() duplicate = new EventEmitter<void>();
  @Output() delete = new EventEmitter<void>();

  readonly GripVertical = GripVertical;
  readonly Trash2 = Trash2;
  readonly Copy = Copy;
  readonly Plus = Plus;
  readonly X = X;
  readonly BarChart3 = BarChart3;
  readonly Math = Math;

  colors = [
    '#6366f1', '#8b5cf6', '#ec4899', '#f59e0b', 
    '#10b981', '#3b82f6', '#ef4444', '#06b6d4'
  ];

  getBarHeight(value: number): string {
    const percentage = (value / this.data.maxValue) * 100;
    return `${percentage}%`;
  }

  addBar(): void {
    const colorIndex = this.data.bars.length % this.colors.length;
    const newBar: DataBar = {
      id: `bar-${Date.now()}`,
      label: 'NEW BAR',
      value: 50,
      color: this.colors[colorIndex]
    };
    const newData = {
      ...this.data,
      bars: [...this.data.bars, newBar]
    };
    this.dataChange.emit(newData);
  }

  removeBar(barId: string): void {
    if (this.data.bars.length <= 1) return;
    const newData = {
      ...this.data,
      bars: this.data.bars.filter(b => b.id !== barId)
    };
    this.dataChange.emit(newData);
  }

  updateBarLabel(barId: string, event: Event): void {
    const target = event.target as HTMLElement;
    const newLabel = target.textContent || '';
    const newData = {
      ...this.data,
      bars: this.data.bars.map(b => 
        b.id === barId ? { ...b, label: newLabel } : b
      )
    };
    this.dataChange.emit(newData);
  }

  updateBarValue(barId: string, event: Event): void {
    const target = event.target as HTMLInputElement;
    const newValue = Math.max(0, Math.min(this.data.maxValue, Number(target.value) || 0));
    const newData = {
      ...this.data,
      bars: this.data.bars.map(b => 
        b.id === barId ? { ...b, value: newValue } : b
      )
    };
    this.dataChange.emit(newData);
  }

  updateTitle(event: Event): void {
    const target = event.target as HTMLElement;
    const newTitle = target.textContent || '';
    const newData = {
      ...this.data,
      title: newTitle
    };
    this.dataChange.emit(newData);
  }

  updateYAxisLabel(event: Event): void {
    const target = event.target as HTMLElement;
    const newLabel = target.textContent || '';
    const newData = {
      ...this.data,
      yAxisLabel: newLabel
    };
    this.dataChange.emit(newData);
  }

  updateXAxisLabel(event: Event): void {
    const target = event.target as HTMLElement;
    const newLabel = target.textContent || '';
    const newData = {
      ...this.data,
      xAxisLabel: newLabel
    };
    this.dataChange.emit(newData);
  }

  updateMaxValue(event: Event): void {
    const target = event.target as HTMLInputElement;
    const newMax = Math.max(10, Number(target.value) || 100);
    const newData = {
      ...this.data,
      maxValue: newMax,
      bars: this.data.bars.map(b => ({
        ...b,
        value: Math.min(b.value, newMax)
      }))
    };
    this.dataChange.emit(newData);
  }

  cycleBarColor(barId: string): void {
    const bar = this.data.bars.find(b => b.id === barId);
    if (!bar) return;
    
    const currentIndex = this.colors.indexOf(bar.color);
    const nextIndex = (currentIndex + 1) % this.colors.length;
    
    const newData = {
      ...this.data,
      bars: this.data.bars.map(b => 
        b.id === barId ? { ...b, color: this.colors[nextIndex] } : b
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
