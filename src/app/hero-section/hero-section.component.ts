import { Component, ViewChild, ElementRef, HostListener, Inject, PLATFORM_ID } from '@angular/core';
import { CommonModule, isPlatformBrowser } from '@angular/common';
import { LucideAngularModule, Clock, User, Video, Pencil, Lock, Check, Upload, Copy, Trash2, Plus, Type, Code, HelpCircle, AlignLeft, Layers, Quote, Grid3x3, ListOrdered, MapPin, BarChart3, PenLine, MessageSquareQuote } from 'lucide-angular';
import { HeroTitleComponent } from '../Components/hero-title/hero-title.component';
import { TextContentComponent } from '../Components/text-content/text-content.component';
import { VideoPlayerComponent } from '../Components/video-player/video-player.component';
import { FlipcardComponent } from '../Components/flipcard/flipcard.component';
import { VerticalExpansionComponent } from '../Components/vertical-expansion/vertical-expansion.component';
import { QuoteGalleryComponent } from '../Components/quote-gallery/quote-gallery.component';
import { CategorizationComponent } from '../Components/categorization/categorization.component';
import { ReorderStepsComponent } from '../Components/reorder-steps/reorder-steps.component';
import { ImageHotspotComponent } from '../Components/image-hotspot/image-hotspot.component';
import { BarGraphComponent } from '../Components/bar-graph/bar-graph.component';
import { FillBlankComponent } from '../Components/fill-blank/fill-blank.component';
import { DecisionPointComponent } from '../Components/decision-point/decision-point.component';
import { StoryComponent } from '../Components/story/story.component';
import { CodeSnippetComponent } from '../Components/code-snippet/code-snippet.component';
import { CourseStateService } from '../services/course-state.service';

interface ContentComponent {
  id: string;
  type: 'heading' | 'paragraph' | 'video' | 'code' | 'quiz' | 'flipcard' | 'expansion' | 'quote' | 'categorization' | 'reorder' | 'hotspot' | 'bargraph' | 'fillblank' | 'decision' | 'story';
  content: string;
  data?: any;
}

@Component({
  selector: 'app-hero-section',
  standalone: true,
  imports: [CommonModule, LucideAngularModule, HeroTitleComponent, TextContentComponent, VideoPlayerComponent, FlipcardComponent, VerticalExpansionComponent, QuoteGalleryComponent, CategorizationComponent, ReorderStepsComponent, ImageHotspotComponent, BarGraphComponent, FillBlankComponent, DecisionPointComponent, StoryComponent, CodeSnippetComponent],
  templateUrl: './hero-section.component.html',
  styleUrl: './hero-section.component.css'
})
export class HeroSectionComponent {
  @ViewChild('videoInput') videoInput!: ElementRef<HTMLInputElement>;

  isCourseSetupComplete = false;

  readonly Clock = Clock;
  readonly User = User;
  readonly Video = Video;
  readonly Pencil = Pencil;
  readonly Lock = Lock;
  readonly Check = Check;
  readonly Upload = Upload;
  readonly Copy = Copy;
  readonly Trash2 = Trash2;
  readonly Plus = Plus;
  readonly Type = Type;
  readonly Code = Code;
  readonly HelpCircle = HelpCircle;
  readonly AlignLeft = AlignLeft;
  readonly Layers = Layers;
  readonly Quote = Quote;
  readonly Grid3x3 = Grid3x3;
  readonly ListOrdered = ListOrdered;
  readonly MapPin = MapPin;
  readonly BarChart3 = BarChart3;
  readonly PenLine = PenLine;
  readonly MessageSquareQuote = MessageSquareQuote;

  isEditMode = true;
  showSaveIndicator = false;
  private saveTimeout: any;

  lessonTitle = 'Enter Lesson Title';
  lessonDuration = '25 mins';
  authorName = 'Divyansh Singh';
  sectionTitle = '';
  sectionDescription = '';
  videoUrl: string | null = null;

  components: ContentComponent[] = [];
  showComponentMenu = false;

  constructor(
    private courseStateService: CourseStateService,
    @Inject(PLATFORM_ID) private platformId: Object
  ) {}

  ngOnInit(): void {
    // Subscribe to course setup status
    this.courseStateService.courseSetupComplete$.subscribe(isComplete => {
      this.isCourseSetupComplete = isComplete;
    });
    
    // Load saved data if it exists
    this.loadSavedData();
  }

  loadSavedData(): void {
    if (!isPlatformBrowser(this.platformId)) {
      return; // Skip localStorage access during SSR
    }
    
    const saved = localStorage.getItem('hero-section-data');
    if (saved) {
      try {
        const data = JSON.parse(saved);
        this.lessonTitle = data.lessonTitle || this.lessonTitle;
        this.lessonDuration = data.lessonDuration || this.lessonDuration;
        this.authorName = data.authorName || this.authorName;
        this.sectionTitle = data.sectionTitle || this.sectionTitle;
        this.sectionDescription = data.sectionDescription || this.sectionDescription;
        this.videoUrl = data.videoUrl || this.videoUrl;
        this.components = data.components || this.components;
      } catch (e) {
        console.error('Error loading saved data:', e);
      }
    }
  }

  populateMergeSortContent(): void {
    if (!isPlatformBrowser(this.platformId)) {
      return; // Skip localStorage access during SSR
    }
    
    // Create comprehensive course structure with multiple modules and lessons
    const courseModules = [
      {
        id: 'module-1',
        title: '1. Data Structure Sorting',
        expanded: true,
        lessons: [
          { id: 'lesson-1', title: 'Merge Sort', type: 'video' as const, duration: '25min', completed: false, isActive: true },
          { id: 'lesson-2', title: 'Quick Sort', type: 'video' as const, duration: '20min', completed: false, isActive: false },
          { id: 'lesson-3', title: 'Heap Sort', type: 'video' as const, duration: '18min', completed: false, isActive: false }
        ]
      },
      {
        id: 'module-2',
        title: '2. Binary Search Tree',
        expanded: false,
        lessons: [
          { id: 'lesson-4', title: 'BST Introduction', type: 'video' as const, duration: '15min', completed: false, isActive: false },
          { id: 'lesson-5', title: 'BST Operations', type: 'video' as const, duration: '22min', completed: false, isActive: false },
          { id: 'lesson-6', title: 'BST Traversal', type: 'video' as const, duration: '18min', completed: false, isActive: false }
        ]
      },
      {
        id: 'module-3',
        title: '3. Linked List',
        expanded: false,
        lessons: [
          { id: 'lesson-7', title: 'Singly Linked List', type: 'video' as const, duration: '12min', completed: false, isActive: false },
          { id: 'lesson-8', title: 'Doubly Linked List', type: 'video' as const, duration: '16min', completed: false, isActive: false }
        ]
      }
    ];
    
    // Save modules to localStorage
    localStorage.setItem('course-modules', JSON.stringify(courseModules));
    
    // Create content for ALL lessons
    const allLessonsContent: any = {
      'lesson-1': this.getMergeSortContent(),
      'lesson-2': this.getQuickSortContent(),
      'lesson-3': this.getHeapSortContent(),
      'lesson-4': this.getBSTIntroContent(),
      'lesson-5': this.getBSTOperationsContent(),
      'lesson-6': this.getBSTTraversalContent(),
      'lesson-7': this.getSinglyLinkedListContent(),
      'lesson-8': this.getDoublyLinkedListContent()
    };
    
    // Save all lesson contents
    localStorage.setItem('all-lessons-content', JSON.stringify(allLessonsContent));
    
    // Load the current lesson (Merge Sort)
    const currentLessonData = allLessonsContent['lesson-1'];
    this.lessonTitle = currentLessonData.lessonTitle;
    this.lessonDuration = currentLessonData.lessonDuration;
    this.authorName = currentLessonData.authorName;
    this.components = currentLessonData.components;
    
    this.saveChanges();
    
    // Reload the page to show the new structure
    window.location.reload();
  }

  getMergeSortContent(): any {
    return {
      lessonTitle: "Merge Sort Algorithm",
      lessonDuration: "25 mins",
      authorName: "Divyansh Singh",
      components: [
        { id: "comp-1", type: "heading", content: "What is Merge Sort?", data: undefined },
        { id: "comp-2", type: "paragraph", content: "Merge Sort is a divide-and-conquer algorithm that divides the input array into two halves, recursively sorts them, and then merges the two sorted halves. It guarantees O(n log n) time complexity.", data: undefined },
        { id: "comp-3", type: "code", content: "", data: { title: "MERGE SORT IMPLEMENTATION", language: "JavaScript", code: "function mergeSort(arr) {\n  if (arr.length <= 1) return arr;\n  const mid = Math.floor(arr.length / 2);\n  const left = arr.slice(0, mid);\n  const right = arr.slice(mid);\n  return merge(mergeSort(left), mergeSort(right));\n}\n\nfunction merge(left, right) {\n  let result = [], i = 0, j = 0;\n  while (i < left.length && j < right.length) {\n    result.push(left[i] <= right[j] ? left[i++] : right[j++]);\n  }\n  return result.concat(left.slice(i)).concat(right.slice(j));\n}" }},
        { id: "comp-4", type: "flipcard", content: "", data: { cards: [{ id: "card-1", front: "Time Complexity?", back: "O(n log n)" }, { id: "card-2", front: "Space Complexity?", back: "O(n)" }, { id: "card-3", front: "Stable?", back: "Yes!" }] }},
        { id: "comp-5", type: "bargraph", content: "", data: { title: "ALGORITHM COMPARISON", yAxisLabel: "TIME", xAxisLabel: "ALGORITHMS", bars: [{ id: "bar-1", label: "BUBBLE", value: 100, color: "#ef4444" }, { id: "bar-2", label: "MERGE", value: 40, color: "#10b981" }], maxValue: 100 }},
        { id: "comp-6", type: "quote", content: "", data: { quotes: [{ id: "quote-1", text: "Divide and conquer is the key to efficient sorting.", author: "CS Principle", bgColor: "indigo" }] }}
      ]
    };
  }

  getQuickSortContent(): any {
    return {
      lessonTitle: "Quick Sort Algorithm",
      lessonDuration: "20 mins",
      authorName: "Divyansh Singh",
      components: [
        { id: "comp-1", type: "heading", content: "Understanding Quick Sort", data: undefined },
        { id: "comp-2", type: "paragraph", content: "Quick Sort is a highly efficient sorting algorithm that uses a divide-and-conquer strategy. It picks an element as a pivot and partitions the array around it.", data: undefined },
        { id: "comp-3", type: "code", content: "", data: { title: "QUICK SORT IMPLEMENTATION", language: "JavaScript", code: "function quickSort(arr, low = 0, high = arr.length - 1) {\n  if (low < high) {\n    const pi = partition(arr, low, high);\n    quickSort(arr, low, pi - 1);\n    quickSort(arr, pi + 1, high);\n  }\n  return arr;\n}\n\nfunction partition(arr, low, high) {\n  const pivot = arr[high];\n  let i = low - 1;\n  for (let j = low; j < high; j++) {\n    if (arr[j] < pivot) {\n      i++;\n      [arr[i], arr[j]] = [arr[j], arr[i]];\n    }\n  }\n  [arr[i + 1], arr[high]] = [arr[high], arr[i + 1]];\n  return i + 1;\n}" }},
        { id: "comp-4", type: "flipcard", content: "", data: { cards: [{ id: "card-1", front: "Average Time?", back: "O(n log n)" }, { id: "card-2", front: "Worst Case?", back: "O(n²)" }, { id: "card-3", front: "In-place?", back: "Yes!" }] }},
        { id: "comp-5", type: "decision", content: "", data: { title: "When to use Quick Sort?", description: "Choose the right scenario", options: [{ id: "opt-1", title: "When space is limited", description: "Quick Sort is in-place with O(1) space" }, { id: "opt-2", title: "For average case performance", description: "Usually faster than Merge Sort in practice" }] }},
        { id: "comp-6", type: "paragraph", content: "Quick Sort is one of the fastest sorting algorithms in practice, despite its O(n²) worst case. Its in-place nature and cache efficiency make it a popular choice.", data: undefined }
      ]
    };
  }

  getHeapSortContent(): any {
    return {
      lessonTitle: "Heap Sort Algorithm",
      lessonDuration: "18 mins",
      authorName: "Divyansh Singh",
      components: [
        { id: "comp-1", type: "heading", content: "Introduction to Heap Sort", data: undefined },
        { id: "comp-2", type: "paragraph", content: "Heap Sort uses a binary heap data structure to sort elements. It builds a max heap from the array and repeatedly extracts the maximum element.", data: undefined },
        { id: "comp-3", type: "code", content: "", data: { title: "HEAP SORT IMPLEMENTATION", language: "JavaScript", code: "function heapSort(arr) {\n  const n = arr.length;\n  for (let i = Math.floor(n / 2) - 1; i >= 0; i--) {\n    heapify(arr, n, i);\n  }\n  for (let i = n - 1; i > 0; i--) {\n    [arr[0], arr[i]] = [arr[i], arr[0]];\n    heapify(arr, i, 0);\n  }\n  return arr;\n}\n\nfunction heapify(arr, n, i) {\n  let largest = i;\n  const left = 2 * i + 1;\n  const right = 2 * i + 2;\n  if (left < n && arr[left] > arr[largest]) largest = left;\n  if (right < n && arr[right] > arr[largest]) largest = right;\n  if (largest !== i) {\n    [arr[i], arr[largest]] = [arr[largest], arr[i]];\n    heapify(arr, n, largest);\n  }\n}" }},
        { id: "comp-4", type: "expansion", content: "", data: { sections: [{ id: "exp-1", title: "Guaranteed O(n log n)", content: "Always performs in O(n log n) time", expanded: false }, { id: "exp-2", title: "In-place Sorting", content: "Requires only O(1) extra space", expanded: false }, { id: "exp-3", title: "Not Stable", content: "Does not maintain relative order", expanded: false }] }},
        { id: "comp-5", type: "reorder", content: "", data: { title: "HEAP SORT STEPS", steps: [{ id: "step-1", text: "Build max heap", order: 1 }, { id: "step-2", text: "Swap root with last element", order: 2 }, { id: "step-3", text: "Reduce heap size", order: 3 }, { id: "step-4", text: "Heapify root", order: 4 }, { id: "step-5", text: "Repeat until sorted", order: 5 }] }},
        { id: "comp-6", type: "paragraph", content: "Heap Sort combines the better attributes of merge sort and insertion sort, achieving O(n log n) time with O(1) space complexity.", data: undefined }
      ]
    };
  }

  getBSTIntroContent(): any {
    return {
      lessonTitle: "Binary Search Tree Introduction",
      lessonDuration: "15 mins",
      authorName: "Divyansh Singh",
      components: [
        { id: "comp-1", type: "heading", content: "What is a Binary Search Tree?", data: undefined },
        { id: "comp-2", type: "paragraph", content: "A Binary Search Tree (BST) is a binary tree where each node has at most two children, and for each node, all elements in the left subtree are less than the node, and all elements in the right subtree are greater.", data: undefined },
        { id: "comp-3", type: "code", content: "", data: { title: "BST NODE STRUCTURE", language: "JavaScript", code: "class Node {\n  constructor(value) {\n    this.value = value;\n    this.left = null;\n    this.right = null;\n  }\n}\n\nclass BST {\n  constructor() {\n    this.root = null;\n  }\n  \n  insert(value) {\n    const newNode = new Node(value);\n    if (!this.root) {\n      this.root = newNode;\n      return this;\n    }\n    let current = this.root;\n    while (true) {\n      if (value < current.value) {\n        if (!current.left) {\n          current.left = newNode;\n          return this;\n        }\n        current = current.left;\n      } else {\n        if (!current.right) {\n          current.right = newNode;\n          return this;\n        }\n        current = current.right;\n      }\n    }\n  }\n}" }},
        { id: "comp-4", type: "flipcard", content: "", data: { cards: [{ id: "card-1", front: "Search Time?", back: "O(log n) average, O(n) worst" }, { id: "card-2", front: "Insert Time?", back: "O(log n) average" }, { id: "card-3", front: "Ordered?", back: "Yes, in-order traversal" }] }},
        { id: "comp-5", type: "categorization", content: "", data: { availableItems: [{ id: "item-1", text: "Fast Search" }, { id: "item-2", text: "Dynamic Size" }, { id: "item-3", text: "Can Degrade" }, { id: "item-4", text: "Sorted Output" }], categories: [{ id: "cat-1", title: "ADVANTAGES", items: [] }, { id: "cat-2", title: "CONSIDERATIONS", items: [] }] }},
        { id: "comp-6", type: "paragraph", content: "BSTs provide efficient searching, insertion, and deletion operations, making them fundamental to many algorithms and data structures.", data: undefined }
      ]
    };
  }

  getBSTOperationsContent(): any {
    return {
      lessonTitle: "BST Operations",
      lessonDuration: "22 mins",
      authorName: "Divyansh Singh",
      components: [
        { id: "comp-1", type: "heading", content: "Core BST Operations", data: undefined },
        { id: "comp-2", type: "paragraph", content: "Binary Search Trees support three primary operations: insertion, deletion, and search. Each operation leverages the BST property for efficiency.", data: undefined },
        { id: "comp-3", type: "code", content: "", data: { title: "BST SEARCH OPERATION", language: "JavaScript", code: "search(value) {\n  let current = this.root;\n  while (current) {\n    if (value === current.value) return current;\n    current = value < current.value ? current.left : current.right;\n  }\n  return null;\n}\n\ndelete(value) {\n  this.root = this.deleteNode(this.root, value);\n}\n\ndeleteNode(node, value) {\n  if (!node) return null;\n  if (value < node.value) {\n    node.left = this.deleteNode(node.left, value);\n  } else if (value > node.value) {\n    node.right = this.deleteNode(node.right, value);\n  } else {\n    if (!node.left) return node.right;\n    if (!node.right) return node.left;\n    let minRight = this.findMin(node.right);\n    node.value = minRight.value;\n    node.right = this.deleteNode(node.right, minRight.value);\n  }\n  return node;\n}" }},
        { id: "comp-4", type: "story", content: "", data: { currentScreen: 0, screens: [{ id: "screen-1", title: "Searching in BST", description: "Start at root, compare values", contentType: "text" }, { id: "screen-2", title: "Go Left or Right", description: "Navigate based on comparison", contentType: "text" }, { id: "screen-3", title: "Found or Not Found", description: "Reach target or null", contentType: "text" }] }},
        { id: "comp-5", type: "fillblank", content: "", data: { title: "BST OPERATIONS", segments: [{ id: "seg-1", type: "text", content: "BST search takes" }, { id: "seg-2", type: "blank", content: "O(log n)" }, { id: "seg-3", type: "text", content: "time on average. Deletion involves finding the" }, { id: "seg-4", type: "blank", content: "successor" }, { id: "seg-5", type: "text", content: "or predecessor." }] }},
        { id: "comp-6", type: "paragraph", content: "Mastering BST operations is crucial for understanding more complex tree structures and algorithms.", data: undefined }
      ]
    };
  }

  getBSTTraversalContent(): any {
    return {
      lessonTitle: "BST Traversal Methods",
      lessonDuration: "18 mins",
      authorName: "Divyansh Singh",
      components: [
        { id: "comp-1", type: "heading", content: "Tree Traversal Techniques", data: undefined },
        { id: "comp-2", type: "paragraph", content: "There are three main ways to traverse a binary tree: in-order (left-root-right), pre-order (root-left-right), and post-order (left-right-root).", data: undefined },
        { id: "comp-3", type: "code", content: "", data: { title: "TRAVERSAL METHODS", language: "JavaScript", code: "inOrder(node = this.root, result = []) {\n  if (node) {\n    this.inOrder(node.left, result);\n    result.push(node.value);\n    this.inOrder(node.right, result);\n  }\n  return result;\n}\n\npreOrder(node = this.root, result = []) {\n  if (node) {\n    result.push(node.value);\n    this.preOrder(node.left, result);\n    this.preOrder(node.right, result);\n  }\n  return result;\n}\n\npostOrder(node = this.root, result = []) {\n  if (node) {\n    this.postOrder(node.left, result);\n    this.postOrder(node.right, result);\n    result.push(node.value);\n  }\n  return result;\n}" }},
        { id: "comp-4", type: "reorder", content: "", data: { title: "IN-ORDER TRAVERSAL", steps: [{ id: "step-1", text: "Visit left subtree", order: 1 }, { id: "step-2", text: "Visit root node", order: 2 }, { id: "step-3", text: "Visit right subtree", order: 3 }] }},
        { id: "comp-5", type: "expansion", content: "", data: { sections: [{ id: "exp-1", title: "In-Order", content: "Produces sorted sequence", expanded: false }, { id: "exp-2", title: "Pre-Order", content: "Useful for tree copying", expanded: false }, { id: "exp-3", title: "Post-Order", content: "Used for tree deletion", expanded: false }] }},
        { id: "comp-6", type: "paragraph", content: "Understanding tree traversal is essential for many tree-based algorithms and operations.", data: undefined }
      ]
    };
  }

  getSinglyLinkedListContent(): any {
    return {
      lessonTitle: "Singly Linked List",
      lessonDuration: "12 mins",
      authorName: "Divyansh Singh",
      components: [
        { id: "comp-1", type: "heading", content: "Understanding Singly Linked Lists", data: undefined },
        { id: "comp-2", type: "paragraph", content: "A Singly Linked List is a linear data structure where each element (node) contains data and a reference to the next node in the sequence.", data: undefined },
        { id: "comp-3", type: "code", content: "", data: { title: "LINKED LIST IMPLEMENTATION", language: "JavaScript", code: "class Node {\n  constructor(data) {\n    this.data = data;\n    this.next = null;\n  }\n}\n\nclass LinkedList {\n  constructor() {\n    this.head = null;\n    this.size = 0;\n  }\n  \n  append(data) {\n    const newNode = new Node(data);\n    if (!this.head) {\n      this.head = newNode;\n    } else {\n      let current = this.head;\n      while (current.next) {\n        current = current.next;\n      }\n      current.next = newNode;\n    }\n    this.size++;\n  }\n  \n  prepend(data) {\n    const newNode = new Node(data);\n    newNode.next = this.head;\n    this.head = newNode;\n    this.size++;\n  }\n}" }},
        { id: "comp-4", type: "flipcard", content: "", data: { cards: [{ id: "card-1", front: "Access Time?", back: "O(n)" }, { id: "card-2", front: "Insert at Beginning?", back: "O(1)" }, { id: "card-3", front: "Dynamic Size?", back: "Yes!" }] }},
        { id: "comp-5", type: "bargraph", content: "", data: { title: "OPERATION COMPARISON", yAxisLabel: "TIME", xAxisLabel: "OPERATIONS", bars: [{ id: "bar-1", label: "ACCESS", value: 100, color: "#ef4444" }, { id: "bar-2", label: "INSERT HEAD", value: 10, color: "#10b981" }, { id: "bar-3", label: "INSERT TAIL", value: 100, color: "#f59e0b" }], maxValue: 100 }},
        { id: "comp-6", type: "paragraph", content: "Linked lists provide O(1) insertion and deletion at the beginning, making them ideal for certain use cases.", data: undefined }
      ]
    };
  }

  getDoublyLinkedListContent(): any {
    return {
      lessonTitle: "Doubly Linked List",
      lessonDuration: "16 mins",
      authorName: "Divyansh Singh",
      components: [
        { id: "comp-1", type: "heading", content: "Doubly Linked Lists Explained", data: undefined },
        { id: "comp-2", type: "paragraph", content: "A Doubly Linked List has nodes that contain references to both the next and previous nodes, allowing bidirectional traversal.", data: undefined },
        { id: "comp-3", type: "code", content: "", data: { title: "DOUBLY LINKED LIST", language: "JavaScript", code: "class DNode {\n  constructor(data) {\n    this.data = data;\n    this.next = null;\n    this.prev = null;\n  }\n}\n\nclass DoublyLinkedList {\n  constructor() {\n    this.head = null;\n    this.tail = null;\n    this.size = 0;\n  }\n  \n  append(data) {\n    const newNode = new DNode(data);\n    if (!this.head) {\n      this.head = this.tail = newNode;\n    } else {\n      newNode.prev = this.tail;\n      this.tail.next = newNode;\n      this.tail = newNode;\n    }\n    this.size++;\n  }\n  \n  delete(data) {\n    let current = this.head;\n    while (current) {\n      if (current.data === data) {\n        if (current.prev) current.prev.next = current.next;\n        if (current.next) current.next.prev = current.prev;\n        if (current === this.head) this.head = current.next;\n        if (current === this.tail) this.tail = current.prev;\n        this.size--;\n        return true;\n      }\n      current = current.next;\n    }\n    return false;\n  }\n}" }},
        { id: "comp-4", type: "decision", content: "", data: { title: "When to use Doubly Linked List?", description: "Choose the right list type", options: [{ id: "opt-1", title: "Bidirectional Traversal", description: "When you need to move both forward and backward" }, { id: "opt-2", title: "O(1) Deletion", description: "When you have a reference to the node to delete" }] }},
        { id: "comp-5", type: "quote", content: "", data: { quotes: [{ id: "quote-1", text: "Doubly linked lists trade space for flexibility, enabling efficient operations in both directions.", author: "Data Structures", bgColor: "purple" }] }},
        { id: "comp-6", type: "paragraph", content: "Doubly linked lists are powerful when you need efficient bidirectional navigation, though they require more memory than singly linked lists.", data: undefined }
      ]
    };
  }

  toggleEditMode(): void {
    this.isEditMode = !this.isEditMode;
    if (!this.isEditMode) {
      this.saveChanges();
    }
  }

  initializeContent(): void {
    this.lessonTitle = 'Lesson Title';
    this.lessonDuration = '10 mins';
    this.sectionTitle = 'Section Title';
    this.sectionDescription = 'Add your lesson description here. Explain what students will learn in this section.';
    this.saveChanges();
  }

  onContentChange(): void {
    if (this.saveTimeout) {
      clearTimeout(this.saveTimeout);
    }

    this.saveTimeout = setTimeout(() => {
      this.saveChanges();
    }, 1000);
  }

  saveChanges(): void {
    if (!isPlatformBrowser(this.platformId)) {
      return; // Skip localStorage access during SSR
    }
    
    const heroData = {
      lessonTitle: this.lessonTitle,
      lessonDuration: this.lessonDuration,
      authorName: this.authorName,
      sectionTitle: this.sectionTitle,
      sectionDescription: this.sectionDescription,
      videoUrl: this.videoUrl,
      components: this.components
    };

    localStorage.setItem('hero-section-data', JSON.stringify(heroData));

    this.showSaveIndicator = true;
    setTimeout(() => {
      this.showSaveIndicator = false;
    }, 2000);
  }

  updateLessonTitle(event: Event): void {
    const target = event.target as HTMLElement;
    this.lessonTitle = target.innerText.trim();
    this.saveChanges();
  }

  updateLessonDuration(event: Event): void {
    const target = event.target as HTMLElement;
    this.lessonDuration = target.innerText.trim();
    this.saveChanges();
  }

  updateSectionTitle(event: Event): void {
    const target = event.target as HTMLElement;
    this.sectionTitle = target.innerText.trim();
    this.saveChanges();
  }

  updateSectionDescription(event: Event): void {
    const target = event.target as HTMLElement;
    this.sectionDescription = target.innerText.trim();
    this.saveChanges();
  }

  triggerVideoUpload(): void {
    if (this.isEditMode) {
      this.videoInput.nativeElement.click();
    }
  }

  onVideoUpload(event: Event): void {
    const input = event.target as HTMLInputElement;
    if (input.files && input.files[0]) {
      const file = input.files[0];
      
      this.videoUrl = URL.createObjectURL(file);
      
      this.saveChanges();
    }
  }

  @HostListener('document:keydown', ['$event'])
  handleKeyboardEvent(event: KeyboardEvent) {
    if ((event.ctrlKey || event.metaKey) && event.key === '/') {
      event.preventDefault();
      this.openComponentMenu();
    }
  }

  openComponentMenu(): void {
    this.showComponentMenu = true;
  }

  closeComponentMenu(): void {
    this.showComponentMenu = false;
  }

  addComponent(type: 'heading' | 'paragraph' | 'video' | 'code' | 'quiz' | 'flipcard' | 'expansion' | 'quote' | 'categorization' | 'reorder' | 'hotspot' | 'bargraph' | 'fillblank' | 'decision' | 'story'): void {
    const newComponent: ContentComponent = {
      id: `component-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
      type: type,
      content: '',
      data: this.getDefaultDataForType(type)
    };

    this.components.push(newComponent);
    this.closeComponentMenu();
    this.saveChanges();
  }

  getDefaultDataForType(type: string): any {
    switch (type) {
      case 'categorization':
        return {
          availableItems: [
            { id: 'item-1', text: 'Mars' },
            { id: 'item-2', text: 'Jupiter' },
            { id: 'item-3', text: 'Earth' }
          ],
          categories: [
            { id: 'cat-1', title: 'ROCKY PLANETS', items: [] },
            { id: 'cat-2', title: 'GAS GIANTS', items: [] }
          ]
        };
      case 'reorder':
        return {
          title: 'REORDER STEPS',
          steps: [
            { id: 'step-1', text: 'Observation & Question', order: 1 },
            { id: 'step-2', text: 'Hypothesis Formation', order: 2 },
            { id: 'step-3', text: 'New Scientific Step', order: 3 }
          ]
        };
      case 'hotspot':
        return {
          imageUrl: '',
          question: 'Spot the intentional error in the diagram above.',
          hotspots: [],
          userClicks: []
        };
      case 'bargraph':
        return {
          title: 'COHORT ENGAGEMENT',
          yAxisLabel: 'ENGAGEMENT SCORE',
          xAxisLabel: 'COHORTS',
          bars: [
            { id: 'bar-1', label: 'COHORT A', value: 75, color: '#6366f1' },
            { id: 'bar-2', label: 'COHORT B', value: 85, color: '#8b5cf6' }
          ],
          maxValue: 100
        };
      case 'fillblank':
        return {
          title: 'FILL IN THE BLANK ACTIVITY',
          segments: [
            { id: 'seg-1', type: 'text', content: 'The' },
            { id: 'seg-2', type: 'blank', content: 'Earth' },
            { id: 'seg-3', type: 'text', content: 'revolves around the' },
            { id: 'seg-4', type: 'blank', content: 'Moon' },
            { id: 'seg-5', type: 'text', content: 'in approximately 365 days.' }
          ]
        };
      case 'decision':
        return {
          title: 'DECISION POINT',
          scenario: 'Describe a complex situation here where the learner must make a choice between multiple valid perspectives.',
          options: [
            { id: 'opt-1', title: 'Option A: First Perspective', description: '' },
            { id: 'opt-2', title: 'Option B: Second Perspective', description: '' }
          ]
        };
      case 'story':
        return {
          screens: [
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
          ]
        };
      case 'code':
        return {
          title: 'BUBBLE SORT IMPLEMENTATION',
          language: 'JavaScript',
          code: `function bubbleSort(arr) {
  let n = arr.length;
  for (let i = 0; i < n; i++) {
    for (let j = 0; j < n - i - 1; j++) {
      if (arr[j] > arr[j + 1]) {
        // Swap elements
        let temp = arr[j];
        arr[j] = arr[j + 1];
        arr[j + 1] = temp;
      }
    }
  }
  return arr;
}`
        };
      default:
        return {};
    }
  }

  updateComponentContent(componentId: string, newContent: string): void {
    const component = this.components.find(c => c.id === componentId);
    if (component) {
      component.content = newContent;
      this.saveChanges();
    }
  }

  duplicateComponent(componentId: string): void {
    const component = this.components.find(c => c.id === componentId);
    if (component) {
      const newComponent: ContentComponent = {
        ...component,
        id: `component-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`
      };
      const index = this.components.findIndex(c => c.id === componentId);
      this.components.splice(index + 1, 0, newComponent);
      this.saveChanges();
    }
  }

  deleteComponent(componentId: string): void {
    this.components = this.components.filter(c => c.id !== componentId);
    this.saveChanges();
  }

  updateComponentVideoUrl(componentId: string, newVideoUrl: string): void {
    const component = this.components.find(c => c.id === componentId);
    if (component) {
      if (!component.data) {
        component.data = {};
      }
      component.data.videoUrl = newVideoUrl;
      this.saveChanges();
    }
  }

  updateComponentVideoTitle(componentId: string, newVideoTitle: string): void {
    const component = this.components.find(c => c.id === componentId);
    if (component) {
      if (!component.data) {
        component.data = {};
      }
      component.data.videoTitle = newVideoTitle;
      this.saveChanges();
    }
  }

  updateComponentCards(componentId: string, newCards: any[]): void {
    const component = this.components.find(c => c.id === componentId);
    if (component) {
      if (!component.data) {
        component.data = {};
      }
      component.data.cards = newCards;
      this.saveChanges();
    }
  }

  updateComponentExpansionItems(componentId: string, newItems: any[]): void {
    const component = this.components.find(c => c.id === componentId);
    if (component) {
      if (!component.data) {
        component.data = {};
      }
      component.data.items = newItems;
      this.saveChanges();
    }
  }

  updateComponentQuotes(componentId: string, newQuotes: any[]): void {
    const component = this.components.find(c => c.id === componentId);
    if (component) {
      if (!component.data) {
        component.data = {};
      }
      component.data.quotes = newQuotes;
      this.saveChanges();
    }
  }

  updateComponentCategorizationData(componentId: string, newData: any): void {
    const component = this.components.find(c => c.id === componentId);
    if (component) {
      component.data = newData;
      this.saveChanges();
    }
  }

  updateComponentReorderSteps(componentId: string, newSteps: any[]): void {
    const component = this.components.find(c => c.id === componentId);
    if (component) {
      if (!component.data) {
        component.data = {};
      }
      component.data.steps = newSteps;
      this.saveChanges();
    }
  }

  updateComponentReorderTitle(componentId: string, newTitle: string): void {
    const component = this.components.find(c => c.id === componentId);
    if (component) {
      if (!component.data) {
        component.data = {};
      }
      component.data.title = newTitle;
      this.saveChanges();
    }
  }

  updateComponentHotspotData(componentId: string, newData: any): void {
    const component = this.components.find(c => c.id === componentId);
    if (component) {
      component.data = newData;
      this.saveChanges();
    }
  }

  updateComponentBarGraphData(componentId: string, newData: any): void {
    const component = this.components.find(c => c.id === componentId);
    if (component) {
      component.data = newData;
      this.saveChanges();
    }
  }

  updateComponentFillBlankData(componentId: string, newData: any): void {
    const component = this.components.find(c => c.id === componentId);
    if (component) {
      component.data = newData;
      this.saveChanges();
    }
  }

  updateComponentDecisionData(componentId: string, newData: any): void {
    const component = this.components.find(c => c.id === componentId);
    if (component) {
      component.data = newData;
      this.saveChanges();
    }
  }

  updateComponentStoryData(componentId: string, screens: any): void {
    const component = this.components.find(c => c.id === componentId);
    if (component) {
      component.data = { screens };
      this.saveChanges();
    }
  }

  updateComponentCodeTitle(componentId: string, newTitle: string): void {
    const component = this.components.find(c => c.id === componentId);
    if (component) {
      if (!component.data) {
        component.data = {};
      }
      component.data.title = newTitle;
      this.saveChanges();
    }
  }

  updateComponentCodeContent(componentId: string, newCode: string): void {
    const component = this.components.find(c => c.id === componentId);
    if (component) {
      if (!component.data) {
        component.data = {};
      }
      component.data.code = newCode;
      this.saveChanges();
    }
  }

  onTitleChange(newTitle: string): void {
    this.lessonTitle = newTitle;
    this.saveChanges();
  }

  onDurationChange(newDuration: string): void {
    this.lessonDuration = newDuration;
    this.saveChanges();
  }
}
