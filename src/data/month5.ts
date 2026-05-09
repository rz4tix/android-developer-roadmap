import { Month } from '../types';

export const month5: Month = {
  monthNumber: 5,
  title: "Clean Code, Testing & Career",
  learningObjectives: [
    "Write comprehensive Unit and UI tests",
    "Implement Clean Architecture (Data, Domain, Presentation)",
    "Master Git workflows and Pull Requests",
    "Prepare for Technical Interviews and Portfolio review"
  ],
  technologies: ["JUnit 5", "MockK", "Turbine", "Espresso", "Firebase", "Git/GitHub"],
  miniProjects: ["Auth Flow with Firebase", "Social Feed UI", "Unit Test Sandbox"],
  majorProject: {
    title: "Final Capstone: Real-time Collaboration App",
    description: "A production-grade app using Clean Architecture, Firebase, and full testing coverage.",
    features: ["Real-time chat", "Image sharing", "Push notifications", "Offline support with local caching"]
  },
  weeks: [
    {
      weekNumber: 17,
      goal: "Unit Testing Mastery",
      concepts: ["TDD Basics", "Mocking vs Faking", "Testing StateFlow", "Coroutine Testing (TestDispatcher)"],
      codeReviewCheckpoint: "Verify each test has a single assertion. Check for proper test isolation.",
      refactoringTask: "Refactor a complex ViewModel to make it easily testable.",
      debuggingTask: "Fix a flaky test that fails due to improper coroutine timing.",
      days: [
        {
          id: "m5w17d1",
          title: "ViewModel Testing with MockK",
          whatToBuild: "A suite of unit tests for a ViewModel that handles network state and local caching.",
          whyItMatters: "Testing ensures that new features don't break existing logic. It's mandatory in senior teams.",
          expectedOutcome: "High code coverage for business logic.",
          commonMistakes: ["Applying unit tests to UI code", "Not mocking network responses correctly"],
          bestPractices: ["Use Gherkin style (Given-When-Then)", "Never use Thread.sleep in tests"],
          folderStructure: "src/test/java/com/example/ui/ \n  MyViewModelTest.kt",
          gitCommitStrategy: "test: add unit tests for home screen viewModel",
          researchTopics: ["Mockito vs MockK", "Turbine for Flow testing"]
        }
      ]
    }
  ]
};
