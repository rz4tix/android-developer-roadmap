export type DayTask = {
  id: string;
  title: string;
  whatToBuild: string;
  whyItMatters: string;
  expectedOutcome: string;
  commonMistakes: string[];
  bestPractices: string[];
  folderStructure: string;
  gitCommitStrategy: string;
  researchTopics: string[];
  isCompleted?: boolean;
};

export type Week = {
  weekNumber: number;
  goal: string;
  concepts: string[];
  days: DayTask[];
  codeReviewCheckpoint: string;
  refactoringTask: string;
  debuggingTask: string;
};

export type Month = {
  monthNumber: number;
  title: string;
  learningObjectives: string[];
  technologies: string[];
  miniProjects: string[];
  majorProject: {
    title: string;
    description: string;
    features: string[];
  };
  weeks: Week[];
};

export type RoadmapData = Month[];
