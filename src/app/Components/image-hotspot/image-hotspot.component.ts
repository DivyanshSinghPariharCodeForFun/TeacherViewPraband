import { Component, Input, Output, EventEmitter, ElementRef, ViewChild } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { LucideAngularModule, GripVertical, Trash2, Copy, Plus, Upload, Image as ImageIcon, X, Check } from 'lucide-angular';

interface Hotspot {
  id: string;
  x: number;
  y: number;
  isCorrect: boolean;
}

interface HotspotData {
  imageUrl: string;
  question: string;
  hotspots: Hotspot[];
  userClicks: Hotspot[];
}

@Component({
  selector: 'app-image-hotspot',
  standalone: true,
  imports: [CommonModule, FormsModule, LucideAngularModule],
  templateUrl: './image-hotspot.component.html',
  styleUrl: './image-hotspot.component.css'
})
export class ImageHotspotComponent {
  @Input() data: HotspotData = {
    imageUrl: '',
    question: 'Spot the intentional error in the diagram above.',
    hotspots: [],
    userClicks: []
  };
  @Input() isEditMode: boolean = true;
  @Output() dataChange = new EventEmitter<HotspotData>();
  @Output() duplicate = new EventEmitter<void>();
  @Output() delete = new EventEmitter<void>();

  @ViewChild('imageContainer') imageContainer!: ElementRef<HTMLDivElement>;
  @ViewChild('fileInput') fileInput!: ElementRef<HTMLInputElement>;

  readonly GripVertical = GripVertical;
  readonly Trash2 = Trash2;
  readonly Copy = Copy;
  readonly Plus = Plus;
  readonly Upload = Upload;
  readonly ImageIcon = ImageIcon;
  readonly X = X;
  readonly Check = Check;

  showUploadDialog = false;
  uploadUrl = '';

  onImageClick(event: MouseEvent): void {
    if (!this.data.imageUrl) return;

    const container = this.imageContainer.nativeElement;
    const rect = container.getBoundingClientRect();
    const x = ((event.clientX - rect.left) / rect.width) * 100;
    const y = ((event.clientY - rect.top) / rect.height) * 100;

    if (this.isEditMode) {
      this.addHotspot(x, y);
    } else {
      this.addUserClick(x, y);
    }
  }

  addHotspot(x: number, y: number): void {
    const newHotspot: Hotspot = {
      id: `hotspot-${Date.now()}`,
      x: x,
      y: y,
      isCorrect: true
    };

    const newData = {
      ...this.data,
      hotspots: [...this.data.hotspots, newHotspot]
    };
    this.dataChange.emit(newData);
  }

  removeHotspot(hotspotId: string): void {
    const newData = {
      ...this.data,
      hotspots: this.data.hotspots.filter(h => h.id !== hotspotId)
    };
    this.dataChange.emit(newData);
  }

  addUserClick(x: number, y: number): void {
    const newClick: Hotspot = {
      id: `click-${Date.now()}`,
      x: x,
      y: y,
      isCorrect: this.isNearCorrectSpot(x, y)
    };

    const newData = {
      ...this.data,
      userClicks: [...this.data.userClicks, newClick]
    };
    this.dataChange.emit(newData);
  }

  isNearCorrectSpot(x: number, y: number): boolean {
    const threshold = 5;
    return this.data.hotspots.some(hotspot => {
      const distance = Math.sqrt(Math.pow(hotspot.x - x, 2) + Math.pow(hotspot.y - y, 2));
      return distance <= threshold;
    });
  }

  clearUserClicks(): void {
    const newData = {
      ...this.data,
      userClicks: []
    };
    this.dataChange.emit(newData);
  }

  getCorrectClicksCount(): number {
    return this.data.userClicks.filter(c => c.isCorrect).length;
  }

  updateQuestion(event: Event): void {
    const target = event.target as HTMLElement;
    const newQuestion = target.textContent || '';
    const newData = {
      ...this.data,
      question: newQuestion
    };
    this.dataChange.emit(newData);
  }

  openUploadDialog(): void {
    this.showUploadDialog = true;
  }

  closeUploadDialog(): void {
    this.showUploadDialog = false;
    this.uploadUrl = '';
  }

  triggerFileInput(): void {
    this.fileInput.nativeElement.click();
  }

  handleFileUpload(event: Event): void {
    const input = event.target as HTMLInputElement;
    if (input.files && input.files[0]) {
      const file = input.files[0];
      const reader = new FileReader();
      reader.onload = (e) => {
        const newData = {
          ...this.data,
          imageUrl: e.target?.result as string
        };
        this.dataChange.emit(newData);
        this.closeUploadDialog();
      };
      reader.readAsDataURL(file);
    }
  }

  saveImageUrl(): void {
    if (this.uploadUrl.trim()) {
      const newData = {
        ...this.data,
        imageUrl: this.uploadUrl.trim()
      };
      this.dataChange.emit(newData);
      this.closeUploadDialog();
    }
  }

  onDuplicate(): void {
    this.duplicate.emit();
  }

  onDelete(): void {
    this.delete.emit();
  }
}
