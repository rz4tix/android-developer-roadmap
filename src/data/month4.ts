import { Month } from '../types';

export const month4: Month = {
  monthNumber: 4,
  title: "Professional Architecture & Scalability",
  learningObjectives: [
    "Implement Dependency Injection with Hilt",
    "Master the Repository Pattern and Data separation",
    "Handle large datasets with Paging 3",
    "Execute background tasks with WorkManager"
  ],
  technologies: ["Hilt", "Paging 3", "WorkManager", "ViewModel", "MVI/MVVM Patterns"],
  miniProjects: ["Contact Backup Tool", "Infinite Image Gallery", "Background Sync Demo"],
  majorProject: {
    title: "MarketHub: E-commerce Experience",
    description: "A large-scale app implementation using modular patterns and dependency injection.",
    features: ["Product catalog with pagination", "Cart management", "Mock checkout", "Wishlist synchronization"]
  },
  weeks: [
    {
      weekNumber: 13,
      goal: "Dependency Injection with Hilt",
      concepts: ["DI Principles", "Hilt Modules", "EntryPoints", "Assisted Injection", "Scoped dependencies"],
      codeReviewCheckpoint: "Ensure no 'new' keywords for API or Database instances. Check for proper Hilt module scoping.",
      refactoringTask: "Remove manual dependency passing from Constructors and replace with @Inject.",
      debuggingTask: "Fix a circular dependency error in Hilt modules.",
      days: [
        {
          id: "m4w13d1",
          title: "The Why of Hilt",
          whatToBuild: "Refactor an existing app to inject Retrofit and Room instances using Hilt @Modules.",
          whyItMatters: "Manual DI becomes impossible as apps grow. Hilt is the industry standard for Android.",
          expectedOutcome: "A decoupled codebase that is 100% testable.",
          commonMistakes: ["Injecting Android Context directly", "Not defining proper scopes for network clients"],
          bestPractices: ["Use @Singleton sparingly", "Define interfaces for repositories to allow mocking"],
          folderStructure: "src/main/java/com/example/di/ \n  NetworkModule.kt \n  DatabaseModule.kt",
          gitCommitStrategy: "refactor: integrate Hilt for dependency injection",
          researchTopics: ["Dagger vs Hilt", "Dependency Inversion Principle"]
        }
      ]
    }
  ]
};
