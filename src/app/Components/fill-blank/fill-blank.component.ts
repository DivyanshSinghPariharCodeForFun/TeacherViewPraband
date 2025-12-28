import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { LucideAngularModule, Copy, Trash2, Plus, X, Check } from 'lucide-angular';

interface BlankSegment {
  id: string;
  type: 'text' | 'blank';
  content: string;
  userAnswer?: string;
  isCorrect?: boolean;
}

interface FillBlankData {
  title: string;
  segments: BlankSegment[];
}

@Component({
  selector: 'app-fill-blank',
  standalone: true,
  imports: [CommonModule, LucideAngularModule],
  templateUrl: './fill-blank.component.html',
  styleUrl: './fill-blank.component.css'
})
export class FillBlankComponent {
  @Input() data: FillBlankData = {
    title: 'FILL IN THE BLANK ACTIVITY',
    segments: [
      { id: 'seg-1', type: 'text', content: 'The' },
      { id: 'seg-2', type: 'blank', content: 'Earth' },
      { id: 'seg-3', type: 'text', content: 'revolves around the' },
      { id: 'seg-4', type: 'blank', content: 'Moon' },
      { id: 'seg-5', type: 'text', content: 'in approximately 365 days.' }
    ]
  };

  @Input() isEditMode: boolean = true;
  @Output() dataChange = new EventEmitter<FillBlankData>();
  @Output() duplicate = new EventEmitter<void>();
  @Output() delete = new EventEmitter<void>();

  readonly Copy = Copy;
  readonly Trash2 = Trash2;
  readonly Plus = Plus;
  readonly X = X;
  readonly Check = Check;

  showAnswers: boolean = false;
  answersChecked: boolean = false;

  updateTitle(event: Event): void {
    const target = event.target as HTMLElement;
    const newData = {
      ...this.data,
      title: target.textContent?.trim() || this.data.title
    };
    this.dataChange.emit(newData);
  }

  updateSegmentContent(segmentId: string, event: Event): void {
    const target = event.target as HTMLElement;
    const newContent = target.textContent?.trim() || '';
    
    const newSegments = this.data.segments.map(seg => 
      seg.id === segmentId ? { ...seg, content: newContent } : seg
    );

    this.dataChange.emit({
      ...this.data,
      segments: newSegments
    });
  }

  updateUserAnswer(segmentId: string, event: Event): void {
    const target = event.target as HTMLInputElement;
    const newSegments = this.data.segments.map(seg => 
      seg.id === segmentId ? { ...seg, userAnswer: target.value } : seg
    );

    this.dataChange.emit({
      ...this.data,
      segments: newSegments
    });
  }

  toggleSegmentType(segmentId: string): void {
    const newSegments = this.data.segments.map(seg => {
      if (seg.id === segmentId) {
        return {
          ...seg,
          type: (seg.type === 'text' ? 'blank' : 'text') as 'text' | 'blank',
          userAnswer: undefined,
          isCorrect: undefined
        };
      }
      return seg;
    });

    this.dataChange.emit({
      ...this.data,
      segments: newSegments
    });
  }

  addTextSegment(): void {
    const newSegment: BlankSegment = {
      id: `seg-${Date.now()}`,
      type: 'text',
      content: 'new text'
    };

    this.dataChange.emit({
      ...this.data,
      segments: [...this.data.segments, newSegment]
    });
  }

  addBlankSegment(): void {
    const newSegment: BlankSegment = {
      id: `seg-${Date.now()}`,
      type: 'blank',
      content: 'answer'
    };

    this.dataChange.emit({
      ...this.data,
      segments: [...this.data.segments, newSegment]
    });
  }

  removeSegment(segmentId: string): void {
    if (this.data.segments.length <= 1) return;

    const newSegments = this.data.segments.filter(seg => seg.id !== segmentId);

    this.dataChange.emit({
      ...this.data,
      segments: newSegments
    });
  }

  checkAnswers(): void {
    this.answersChecked = true;

    const newSegments = this.data.segments.map(seg => {
      if (seg.type === 'blank') {
        const userAnswer = (seg.userAnswer || '').trim().toLowerCase();
        const correctAnswer = seg.content.trim().toLowerCase();
        return {
          ...seg,
          isCorrect: userAnswer === correctAnswer
        };
      }
      return seg;
    });

    this.dataChange.emit({
      ...this.data,
      segments: newSegments
    });
  }

  resetAnswers(): void {
    this.answersChecked = false;
    const newSegments = this.data.segments.map(seg => ({
      ...seg,
      userAnswer: undefined,
      isCorrect: undefined
    }));

    this.dataChange.emit({
      ...this.data,
      segments: newSegments
    });
  }

  onDuplicate(): void {
    this.duplicate.emit();
  }

  onDelete(): void {
    this.delete.emit();
  }
}
