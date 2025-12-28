import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { LucideAngularModule, GripVertical, Trash2, Copy, Plus } from 'lucide-angular';

interface FlipCard {
  id: string;
  question: string;
  answer: string;
}

@Component({
  selector: 'app-flipcard',
  standalone: true,
  imports: [CommonModule, LucideAngularModule],
  templateUrl: './flipcard.component.html',
  styleUrl: './flipcard.component.css'
})
export class FlipcardComponent {

  readonly GripVertical = GripVertical;
  readonly Trash2 = Trash2;
  readonly Copy = Copy;
  readonly Plus = Plus;


  @Input() cards: FlipCard[] = [];
  @Input() isEditMode: boolean = true;


  @Output() cardsChange = new EventEmitter<FlipCard[]>();
  @Output() delete = new EventEmitter<void>();
  @Output() duplicate = new EventEmitter<void>();


  flippedCards: Set<string> = new Set();

  ngOnInit(): void {
    if (this.cards.length === 0 && this.isEditMode) {
      this.addCard();
    }
  }

  toggleFlip(cardId: string): void {
    if (this.flippedCards.has(cardId)) {
      this.flippedCards.delete(cardId);
    } else {
      this.flippedCards.add(cardId);
    }
  }

  isFlipped(cardId: string): boolean {
    return this.flippedCards.has(cardId);
  }

  addCard(): void {
    const newCard: FlipCard = {
      id: `card-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
      question: '',
      answer: ''
    };
    this.cards.push(newCard);
    this.emitChange();
  }

  removeCard(cardId: string): void {
    if (this.cards.length <= 1) {
      alert('You must have at least one card');
      return;
    }
    const confirmed = confirm('Delete this card?');
    if (confirmed) {
      this.cards = this.cards.filter(c => c.id !== cardId);
      this.flippedCards.delete(cardId);
      this.emitChange();
    }
  }

  updateCardQuestion(cardId: string, event: Event): void {
    const target = event.target as HTMLElement;
    const card = this.cards.find(c => c.id === cardId);
    if (card) {
      card.question = target.innerText.trim();
      this.emitChange();
    }
  }

  updateCardAnswer(cardId: string, event: Event): void {
    const target = event.target as HTMLElement;
    const card = this.cards.find(c => c.id === cardId);
    if (card) {
      card.answer = target.innerText.trim();
      this.emitChange();
    }
  }

  emitChange(): void {
    this.cardsChange.emit(this.cards);
  }

  onDelete(): void {
    const confirmed = confirm('Are you sure you want to delete this flipcard set?');
    if (confirmed) {
      this.delete.emit();
    }
  }

  onDuplicate(): void {
    this.duplicate.emit();
  }
}
