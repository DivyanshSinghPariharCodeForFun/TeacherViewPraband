import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { LucideAngularModule, GripVertical, Trash2, Copy, MessageSquare, Plus, X, HelpCircle, BookOpen, Quote } from 'lucide-angular';

interface StoryScreen {
  id: string;
  title: string;
  description: string;
  type: 'question' | 'story' | 'quote';
  options?: { label: string; text: string }[];
  correctAnswer?: string;
  category?: string;
}

@Component({
  selector: 'app-story',
  standalone: true,
  imports: [CommonModule, LucideAngularModule],
  templateUrl: './story.component.html',
  styleUrl: './story.component.css'
})
export class StoryComponent {
  readonly GripVertical = GripVertical;
  readonly Trash2 = Trash2;
  readonly Copy = Copy;
  readonly MessageSquare = MessageSquare;
  readonly Plus = Plus;
  readonly X = X;
  readonly HelpCircle = HelpCircle;
  readonly BookOpen = BookOpen;
  readonly Quote = Quote;

  @Input() screens: StoryScreen[] = [
    {
      id: '1',
      title: 'Which is a Stock Broker?',
      description: 'Maya walks through the bustling street market and wonders about investing in the stock market.',
      type: 'question',
      options: [
        { label: 'A', text: 'Zerodha' },
        { label: 'B', text: 'HDFC Bank' },
        { label: 'C', text: 'Google Pay' }
      ],
      correctAnswer: 'A',
      category: 'Economics 101'
    },
    {
      id: '2',
      title: 'The Journey of Maya',
      description: 'Maya decided to learn more about financial markets. She spent her evenings reading books, watching videos, and talking to experienced investors. Each day brought new insights and understanding.',
      type: 'story',
      category: 'Economics 101'
    },
    {
      id: '3',
      title: '"Success is not final, failure is not fatal"',
      description: 'Winston Churchill reminds us that what matters most is the courage to continue, no matter the outcome.',
      type: 'quote',
      category: 'Economics 101'
    }
  ];

  @Input() courseName: string = 'Course Name';
  @Input() isEditMode: boolean = true;
  @Output() delete = new EventEmitter<void>();
  @Output() duplicate = new EventEmitter<void>();
  @Output() screensChange = new EventEmitter<StoryScreen[]>();

  currentScreenIndex: number = 0;

  get currentScreen(): StoryScreen {
    return this.screens[this.currentScreenIndex] || this.screens[0];
  }

  addNewScreen(): void {
    const newScreen: StoryScreen = {
      id: Date.now().toString(),
      title: 'New Screen Title',
      description: 'Type your description here...',
      type: 'question',
      options: [
        { label: 'A', text: 'Option A' },
        { label: 'B', text: 'Option B' }
      ],
      category: 'Category'
    };
    this.screens.push(newScreen);
    this.currentScreenIndex = this.screens.length - 1;
    this.screensChange.emit(this.screens);
  }

  removeScreen(index: number): void {
    if (this.screens.length > 1) {
      this.screens.splice(index, 1);
      if (this.currentScreenIndex >= this.screens.length) {
        this.currentScreenIndex = this.screens.length - 1;
      }
      this.screensChange.emit(this.screens);
    }
  }

  goToScreen(index: number): void {
    this.currentScreenIndex = index;
  }

  nextScreen(): void {
    if (this.currentScreenIndex < this.screens.length - 1) {
      this.currentScreenIndex++;
    }
  }

  previousScreen(): void {
    if (this.currentScreenIndex > 0) {
      this.currentScreenIndex--;
    }
  }

  updateTitle(event: Event): void {
    const target = event.target as HTMLElement;
    this.currentScreen.title = target.innerText.trim();
    this.screensChange.emit(this.screens);
  }

  updateDescription(event: Event): void {
    const target = event.target as HTMLElement;
    this.currentScreen.description = target.innerText.trim();
    this.screensChange.emit(this.screens);
  }

  updateOption(index: number, event: Event): void {
    const target = event.target as HTMLElement;
    if (this.currentScreen.options && this.currentScreen.options[index]) {
      this.currentScreen.options[index].text = target.innerText.trim();
      this.screensChange.emit(this.screens);
    }
  }

  addOption(): void {
    if (!this.currentScreen.options) {
      this.currentScreen.options = [];
    }
    const labels = ['A', 'B', 'C', 'D', 'E', 'F'];
    const nextLabel = labels[this.currentScreen.options.length] || `${this.currentScreen.options.length + 1}`;
    this.currentScreen.options.push({
      label: nextLabel,
      text: `Option ${nextLabel}`
    });
    this.screensChange.emit(this.screens);
  }

  removeOption(index: number): void {
    if (this.currentScreen.options && this.currentScreen.options.length > 2) {
      this.currentScreen.options.splice(index, 1);
      this.screensChange.emit(this.screens);
    }
  }

  setContentType(type: 'question' | 'story' | 'quote'): void {
    this.currentScreen.type = type;
    this.screensChange.emit(this.screens);
  }

  setCorrectAnswer(label: string): void {
    this.currentScreen.correctAnswer = label;
    this.screensChange.emit(this.screens);
  }

  onDelete(): void {
    this.delete.emit();
  }

  onDuplicate(): void {
    this.duplicate.emit();
  }
}
