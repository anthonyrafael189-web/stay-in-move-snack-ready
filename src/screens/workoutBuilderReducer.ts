import {
  MartialArtsBlock,
  MartialArtsDiscipline,
  RunningBlock,
  RunningIntensityZone,
  RunningPhaseType,
  RunningTarget,
  RunningTargetMode,
  StrengthExercise,
  StrengthSet,
  WorkoutBuilderResult,
  WorkoutBuilderState,
  WorkoutModality
} from "../types/sports";

let localIdCounter = 0;

export function makeId(prefix: string) {
  localIdCounter += 1;
  return `${prefix}-${Date.now()}-${localIdCounter}`;
}

function createSet(setNumber: number): StrengthSet {
  return {
    id: makeId("set"),
    setNumber: String(setNumber),
    loadKg: "",
    reps: ""
  };
}

function createExercise(index: number): StrengthExercise {
  return {
    id: makeId("exercise"),
    name: index === 1 ? "Supino reto" : "",
    restSeconds: "90",
    sets: [createSet(1), createSet(2), createSet(3)]
  };
}

function createRunningTarget(mode: RunningTargetMode = "distance"): RunningTarget {
  return {
    id: makeId("target"),
    mode,
    distanceKm: "",
    timeMinutes: "",
    zone: "Z2"
  };
}

function createRunningBlock(index: number, phase: RunningPhaseType = "steady"): RunningBlock {
  return {
    id: makeId("run-block"),
    phase,
    title: index === 1 ? "Aquecimento" : index === 2 ? "Trabalho principal" : "Bloco de corrida",
    targets: [createRunningTarget(index === 1 ? "distance" : "time")]
  };
}

function createMartialArtsBlock(index: number): MartialArtsBlock {
  return {
    id: makeId("martial-block"),
    blockNumber: String(index),
    minutes: index === 1 ? "5" : "",
    description: index === 1 ? "Aquecimento e mobilidade." : "",
    intensity: "moderada"
  };
}

export const initialWorkoutBuilderState: WorkoutBuilderState = {
  selectedModality: "strength",
  strength: {
    id: makeId("strength-template"),
    modality: "strength",
    title: "Treino A - Peito",
    splitLetter: "A",
    notes: "",
    exercises: [createExercise(1)]
  },
  running: {
    id: makeId("running-template"),
    modality: "running",
    title: "Corrida estruturada",
    notes: "",
    blocks: [
      createRunningBlock(1, "warmup"),
      createRunningBlock(2, "main"),
      createRunningBlock(3, "cooldown")
    ]
  },
  martialArts: {
    id: makeId("martial-template"),
    modality: "martialArts",
    title: "Treino técnico",
    notes: "",
    discipline: "jiuJitsu",
    blocks: [
      createMartialArtsBlock(1),
      createMartialArtsBlock(2),
      createMartialArtsBlock(3)
    ]
  }
};

export type WorkoutBuilderAction =
  | { type: "SELECT_MODALITY"; modality: WorkoutModality }
  | {
      type: "UPDATE_STRENGTH_FIELD";
      field: "title" | "splitLetter" | "notes";
      value: string;
    }
  | { type: "ADD_STRENGTH_EXERCISE" }
  | { type: "REMOVE_STRENGTH_EXERCISE"; exerciseId: string }
  | {
      type: "UPDATE_STRENGTH_EXERCISE";
      exerciseId: string;
      field: "name" | "restSeconds";
      value: string;
    }
  | { type: "ADD_STRENGTH_SET"; exerciseId: string }
  | { type: "REMOVE_STRENGTH_SET"; exerciseId: string; setId: string }
  | {
      type: "UPDATE_STRENGTH_SET";
      exerciseId: string;
      setId: string;
      field: "setNumber" | "loadKg" | "reps";
      value: string;
    }
  | { type: "UPDATE_RUNNING_FIELD"; field: "title" | "notes"; value: string }
  | { type: "ADD_RUNNING_BLOCK" }
  | { type: "REMOVE_RUNNING_BLOCK"; blockId: string }
  | {
      type: "UPDATE_RUNNING_BLOCK";
      blockId: string;
      field: "title" | "phase";
      value: string;
    }
  | { type: "ADD_RUNNING_TARGET"; blockId: string }
  | { type: "REMOVE_RUNNING_TARGET"; blockId: string; targetId: string }
  | {
      type: "UPDATE_RUNNING_TARGET";
      blockId: string;
      targetId: string;
      field: "mode" | "distanceKm" | "timeMinutes" | "zone";
      value: string;
    }
  | {
      type: "UPDATE_MARTIAL_FIELD";
      field: "title" | "notes" | "discipline";
      value: string;
    }
  | { type: "ADD_MARTIAL_BLOCK" }
  | { type: "REMOVE_MARTIAL_BLOCK"; blockId: string }
  | {
      type: "UPDATE_MARTIAL_BLOCK";
      blockId: string;
      field: "blockNumber" | "minutes" | "description" | "intensity";
      value: string;
    }
  | { type: "RESET_BUILDER" };

export function workoutBuilderReducer(
  state: WorkoutBuilderState,
  action: WorkoutBuilderAction
): WorkoutBuilderState {
  switch (action.type) {
    case "SELECT_MODALITY":
      return { ...state, selectedModality: action.modality };

    case "UPDATE_STRENGTH_FIELD":
      return {
        ...state,
        strength: { ...state.strength, [action.field]: action.value }
      };

    case "ADD_STRENGTH_EXERCISE":
      return {
        ...state,
        strength: {
          ...state.strength,
          exercises: [
            ...state.strength.exercises,
            createExercise(state.strength.exercises.length + 1)
          ]
        }
      };

    case "REMOVE_STRENGTH_EXERCISE":
      return {
        ...state,
        strength: {
          ...state.strength,
          exercises: state.strength.exercises.filter(
            (exercise) => exercise.id !== action.exerciseId
          )
        }
      };

    case "UPDATE_STRENGTH_EXERCISE":
      return {
        ...state,
        strength: {
          ...state.strength,
          exercises: state.strength.exercises.map((exercise) =>
            exercise.id === action.exerciseId
              ? { ...exercise, [action.field]: action.value }
              : exercise
          )
        }
      };

    case "ADD_STRENGTH_SET":
      return {
        ...state,
        strength: {
          ...state.strength,
          exercises: state.strength.exercises.map((exercise) =>
            exercise.id === action.exerciseId
              ? {
                  ...exercise,
                  sets: [...exercise.sets, createSet(exercise.sets.length + 1)]
                }
              : exercise
          )
        }
      };

    case "REMOVE_STRENGTH_SET":
      return {
        ...state,
        strength: {
          ...state.strength,
          exercises: state.strength.exercises.map((exercise) =>
            exercise.id === action.exerciseId
              ? {
                  ...exercise,
                  sets: exercise.sets.filter((set) => set.id !== action.setId)
                }
              : exercise
          )
        }
      };

    case "UPDATE_STRENGTH_SET":
      return {
        ...state,
        strength: {
          ...state.strength,
          exercises: state.strength.exercises.map((exercise) =>
            exercise.id === action.exerciseId
              ? {
                  ...exercise,
                  sets: exercise.sets.map((set) =>
                    set.id === action.setId
                      ? { ...set, [action.field]: action.value }
                      : set
                  )
                }
              : exercise
          )
        }
      };

    case "UPDATE_RUNNING_FIELD":
      return {
        ...state,
        running: { ...state.running, [action.field]: action.value }
      };

    case "ADD_RUNNING_BLOCK":
      return {
        ...state,
        running: {
          ...state.running,
          blocks: [...state.running.blocks, createRunningBlock(state.running.blocks.length + 1)]
        }
      };

    case "REMOVE_RUNNING_BLOCK":
      return {
        ...state,
        running: {
          ...state.running,
          blocks: state.running.blocks.filter((block) => block.id !== action.blockId)
        }
      };

    case "UPDATE_RUNNING_BLOCK":
      return {
        ...state,
        running: {
          ...state.running,
          blocks: state.running.blocks.map((block) =>
            block.id === action.blockId
              ? {
                  ...block,
                  [action.field]:
                    action.field === "phase"
                      ? (action.value as RunningPhaseType)
                      : action.value
                }
              : block
          )
        }
      };

    case "ADD_RUNNING_TARGET":
      return {
        ...state,
        running: {
          ...state.running,
          blocks: state.running.blocks.map((block) =>
            block.id === action.blockId
              ? { ...block, targets: [...block.targets, createRunningTarget("distance")] }
              : block
          )
        }
      };

    case "REMOVE_RUNNING_TARGET":
      return {
        ...state,
        running: {
          ...state.running,
          blocks: state.running.blocks.map((block) =>
            block.id === action.blockId
              ? {
                  ...block,
                  targets: block.targets.filter((target) => target.id !== action.targetId)
                }
              : block
          )
        }
      };

    case "UPDATE_RUNNING_TARGET":
      return {
        ...state,
        running: {
          ...state.running,
          blocks: state.running.blocks.map((block) =>
            block.id === action.blockId
              ? {
                  ...block,
                  targets: block.targets.map((target) =>
                    target.id === action.targetId
                      ? {
                          ...target,
                          [action.field]:
                            action.field === "zone"
                              ? (action.value as RunningIntensityZone)
                              : action.field === "mode"
                              ? (action.value as RunningTargetMode)
                              : action.value
                        }
                      : target
                  )
                }
              : block
          )
        }
      };

    case "UPDATE_MARTIAL_FIELD":
      return {
        ...state,
        martialArts: {
          ...state.martialArts,
          [action.field]:
            action.field === "discipline"
              ? (action.value as MartialArtsDiscipline)
              : action.value
        }
      };

    case "ADD_MARTIAL_BLOCK":
      return {
        ...state,
        martialArts: {
          ...state.martialArts,
          blocks: [
            ...state.martialArts.blocks,
            createMartialArtsBlock(state.martialArts.blocks.length + 1)
          ]
        }
      };

    case "REMOVE_MARTIAL_BLOCK":
      return {
        ...state,
        martialArts: {
          ...state.martialArts,
          blocks: state.martialArts.blocks.filter((block) => block.id !== action.blockId)
        }
      };

    case "UPDATE_MARTIAL_BLOCK":
      return {
        ...state,
        martialArts: {
          ...state.martialArts,
          blocks: state.martialArts.blocks.map((block) =>
            block.id === action.blockId
              ? { ...block, [action.field]: action.value }
              : block
          )
        }
      };

    case "RESET_BUILDER":
      return initialWorkoutBuilderState;

    default:
      return state;
  }
}

export function selectCurrentWorkoutDraft(
  state: WorkoutBuilderState
): WorkoutBuilderResult {
  if (state.selectedModality === "running") return state.running;
  if (state.selectedModality === "martialArts") return state.martialArts;
  return state.strength;
}
