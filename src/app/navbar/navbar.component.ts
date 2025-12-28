import { Component, OnInit, OnDestroy } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CommonModule } from '@angular/common';
import { LucideAngularModule, Smartphone, Monitor, Eye, ChevronRight, Settings, Plus } from 'lucide-angular';
import { CourseStateService, ActiveLesson } from '../services/course-state.service';
import { Subscription } from 'rxjs';

interface Breadcrumb {
  label: string;
  route: string;
  isActive?: boolean;
  isEditable?: boolean;
}

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [CommonModule, RouterLink, LucideAngularModule],
  templateUrl: './navbar.component.html',
  styleUrl: './navbar.component.css'
})
export class NavbarComponent implements OnInit, OnDestroy {
  userName = 'U';
  appTitle = 'Prabandh';
  draftStatus = 'Draft';
  editMode = true;
  
  readonly Smartphone = Smartphone;
  readonly Monitor = Monitor;
  readonly Eye = Eye;
  readonly ChevronRight = ChevronRight;
  readonly Settings = Settings;
  readonly Plus = Plus;
  
  breadcrumbs: Breadcrumb[] = [];
  private activeLessonSubscription?: Subscription;

  constructor(private courseStateService: CourseStateService) {}

  ngOnInit(): void {
    // Initialize with just course name
    this.breadcrumbs = [
      {
        label: this.courseStateService.courseName,
        route: '/course',
        isActive: true,
        isEditable: false
      }
    ];

    // Subscribe to active lesson changes
    this.activeLessonSubscription = this.courseStateService.activeLesson$.subscribe(
      (activeLesson: ActiveLesson | null) => {
        if (activeLesson) {
          this.updateBreadcrumbs(activeLesson);
        }
      }
    );
  }

  ngOnDestroy(): void {
    if (this.activeLessonSubscription) {
      this.activeLessonSubscription.unsubscribe();
    }
  }

  private updateBreadcrumbs(activeLesson: ActiveLesson): void {
    this.breadcrumbs = [
      {
        label: activeLesson.courseName,
        route: '/course',
        isActive: false,
        isEditable: false
      },
      {
        label: activeLesson.moduleName,
        route: '/module',
        isActive: false,
        isEditable: false
      },
      {
        label: activeLesson.lessonName,
        route: '/lesson',
        isActive: true,
        isEditable: false
      }
    ];
  }

  previewLesson(): void {
    console.log('Preview lesson clicked');
    // Implement preview logic
  }

  publishChanges(): void {
    const confirmed = confirm('Are you sure you want to publish these changes?');
    if (confirmed) {
      console.log('Publishing changes...');
      this.draftStatus = 'Published';
      // Implement publish logic
    }
  }

  openSettings(): void {
    console.log('Settings opened');
    // Implement settings modal/page
  }
}
