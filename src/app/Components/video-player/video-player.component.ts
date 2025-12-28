import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { LucideAngularModule, GripVertical, Trash2, Copy, Video, Upload, Play, Pause, Volume2, VolumeX, Maximize, Settings } from 'lucide-angular';

@Component({
  selector: 'app-video-player',
  standalone: true,
  imports: [CommonModule, LucideAngularModule],
  templateUrl: './video-player.component.html',
  styleUrl: './video-player.component.css'
})
export class VideoPlayerComponent {
  // Icons
  readonly GripVertical = GripVertical;
  readonly Trash2 = Trash2;
  readonly Copy = Copy;
  readonly Video = Video;
  readonly Upload = Upload;
  readonly Play = Play;
  readonly Pause = Pause;
  readonly Volume2 = Volume2;
  readonly VolumeX = VolumeX;
  readonly Maximize = Maximize;
  readonly Settings = Settings;

  @Input() videoUrl: string = '';
  @Input() videoTitle: string = '';
  @Input() isEditMode: boolean = true;


  @Output() videoUrlChange = new EventEmitter<string>();
  @Output() videoTitleChange = new EventEmitter<string>();
  @Output() delete = new EventEmitter<void>();
  @Output() duplicate = new EventEmitter<void>();


  isPlaying: boolean = false;
  isMuted: boolean = false;
  showUploadDialog: boolean = false;

  updateTitle(event: Event): void {
    const target = event.target as HTMLElement;
    const newTitle = target.innerText.trim();
    this.videoTitle = newTitle;
    this.videoTitleChange.emit(newTitle);
  }

  onDelete(): void {
    const confirmed = confirm('Are you sure you want to delete this video?');
    if (confirmed) {
      this.delete.emit();
    }
  }

  onDuplicate(): void {
    this.duplicate.emit();
  }

  openUploadDialog(): void {
    this.showUploadDialog = true;
  }

  closeUploadDialog(): void {
    this.showUploadDialog = false;
  }

  onVideoUrlInput(event: Event): void {
    const input = event.target as HTMLInputElement;
    this.videoUrl = input.value.trim();
  }

  saveVideoUrl(): void {
    this.videoUrlChange.emit(this.videoUrl);
    this.closeUploadDialog();
  }

  handleFileUpload(event: Event): void {
    const input = event.target as HTMLInputElement;
    if (input.files && input.files[0]) {
      const file = input.files[0];
      // Create object URL for preview
      this.videoUrl = URL.createObjectURL(file);
      this.videoUrlChange.emit(this.videoUrl);
      this.closeUploadDialog();
    }
  }

  togglePlay(): void {
    this.isPlaying = !this.isPlaying;
  }

  toggleMute(): void {
    this.isMuted = !this.isMuted;
  }
}
