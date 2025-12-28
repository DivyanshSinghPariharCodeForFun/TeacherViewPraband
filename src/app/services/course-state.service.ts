import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';
import { isPlatformBrowser } from '@angular/common';
import { PLATFORM_ID, Inject } from '@angular/core';

export interface ActiveLesson {
  courseName: string;
  moduleName: string;
  lessonName: string;
}

@Injectable({
  providedIn: 'root'
})
export class CourseStateService {
  private courseSetupCompleteSubject = new BehaviorSubject<boolean>(false);
  public courseSetupComplete$: Observable<boolean> = this.courseSetupCompleteSubject.asObservable();

  private activeLessonSubject = new BehaviorSubject<ActiveLesson | null>(null);
  public activeLesson$: Observable<ActiveLesson | null> = this.activeLessonSubject.asObservable();

  private courseNameSubject = new BehaviorSubject<string>('Data Structure');
  public courseName$: Observable<string> = this.courseNameSubject.asObservable();

  constructor(@Inject(PLATFORM_ID) private platformId: Object) {
    // Check if course setup is complete on initialization
    this.checkCourseSetup();
    // Load course name from localStorage
    this.loadCourseName();
  }

  private loadCourseName(): void {
    if (!isPlatformBrowser(this.platformId)) {
      return;
    }

    const savedCourseName = localStorage.getItem('course-name');
    if (savedCourseName) {
      this.courseNameSubject.next(savedCourseName);
    }
  }

  updateCourseName(name: string): void {
    this.courseNameSubject.next(name);
    if (isPlatformBrowser(this.platformId)) {
      localStorage.setItem('course-name', name);
    }
  }

  updateActiveLesson(lessonData: ActiveLesson | null): void {
    this.activeLessonSubject.next(lessonData);
  }

  private checkCourseSetup(): void {
    // Only access localStorage in the browser
    if (!isPlatformBrowser(this.platformId)) {
      return;
    }

    const moduleData = localStorage.getItem('course-modules');
    if (moduleData) {
      try {
        const modules = JSON.parse(moduleData);
        // Check if there's at least one module with at least one lesson
        const hasModuleAndLesson = modules.length > 0 && 
                                    modules.some((m: any) => m.lessons && m.lessons.length > 0);
        this.courseSetupCompleteSubject.next(hasModuleAndLesson);
      } catch (e) {
        this.courseSetupCompleteSubject.next(false);
      }
    }
  }

  updateCourseSetupStatus(modules: any[]): void {
    const hasModuleAndLesson = modules.length > 0 && 
                                modules.some(m => m.lessons && m.lessons.length > 0);
    this.courseSetupCompleteSubject.next(hasModuleAndLesson);
  }

  get isCourseSetupComplete(): boolean {
    return this.courseSetupCompleteSubject.value;
  }

  get courseName(): string {
    return this.courseNameSubject.value;
  }
}
