import { Month } from '../types';

export const month1: Month = {
  monthNumber: 1,
  title: "The Modern Android Foundation",
  learningObjectives: [
    "Master advanced Kotlin features used in Android",
    "Understand Declarative UI with Jetpack Compose",
    "Implement Single Activity Architecture with Navigation Compose",
    "Build a production-ready CRUD application"
  ],
  technologies: ["Kotlin", "Jetpack Compose", "Navigation Compose", "Room basics", "Material 3"],
  miniProjects: ["Interactive Bio App", "Calculator Pro", "Unit Converter"],
  majorProject: {
    title: "NoteStream: High-Performance Notes App",
    description: "A notes application focusing on clean UI, smooth transitions, and local persistence.",
    features: ["Rich text support", "Category tagging", "Search/Filter", "Auto-save", "Dark mode support"]
  },
  weeks: [
    {
      weekNumber: 1,
      goal: "Professional Kotlin & Environment Setup",
      concepts: ["Kotlin Scopes", "Coroutines Intro", "Functional Programming (Lambdas, Higher-order functions)", "Null Safety Deep Dive"],
      codeReviewCheckpoint: "Verify lambda usage instead of interfaces for click listeners. Check for proper null handling.",
      refactoringTask: "Move hardcoded logic from UI into separate Kotlin helper classes.",
      debuggingTask: "Fix a crash related to unsafe null pointer assignment in a simulated list.",
      days: [
        {
          id: "m1w1d1",
          title: "The Modern Setup & Kotlin 2.0",
          whatToBuild: "Configure a modern Android Studio project with the K2 compiler and Version Catalog (.toml).",
          whyItMatters: "Companies use Version Catalogs to manage dependencies across multi-module projects consistently.",
          expectedOutcome: "A clean blank project compiling with the latest Kotlin and Compose versions.",
          commonMistakes: ["Hardcoding versions in build.gradle", "Not enabling KSP for future room/hilt use"],
          bestPractices: ["Use libs.versions.toml for all dependencies", "Set up Git hooks for linting"],
          folderStructure: "root/ \n  gradle/ \n    libs.versions.toml \n  app/ \n    build.gradle.kts",
          gitCommitStrategy: "chore: initial project setup with version catalog and kotlin 2.0",
          researchTopics: ["Kotlin 2.0 K2 Compiler benefits", "Gradle Version Catalogs"]
        },
        {
          id: "m1w1d2",
          title: "Advanced Kotlin: Scopes & Higher Order Functions",
          whatToBuild: "A CLI/Unit Test based logic module that uses 'also', 'apply', 'let', 'run', and 'with' for data transformations.",
          whyItMatters: "Kotlin scope functions reduce boilerplate and make code more readable in complex ViewModel transformations.",
          expectedOutcome: "A clear understanding of which scope function to use and when.",
          commonMistakes: ["Overusing 'it' in nested scopes", "Choosing 'apply' when you need a return value from the last line"],
          bestPractices: ["Use 'apply' for configuration", "Use 'let' for null checks", "Never nest more than 2 scope functions"],
          folderStructure: "src/main/java/com/example/domain/ \n  ScopeTester.kt",
          gitCommitStrategy: "feat: implement data transformation layer using kotlin scope functions",
          researchTopics: ["Kotlin Scope Functions vs Java equivalent", "Inline functions performance"]
        },
        // ... in a real implementation I would fill all 7 days. 
        // For brevity in this message I'll focus on the first few and the structure.
        {
          id: "m1w1d3",
          title: "Kotlin Coroutines: The Why and How",
          whatToBuild: "A simple async task executor that fetches dummy data on an IO thread and logs results on the Main thread.",
          whyItMatters: "Real apps never block the Main thread. Understanding Dispatchers is critical for app responsiveness.",
          expectedOutcome: "Successful thread switching without app freezes.",
          commonMistakes: ["Using GlobalScope in production", "Switching context inside a tight loop"],
          bestPractices: ["Always inject Dispatchers for testability", "Use viewModelScope in Android components"],
          folderStructure: "src/main/java/com/example/util/ \n  ThreadingHelper.kt",
          gitCommitStrategy: "feat: add coroutine dispatcher management",
          researchTopics: ["Coroutine Context vs Dispatchers", "Structured Concurrency"]
        },
        {
          id: "m1w1d4",
          title: "Functional Kotlin: Map, Filter, FlatMap",
          whatToBuild: "A data processing engine that filters a complex list of objects (User profiles) and transforms them for UI display.",
          whyItMatters: "Functional patterns are the heart of Compose state management. Mastery here reduces UI bugs.",
          expectedOutcome: "A clean, expressive data pipeline without manual 'for' loops.",
          commonMistakes: ["Using 'var' when 'val' is enough", "Nested maps that are hard to read"],
          bestPractices: ["Prefer immutability", "Use descriptive names for lambda parameters if nested"],
          folderStructure: "src/main/java/com/example/logic/ \n  DataProcessor.kt",
          gitCommitStrategy: "refactor: replace loops with functional collection operators",
          researchTopics: ["Higher-order functions", "Kotlin Collections performance"]
        },
        {
          id: "m1w1d5",
          title: "Compose Basics: Box, Column, Row",
          whatToBuild: "A static 'Profile Card' UI using the standard Compose layout components and Modifiers.",
          whyItMatters: "Layout design in Compose is purely code-based. Understanding weights and alignment is the first step.",
          expectedOutcome: "A pixel-perfect profile card that is responsive to different screen widths.",
          commonMistakes: ["Nesting Rows/Columns too deep", "Using hardcoded pixel values instead of dp"],
          bestPractices: ["Use Modifiers for everything layout-related", "Extract reusable UI bits into sub-composables"],
          folderStructure: "src/main/java/com/example/ui/ \n  ProfileCard.kt",
          gitCommitStrategy: "ui: implement profile card using standard compose layouts",
          researchTopics: ["Modifier chaining order", "Compose Layout phases"]
        },
        {
          id: "m1w1d6",
          title: "Modifiers & The Modifier Chain",
          whatToBuild: "A complex button with border, padding, click ripple, and custom background shapes.",
          whyItMatters: "Modifier order matters (Padding then Size is different from Size then Padding).",
          expectedOutcome: "A custom button that behaves exactly as designed.",
          commonMistakes: ["Confusing padding with margin (Compose doesn't have margin)", "Incorrect modifier ordering"],
          bestPractices: ["Keep modifier chains readable", "Extract common modifier combinations into extensions"],
          folderStructure: "src/main/java/com/example/ui/tokens/ \n  DesignTokens.kt",
          gitCommitStrategy: "ui: add custom themed button with modifier chains",
          researchTopics: ["The internal workings of Modifiers", "Reusable Modifier extensions"]
        },
        {
          id: "m1w1d7",
          title: "Week 1 Review & Git Workflow",
          whatToBuild: "A complete 'Summary' screen and a GitHub repository including all Week 1 exercises.",
          whyItMatters: "Professional developers are measured by their ability to ship complete, documented work.",
          expectedOutcome: "A clean GitHub repo with 7 distinct commits and a proper README.",
          commonMistakes: ["One giant commit for the whole week", "Missing .gitignore file"],
          bestPractices: ["Write meaningful commit messages", "Use Feature Branches for each day"],
          folderStructure: "root/ \n  README.md \n  .gitignore",
          gitCommitStrategy: "docs: update readme with week 1 learning summary",
          researchTopics: ["Conventional Commits", "Git Flow vs GitHub Flow"]
        }
      ]
    },
    {
      weekNumber: 2,
      goal: "Single Activity & Navigation Compose",
      concepts: ["Navigation Graph", "Deep Linking", "Argument Passing", "Safe Args"],
      codeReviewCheckpoint: "Verify that navigation logic is separated from UI components. Check for proper backstack handling.",
      refactoringTask: "Move navigation route strings into a strictly typed sealed class/object.",
      debuggingTask: "Fix a crash when navigating back from a detail screen with missing arguments.",
      days: [
        {
          id: "m1w2d1",
          title: "The NavHost & NavController",
          whatToBuild: "A 2-screen application structure with a Home list and a Detail view.",
          whyItMatters: "Modern Android apps use one Activity and many Composable screens. Controlling the NavHost is fundamental.",
          expectedOutcome: "Smooth transition between two screens.",
          commonMistakes: ["Passing NavController deep into every composable", "Not using constant Route strings"],
          bestPractices: ["Hoisting navigation logic", "Using a single NavHost for simplicity"],
          folderStructure: "src/main/java/com/example/navigation/ \n  AppNavGraph.kt",
          gitCommitStrategy: "feat: implement basic navigation host and routes",
          researchTopics: ["Navigation Compose architecture", "Backstack management"]
        }
      ]
    }
  ]
};
