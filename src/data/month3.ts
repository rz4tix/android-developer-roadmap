import { Month } from '../types';

export const month3: Month = {
  monthNumber: 3,
  title: "Networking & Asynchronous Patterns",
  learningObjectives: [
    "Connect to REST APIs using Retrofit",
    "Master Flow and StateFlow for reactive streams",
    "Implement Image loading and advanced caching",
    "Handle complex error scenarios and loading states"
  ],
  technologies: ["Retrofit", "OkHttp", "KotlinX Serialization", "Flow/StateFlow", "Coil", "Interceptors"],
  miniProjects: ["Github Profile Finder", "Weather Forecast Snippet", "Crypto Price Tracker"],
  majorProject: {
    title: "CineSync: Movie & TV Discovery",
    description: "A feature-rich app consuming TMDB API to display movies, trailers, and reviews.",
    features: ["Trending lists", "Search with Debounce", "Detailed cast view", "Trailer playback integration"]
  },
  weeks: [
    {
      weekNumber: 9,
      goal: "Mastering Kotlin Flow",
      concepts: ["Cold vs Hot Streams", "SharedFlow", "StateFlow", "Flow Operators (map, filter, combine, flatMapLatest)"],
      codeReviewCheckpoint: "Verify that Flow collection is lifecycle-aware (collectAsStateWithLifecycle).",
      refactoringTask: "Convert callback-based API calls to Flow-based streams.",
      debuggingTask: "Fix a race condition when searching—ensuring only the latest search query result is shown.",
      days: [
        {
          id: "m3w9d1",
          title: "StateFlow vs SharedFlow",
          whatToBuild: "A messaging-like UI where state (messages) is a StateFlow and one-time events (snackbars) are SharedFlow.",
          whyItMatters: "Using the wrong flow type leads to 'sticky' events or lost UI updates on rotation.",
          expectedOutcome: "Properly handled UI states and one-time navigation/toasts.",
          commonMistakes: ["Using StateFlow for navigation events", "Not using repeatOnLifecycle during collection"],
          bestPractices: ["Represent UI state as a single data class in StateFlow", "Use SharedFlow or Channel for events"],
          folderStructure: "src/main/java/com/example/ui/state/ \n  UiEvent.kt \n  UiState.kt",
          gitCommitStrategy: "feat: implement reactive UI state using StateFlow and SharedFlow",
          researchTopics: ["Hot vs Cold Flows", "Lifecycle-aware collection in Compose"]
        }
      ]
    }
  ]
};
