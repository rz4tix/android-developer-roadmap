import { Month } from '../types';

export const month2: Month = {
  monthNumber: 2,
  title: "State, persistence & UI Deep Dive",
  learningObjectives: [
    "Master State Hoisting and Side Effects in Compose",
    "Implement local storage with Room and DataStore",
    "Build complex custom UI components and animations",
    "Understand the Offline-First design philosophy"
  ],
  technologies: ["Room Database", "DataStore", "Compose Animations", "StateFlow", "Side effects (LaunchedEffect)"],
  miniProjects: ["Daily Water Tracker", "Settings Dashboard", "Custom Chart Component"],
  majorProject: {
    title: "WalletSage: Offline-First Expense Tracker",
    description: "A financial management app that works perfectly offline and synchronizes state locally.",
    features: ["Transaction CRUD", "Category-wise analysis", "Monthly budget limits", "Export to CSV"]
  },
  weeks: [
    {
      weekNumber: 5,
      goal: "Advanced Compose & State Management",
      concepts: ["State Hoisting", "DerivedStateOf", "LaunchedEffect vs DisposableEffect", "Custom Modifiers"],
      codeReviewCheckpoint: "Ensure state is moving UP and events are moving DOWN. Check for unnecessary recompositions.",
      refactoringTask: "Refactor a monolithic Screen into smaller, stateless Composable functions.",
      debuggingTask: "Fix an infinite recomposition loop caused by an unstable object in a List.",
      days: [
        {
          id: "m2w5d1",
          title: "State Hoisting Patterns",
          whatToBuild: "A complex form with validation where state flows from a single source of truth.",
          whyItMatters: "Clean state management allows for unit testing UI logic without the Android Context.",
          expectedOutcome: "A reusable form component with predictable behavior.",
          commonMistakes: ["Keeping state inside sub-composables", "Not handling configuration changes"],
          bestPractices: ["Pass state as parameters, pass callbacks as events", "Use rememberSaveable for transient UI state"],
          folderStructure: "src/main/java/com/example/ui/components/ \n  ValidatedForm.kt",
          gitCommitStrategy: "refactor: apply state hoisting to authentication forms",
          researchTopics: ["Unidirectional Data Flow (UDF)", "Compose Stability"]
        }
      ]
    }
  ]
};
