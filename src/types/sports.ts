export type TabParamList = {
  Social: undefined;
  Treino: undefined;
  Home: undefined;
  Planilhas: undefined;
  Perfil: undefined;
};

export type SocialSection = "feed" | "globalRanking" | "friendsRanking";

export type WorkoutModality = "strength" | "running" | "martialArts";

export type GoalId =
  | "weightLoss"
  | "hypertrophy"
  | "strength"
  | "runningPerformance"
  | "martialArtsProgress";

export type AthleteProfile = {
  id: string;
  name: string;
  username: string;
  avatarUrl?: string;
  level: number;
  xp: number;
  xpToNextLevel: number;
  achievementSeal: string;
  weightKg: string;
  heightM: string;
  bodyFatPercent: string;
  activeGoal: GoalId;
  personalRecords: PersonalRecord[];
};

export type PersonalRecord = {
  id: string;
  title: string;
  value: string;
  category: "forca" | "corrida" | "artesMarciais" | "cardio" | "outro";
  achievedAt?: string;
};

export type WorkoutTemplateBase = {
  id: string;
  title: string;
  modality: WorkoutModality;
  notes: string;
};

export type StrengthSet = {
  id: string;
  setNumber: string;
  loadKg: string;
  reps: string;
};

export type StrengthExercise = {
  id: string;
  name: string;
  restSeconds: string;
  sets: StrengthSet[];
};

export type StrengthWorkoutDraft = WorkoutTemplateBase & {
  modality: "strength";
  splitLetter: string;
  exercises: StrengthExercise[];
};

export type RunningPhaseType = "warmup" | "interval" | "steady" | "cooldown" | "main";

export type RunningIntensityZone = "Z1" | "Z2" | "Z3" | "Z4" | "Z5";

export type RunningTargetMode = "distance" | "time";

export type RunningTarget = {
  id: string;
  mode: RunningTargetMode;
  distanceKm: string;
  timeMinutes: string;
  zone: RunningIntensityZone;
};

export type RunningBlock = {
  id: string;
  phase: RunningPhaseType;
  title: string;
  targets: RunningTarget[];
};

export type RunningWorkoutDraft = WorkoutTemplateBase & {
  modality: "running";
  blocks: RunningBlock[];
};

export type MartialArtsDiscipline = "jiuJitsu" | "boxing" | "muayThai" | "mma";

export type MartialArtsBlock = {
  id: string;
  blockNumber: string;
  minutes: string;
  description: string;
  intensity: "leve" | "moderada" | "alta";
};

export type MartialArtsWorkoutDraft = WorkoutTemplateBase & {
  modality: "martialArts";
  discipline: MartialArtsDiscipline;
  blocks: MartialArtsBlock[];
};

export type WorkoutBuilderState = {
  selectedModality: WorkoutModality;
  strength: StrengthWorkoutDraft;
  running: RunningWorkoutDraft;
  martialArts: MartialArtsWorkoutDraft;
};

export type WorkoutBuilderResult =
  | StrengthWorkoutDraft
  | RunningWorkoutDraft
  | MartialArtsWorkoutDraft;

export type DailyWorkoutItem = {
  id: string;
  title: string;
  subtitle: string;
  durationMinutes: number;
  modality: WorkoutModality;
};

export type DashboardShortcut = {
  id: string;
  title: string;
  subtitle: string;
  icon: string;
  tone: "green" | "cyan" | "orange" | "purple";
};
