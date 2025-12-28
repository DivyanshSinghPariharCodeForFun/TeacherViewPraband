import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { LucideAngularModule, GripVertical, Trash2, Copy, Quote, Plus } from 'lucide-angular';

interface QuoteItem {
  id: string;
  text: string;
  author: string;
  style: 'default' | 'dark' | 'purple' | 'light';
}

@Component({
  selector: 'app-quote-gallery',
  standalone: true,
  imports: [CommonModule, LucideAngularModule],
  templateUrl: './quote-gallery.component.html',
  styleUrl: './quote-gallery.component.css'
})
export class QuoteGalleryComponent {
  readonly GripVertical = GripVertical;
  readonly Trash2 = Trash2;
  readonly Copy = Copy;
  readonly Quote = Quote;
  readonly Plus = Plus;

  @Input() quotes: QuoteItem[] = [];
  @Input() isEditMode: boolean = true;

  @Output() quotesChange = new EventEmitter<QuoteItem[]>();
  @Output() delete = new EventEmitter<void>();
  @Output() duplicate = new EventEmitter<void>();

  ngOnInit(): void {
    if (this.quotes.length === 0 && this.isEditMode) {
      this.addQuote();
    }
  }

  addQuote(): void {
    const styles: Array<'default' | 'dark' | 'purple' | 'light'> = ['default', 'dark', 'purple', 'light'];
    const randomStyle = styles[this.quotes.length % styles.length];
    
    const newQuote: QuoteItem = {
      id: `quote-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
      text: '',
      author: '',
      style: randomStyle
    };
    this.quotes.push(newQuote);
    this.emitChange();
  }

  removeQuote(quoteId: string): void {
    if (this.quotes.length <= 1) {
      alert('You must have at least one quote');
      return;
    }
    const confirmed = confirm('Delete this quote?');
    if (confirmed) {
      this.quotes = this.quotes.filter(q => q.id !== quoteId);
      this.emitChange();
    }
  }

  updateQuoteText(quoteId: string, event: Event): void {
    const target = event.target as HTMLElement;
    const quote = this.quotes.find(q => q.id === quoteId);
    if (quote) {
      quote.text = target.innerText.trim();
      this.emitChange();
    }
  }

  updateQuoteAuthor(quoteId: string, event: Event): void {
    const target = event.target as HTMLElement;
    const quote = this.quotes.find(q => q.id === quoteId);
    if (quote) {
      quote.author = target.innerText.trim();
      this.emitChange();
    }
  }

  cycleStyle(quoteId: string): void {
    const quote = this.quotes.find(q => q.id === quoteId);
    if (quote) {
      const styles: Array<'default' | 'dark' | 'purple' | 'light'> = ['default', 'dark', 'purple', 'light'];
      const currentIndex = styles.indexOf(quote.style);
      const nextIndex = (currentIndex + 1) % styles.length;
      quote.style = styles[nextIndex];
      this.emitChange();
    }
  }

  emitChange(): void {
    this.quotesChange.emit(this.quotes);
  }

  onDelete(): void {
    const confirmed = confirm('Are you sure you want to delete this quote gallery?');
    if (confirmed) {
      this.delete.emit();
    }
  }

  onDuplicate(): void {
    this.duplicate.emit();
  }

  getQuoteClass(style: string): string {
    switch(style) {
      case 'dark':
        return 'quote-dark';
      case 'purple':
        return 'quote-purple';
      case 'light':
        return 'quote-light';
      default:
        return 'quote-default';
    }
  }
}
