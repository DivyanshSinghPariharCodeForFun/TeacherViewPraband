import { Component, Inject, PLATFORM_ID } from '@angular/core';
import { CommonModule, isPlatformBrowser } from '@angular/common';
import { LucideAngularModule, GripVertical, Check, ChevronDown, ChevronUp, Plus, Link2, ChevronLeft, ChevronRight, Trash2, Copy } from 'lucide-angular';
import { CourseStateService } from '../services/course-state.service';

interface Lesson {
  id: string;
  title: string;
  type: 'video' | 'assignment';
  duration?: string;
  questions?: number;
  completed: boolean;
  isActive?: boolean;
}

interface Module {
  id: string;
  title: string;
  lessons: Lesson[];
  expanded: boolean;
}

@Component({
  selector: 'app-module-and-lesson',
  standalone: true,
  imports: [CommonModule, LucideAngularModule],
  templateUrl: './module-and-lesson.component.html',
  styleUrl: './module-and-lesson.component.css'
})
export class ModuleAndLessonComponent {
  isCollapsed = false;
  showSaveIndicator = false;
  editMode = true; // Teachers always in edit mode

  readonly GripVertical = GripVertical;
  readonly Check = Check;
  readonly ChevronDown = ChevronDown;
  readonly ChevronUp = ChevronUp;
  readonly Plus = Plus;
  readonly Link2 = Link2;
  readonly ChevronLeft = ChevronLeft;
  readonly ChevronRight = ChevronRight;
  readonly Trash2 = Trash2;
  readonly Copy = Copy;

  modules: Module[] = []; // Empty by default - teachers start with blank slate

  constructor(
    private courseStateService: CourseStateService,
    @Inject(PLATFORM_ID) private platformId: Object
  ) {}

  ngOnInit(): void {
    // Load saved data if it exists
    this.loadFromLocalStorage();
    // Update course state on initialization
    this.courseStateService.updateCourseSetupStatus(this.modules);
    
    // Initialize active lesson if there's at least one lesson
    this.initializeActiveLesson();
  }

  private initializeActiveLesson(): void {
    // Find the currently active lesson or set the first lesson as active
    let activeLessonFound = false;
    let firstLesson: { module: Module; lesson: Lesson } | null = null;

    for (const module of this.modules) {
      for (const lesson of module.lessons) {
        // Store the first lesson we encounter
        if (!firstLesson) {
          firstLesson = { module, lesson };
        }
        
        // Check if this lesson is already marked as active
        if (lesson.isActive) {
          activeLessonFound = true;
          this.courseStateService.updateActiveLesson({
            courseName: this.courseStateService.courseName,
            moduleName: module.title,
            lessonName: lesson.title
          });
          break;
        }
      }
      if (activeLessonFound) break;
    }

    // If no active lesson found but we have lessons, activate the first one
    if (!activeLessonFound && firstLesson) {
      firstLesson.lesson.isActive = true;
      this.courseStateService.updateActiveLesson({
        courseName: this.courseStateService.courseName,
        moduleName: firstLesson.module.title,
        lessonName: firstLesson.lesson.title
      });
      this.saveToLocalStorage();
    }
  }

  toggleSidebar(): void {
    this.isCollapsed = !this.isCollapsed;
  }

  toggleModule(moduleId: string): void {
    const module = this.modules.find(m => m.id === moduleId);
    if (module) {
      module.expanded = !module.expanded;
      this.saveToLocalStorage();
    }
  }

  setActiveLesson(lessonId: string): void {
    let activeModule: Module | undefined;
    let activeLesson: Lesson | undefined;

    this.modules.forEach(module => {
      module.lessons.forEach(lesson => {
        const isActive = lesson.id === lessonId;
        lesson.isActive = isActive;
        if (isActive) {
          activeModule = module;
          activeLesson = lesson;
        }
      });
    });

    // Update the course state service with active lesson info
    if (activeModule && activeLesson) {
      this.courseStateService.updateActiveLesson({
        courseName: this.courseStateService.courseName,
        moduleName: activeModule.title,
        lessonName: activeLesson.title
      });

      // Load lesson-specific content if available
      if (isPlatformBrowser(this.platformId)) {
        const allLessonsContent = localStorage.getItem('all-lessons-content');
        if (allLessonsContent) {
          try {
            const lessonsData = JSON.parse(allLessonsContent);
            if (lessonsData[lessonId]) {
              localStorage.setItem('hero-section-data', JSON.stringify(lessonsData[lessonId]));
              
              // Trigger a reload to show the new content
              window.location.reload();
            }
          } catch (error) {
            console.error('Error loading lesson content:', error);
          }
        }
      }
    }

    this.saveToLocalStorage();
  }

  updateModuleTitle(event: Event, moduleId: string): void {
    const target = event.target as HTMLElement;
    const module = this.modules.find(m => m.id === moduleId);
    if (module) {
      module.title = target.innerText.trim();
      this.saveToLocalStorage();
    }
  }

  updateLessonTitle(event: Event, moduleId: string, lessonId: string): void {
    const target = event.target as HTMLElement;
    const module = this.modules.find(m => m.id === moduleId);
    if (module) {
      const lesson = module.lessons.find(l => l.id === lessonId);
      if (lesson) {
        lesson.title = target.innerText.trim();
        this.saveToLocalStorage();
      }
    }
  }

  updateLessonDuration(event: Event, moduleId: string, lessonId: string): void {
    const target = event.target as HTMLElement;
    const module = this.modules.find(m => m.id === moduleId);
    if (module) {
      const lesson = module.lessons.find(l => l.id === lessonId);
      if (lesson) {
        lesson.duration = target.innerText.trim();
        this.saveToLocalStorage();
      }
    }
  }

  updateLessonQuestions(event: Event, moduleId: string, lessonId: string): void {
    const target = event.target as HTMLElement;
    const module = this.modules.find(m => m.id === moduleId);
    if (module) {
      const lesson = module.lessons.find(l => l.id === lessonId);
      if (lesson) {
        const questions = parseInt(target.innerText.trim(), 10);
        if (!isNaN(questions)) {
          lesson.questions = questions;
          this.saveToLocalStorage();
        }
      }
    }
  }

  addModule(): void {
    const newModuleNumber = this.modules.length + 1;
    const newModule: Module = {
      id: Date.now().toString(),
      title: `${newModuleNumber}. New Module`,
      expanded: true,
      lessons: []
    };
    this.modules.push(newModule);
    this.saveToLocalStorage();
    this.showSaveNotification();
  }

  deleteModule(moduleId: string, event: Event): void {
    event.stopPropagation();
    const confirmed = confirm('Are you sure you want to delete this module and all its lessons?');
    if (confirmed) {
      this.modules = this.modules.filter(m => m.id !== moduleId);
      this.renumberModules();
      this.saveToLocalStorage();
      this.showSaveNotification();
    }
  }

  duplicateModule(moduleId: string, event: Event): void {
    event.stopPropagation();
    const module = this.modules.find(m => m.id === moduleId);
    if (module) {
      const duplicatedModule: Module = {
        id: Date.now().toString(),
        title: module.title + ' (Copy)',
        expanded: false,
        lessons: module.lessons.map(lesson => ({
          ...lesson,
          id: `${Date.now()}-${Math.random()}`,
          isActive: false
        }))
      };
      const moduleIndex = this.modules.findIndex(m => m.id === moduleId);
      this.modules.splice(moduleIndex + 1, 0, duplicatedModule);
      this.renumberModules();
      this.saveToLocalStorage();
      this.showSaveNotification();
    }
  }

  addLesson(moduleId: string): void {
    const module = this.modules.find(m => m.id === moduleId);
    if (module) {
      const newLesson: Lesson = {
        id: `${moduleId}-${Date.now()}`,
        title: 'New Lesson',
        type: 'video',
        duration: '10min',
        completed: false
      };
      module.lessons.push(newLesson);
      this.saveToLocalStorage();
      this.showSaveNotification();
    }
  }

  deleteLesson(moduleId: string, lessonId: string, event: Event): void {
    event.stopPropagation();
    const confirmed = confirm('Are you sure you want to delete this lesson?');
    if (confirmed) {
      const module = this.modules.find(m => m.id === moduleId);
      if (module) {
        module.lessons = module.lessons.filter(l => l.id !== lessonId);
        this.saveToLocalStorage();
        this.showSaveNotification();
      }
    }
  }

  duplicateLesson(moduleId: string, lessonId: string, event: Event): void {
    event.stopPropagation();
    const module = this.modules.find(m => m.id === moduleId);
    if (module) {
      const lesson = module.lessons.find(l => l.id === lessonId);
      if (lesson) {
        const duplicatedLesson: Lesson = {
          ...lesson,
          id: `${moduleId}-${Date.now()}`,
          title: lesson.title + ' (Copy)',
          isActive: false
        };
        const lessonIndex = module.lessons.findIndex(l => l.id === lessonId);
        module.lessons.splice(lessonIndex + 1, 0, duplicatedLesson);
        this.saveToLocalStorage();
        this.showSaveNotification();
      }
    }
  }

  toggleLessonCompletion(moduleId: string, lessonId: string, event: Event): void {
    event.stopPropagation();
    const module = this.modules.find(m => m.id === moduleId);
    if (module) {
      const lesson = module.lessons.find(l => l.id === lessonId);
      if (lesson) {
        lesson.completed = !lesson.completed;
        this.saveToLocalStorage();
      }
    }
  }

  private renumberModules(): void {
    this.modules.forEach((module, index) => {
      const currentNumber = index + 1;
      // Extract title without number
      const titleWithoutNumber = module.title.replace(/^\d+\.\s*/, '');
      module.title = `${currentNumber}. ${titleWithoutNumber}`;
    });
  }

  private saveToLocalStorage(): void {
    if (isPlatformBrowser(this.platformId)) {
      localStorage.setItem('course-modules', JSON.stringify(this.modules));
    }
    // Notify the course state service
    this.courseStateService.updateCourseSetupStatus(this.modules);
  }

  private loadFromLocalStorage(): void {
    if (isPlatformBrowser(this.platformId)) {
      const saved = localStorage.getItem('course-modules');
      if (saved) {
        this.modules = JSON.parse(saved);
      }
    }
  }

  private showSaveNotification(): void {
    this.showSaveIndicator = true;
    setTimeout(() => {
      this.showSaveIndicator = false;
    }, 2000);
  }
}
