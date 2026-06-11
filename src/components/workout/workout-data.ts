export type ExerciseDifficulty = 'beginner' | 'intermediate' | 'pro';

export interface ExerciseEntry {
  name: string;
  sets: number;
  reps: string;
  muscle: string;
  type: string;
  difficulty: ExerciseDifficulty;
  primaryMuscles: { name: string; percentage: number }[];
  secondaryMuscles: { name: string; percentage: number }[];
}

export interface DaySplit {
  day: string;
  label: string;
  exercises: ExerciseEntry[];
}

type PlanByLevel = Record<ExerciseDifficulty, DaySplit[]>;

const beginner: DaySplit[] = [
  {
    day: 'sunday', label: 'Sunday',
    exercises: [
      { name: 'Bodyweight Squats', sets: 3, reps: '12-15', muscle: 'Legs', type: 'Bodyweight', difficulty: 'beginner', primaryMuscles: [{ name: 'legs', percentage: 70 }, { name: 'glutes', percentage: 20 }], secondaryMuscles: [{ name: 'core', percentage: 10 }] },
      { name: 'Goblet Squats', sets: 3, reps: '10-12', muscle: 'Quads', type: 'Dumbbell', difficulty: 'beginner', primaryMuscles: [{ name: 'legs', percentage: 75 }, { name: 'glutes', percentage: 15 }], secondaryMuscles: [{ name: 'core', percentage: 10 }] },
      { name: 'Leg Press Machine', sets: 3, reps: '12-15', muscle: 'Legs', type: 'Machine', difficulty: 'beginner', primaryMuscles: [{ name: 'legs', percentage: 80 }], secondaryMuscles: [{ name: 'glutes', percentage: 20 }] },
      { name: 'Step Ups (Low Box)', sets: 3, reps: '10/leg', muscle: 'Legs', type: 'Bodyweight', difficulty: 'beginner', primaryMuscles: [{ name: 'legs', percentage: 55 }, { name: 'glutes', percentage: 35 }], secondaryMuscles: [{ name: 'core', percentage: 10 }] },
      { name: 'Glute Bridges', sets: 3, reps: '15-20', muscle: 'Glutes', type: 'Bodyweight', difficulty: 'beginner', primaryMuscles: [{ name: 'glutes', percentage: 75 }], secondaryMuscles: [{ name: 'legs', percentage: 20 }, { name: 'core', percentage: 5 }] },
      { name: 'Calf Raises (Standing)', sets: 3, reps: '15-20', muscle: 'Calves', type: 'Bodyweight', difficulty: 'beginner', primaryMuscles: [{ name: 'legs', percentage: 90 }], secondaryMuscles: [] },
      { name: 'Plank', sets: 3, reps: '30s', muscle: 'Core', type: 'Bodyweight', difficulty: 'beginner', primaryMuscles: [{ name: 'core', percentage: 85 }], secondaryMuscles: [{ name: 'back', percentage: 15 }] },
    ],
  },
  {
    day: 'monday', label: 'Monday',
    exercises: [
      { name: 'Pushups', sets: 3, reps: '8-12', muscle: 'Chest', type: 'Bodyweight', difficulty: 'beginner', primaryMuscles: [{ name: 'chest', percentage: 70 }], secondaryMuscles: [{ name: 'triceps', percentage: 20 }, { name: 'shoulders', percentage: 10 }] },
      { name: 'Dumbbell Bench Press', sets: 3, reps: '10-12', muscle: 'Chest', type: 'Dumbbell', difficulty: 'beginner', primaryMuscles: [{ name: 'chest', percentage: 80 }, { name: 'triceps', percentage: 15 }], secondaryMuscles: [{ name: 'shoulders', percentage: 5 }] },
      { name: 'Machine Chest Press', sets: 3, reps: '12-15', muscle: 'Chest', type: 'Machine', difficulty: 'beginner', primaryMuscles: [{ name: 'chest', percentage: 80 }], secondaryMuscles: [{ name: 'triceps', percentage: 15 }, { name: 'shoulders', percentage: 5 }] },
      { name: 'Knee Pushups', sets: 3, reps: '10-15', muscle: 'Chest', type: 'Bodyweight', difficulty: 'beginner', primaryMuscles: [{ name: 'chest', percentage: 65 }], secondaryMuscles: [{ name: 'triceps', percentage: 25 }, { name: 'shoulders', percentage: 10 }] },
      { name: 'Tricep Bench Dips', sets: 3, reps: '10-12', muscle: 'Triceps', type: 'Bodyweight', difficulty: 'beginner', primaryMuscles: [{ name: 'triceps', percentage: 70 }], secondaryMuscles: [{ name: 'chest', percentage: 20 }, { name: 'shoulders', percentage: 10 }] },
      { name: 'Overhead Tricep Extension (Dumbbell)', sets: 3, reps: '12-15', muscle: 'Triceps', type: 'Dumbbell', difficulty: 'beginner', primaryMuscles: [{ name: 'triceps', percentage: 80 }], secondaryMuscles: [{ name: 'chest', percentage: 20 }] },
    ],
  },
  {
    day: 'tuesday', label: 'Tuesday',
    exercises: [
      { name: 'Lat Pulldowns', sets: 3, reps: '10-12', muscle: 'Back', type: 'Machine', difficulty: 'beginner', primaryMuscles: [{ name: 'back', percentage: 75 }], secondaryMuscles: [{ name: 'biceps', percentage: 20 }, { name: 'core', percentage: 5 }] },
      { name: 'Seated Cable Rows', sets: 3, reps: '10-12', muscle: 'Back', type: 'Cable', difficulty: 'beginner', primaryMuscles: [{ name: 'back', percentage: 75 }], secondaryMuscles: [{ name: 'biceps', percentage: 20 }, { name: 'core', percentage: 5 }] },
      { name: 'Dumbbell Rows (Supported)', sets: 3, reps: '10-12/arm', muscle: 'Back', type: 'Dumbbell', difficulty: 'beginner', primaryMuscles: [{ name: 'back', percentage: 70 }], secondaryMuscles: [{ name: 'biceps', percentage: 25 }, { name: 'core', percentage: 5 }] },
      { name: 'Dumbbell Bicep Curls', sets: 3, reps: '10-12', muscle: 'Biceps', type: 'Dumbbell', difficulty: 'beginner', primaryMuscles: [{ name: 'biceps', percentage: 80 }], secondaryMuscles: [{ name: 'forearms', percentage: 20 }] },
      { name: 'Hammer Curls', sets: 3, reps: '12-15', muscle: 'Biceps', type: 'Dumbbell', difficulty: 'beginner', primaryMuscles: [{ name: 'biceps', percentage: 75 }], secondaryMuscles: [{ name: 'forearms', percentage: 25 }] },
      { name: 'Face Pulls', sets: 2, reps: '15-20', muscle: 'Rear Delts', type: 'Cable', difficulty: 'beginner', primaryMuscles: [{ name: 'shoulders', percentage: 70 }], secondaryMuscles: [{ name: 'back', percentage: 30 }] },
    ],
  },
  {
    day: 'wednesday', label: 'Wednesday',
    exercises: [
      { name: 'Walking Lunges (Bodyweight)', sets: 3, reps: '10/leg', muscle: 'Legs', type: 'Bodyweight', difficulty: 'beginner', primaryMuscles: [{ name: 'legs', percentage: 60 }, { name: 'glutes', percentage: 30 }], secondaryMuscles: [{ name: 'core', percentage: 10 }] },
      { name: 'Dumbbell Romanian Deadlifts', sets: 3, reps: '10-12', muscle: 'Hamstrings', type: 'Dumbbell', difficulty: 'beginner', primaryMuscles: [{ name: 'legs', percentage: 65 }, { name: 'glutes', percentage: 20 }], secondaryMuscles: [{ name: 'back', percentage: 15 }] },
      { name: 'Leg Curls Machine', sets: 3, reps: '12-15', muscle: 'Hamstrings', type: 'Machine', difficulty: 'beginner', primaryMuscles: [{ name: 'legs', percentage: 80 }], secondaryMuscles: [{ name: 'glutes', percentage: 20 }] },
      { name: 'Hip Thrusts (Bodyweight)', sets: 3, reps: '15-20', muscle: 'Glutes', type: 'Bodyweight', difficulty: 'beginner', primaryMuscles: [{ name: 'glutes', percentage: 75 }], secondaryMuscles: [{ name: 'legs', percentage: 25 }] },
      { name: 'Seated Calf Raises', sets: 3, reps: '15-20', muscle: 'Calves', type: 'Machine', difficulty: 'beginner', primaryMuscles: [{ name: 'legs', percentage: 85 }], secondaryMuscles: [] },
      { name: 'Russian Twists', sets: 3, reps: '12/side', muscle: 'Core', type: 'Bodyweight', difficulty: 'beginner', primaryMuscles: [{ name: 'core', percentage: 75 }], secondaryMuscles: [{ name: 'back', percentage: 25 }] },
      { name: 'Dead Bug', sets: 3, reps: '10/side', muscle: 'Core', type: 'Bodyweight', difficulty: 'beginner', primaryMuscles: [{ name: 'core', percentage: 80 }], secondaryMuscles: [{ name: 'back', percentage: 20 }] },
    ],
  },
  {
    day: 'thursday', label: 'Thursday',
    exercises: [
      { name: 'Seated Dumbbell Press', sets: 3, reps: '10-12', muscle: 'Shoulders', type: 'Dumbbell', difficulty: 'beginner', primaryMuscles: [{ name: 'shoulders', percentage: 75 }], secondaryMuscles: [{ name: 'triceps', percentage: 20 }, { name: 'traps', percentage: 5 }] },
      { name: 'Dumbbell Lateral Raises', sets: 3, reps: '12-15', muscle: 'Side Delts', type: 'Dumbbell', difficulty: 'beginner', primaryMuscles: [{ name: 'shoulders', percentage: 80 }], secondaryMuscles: [{ name: 'traps', percentage: 20 }] },
      { name: 'Front Plate Raises', sets: 3, reps: '12-15', muscle: 'Front Delts', type: 'Plate', difficulty: 'beginner', primaryMuscles: [{ name: 'shoulders', percentage: 75 }], secondaryMuscles: [{ name: 'chest', percentage: 25 }] },
      { name: 'Dumbbell Shrugs', sets: 3, reps: '12-15', muscle: 'Traps', type: 'Dumbbell', difficulty: 'beginner', primaryMuscles: [{ name: 'traps', percentage: 80 }], secondaryMuscles: [{ name: 'shoulders', percentage: 20 }] },
      { name: 'Band Pull Aparts', sets: 3, reps: '15-20', muscle: 'Rear Delts', type: 'Band', difficulty: 'beginner', primaryMuscles: [{ name: 'shoulders', percentage: 65 }], secondaryMuscles: [{ name: 'back', percentage: 35 }] },
      { name: 'Machine Reverse Flys', sets: 3, reps: '12-15', muscle: 'Rear Delts', type: 'Machine', difficulty: 'beginner', primaryMuscles: [{ name: 'shoulders', percentage: 70 }], secondaryMuscles: [{ name: 'back', percentage: 30 }] },
    ],
  },
  {
    day: 'friday', label: 'Friday',
    exercises: [],
  },
  {
    day: 'saturday', label: 'Saturday',
    exercises: [
      { name: 'Deadlifts (Light)', sets: 3, reps: '8-10', muscle: 'Full Body', type: 'Barbell', difficulty: 'beginner', primaryMuscles: [{ name: 'back', percentage: 50 }, { name: 'legs', percentage: 30 }], secondaryMuscles: [{ name: 'core', percentage: 20 }] },
      { name: 'Assisted Pull-ups', sets: 3, reps: '8-10', muscle: 'Back', type: 'Machine', difficulty: 'beginner', primaryMuscles: [{ name: 'back', percentage: 65 }], secondaryMuscles: [{ name: 'biceps', percentage: 25 }, { name: 'core', percentage: 10 }] },
      { name: 'Cable Pullovers', sets: 3, reps: '12-15', muscle: 'Back', type: 'Cable', difficulty: 'beginner', primaryMuscles: [{ name: 'back', percentage: 70 }], secondaryMuscles: [{ name: 'chest', percentage: 20 }, { name: 'triceps', percentage: 10 }] },
      { name: 'Incline Dumbbell Curls', sets: 3, reps: '10-12', muscle: 'Biceps', type: 'Dumbbell', difficulty: 'beginner', primaryMuscles: [{ name: 'biceps', percentage: 80 }], secondaryMuscles: [{ name: 'forearms', percentage: 20 }] },
      { name: 'Wrist Curls', sets: 3, reps: '15-20', muscle: 'Forearms', type: 'Barbell', difficulty: 'beginner', primaryMuscles: [{ name: 'forearms', percentage: 80 }], secondaryMuscles: [{ name: 'biceps', percentage: 20 }] },
      { name: 'Plank with Arm Reach', sets: 3, reps: '8/side', muscle: 'Core', type: 'Bodyweight', difficulty: 'beginner', primaryMuscles: [{ name: 'core', percentage: 80 }], secondaryMuscles: [{ name: 'back', percentage: 15 }, { name: 'shoulders', percentage: 5 }] },
    ],
  },
];

const intermediate: DaySplit[] = [
  {
    day: 'sunday', label: 'Sunday',
    exercises: [
      { name: 'Barbell Squats', sets: 4, reps: '8-10', muscle: 'Quads', type: 'Barbell', difficulty: 'intermediate', primaryMuscles: [{ name: 'legs', percentage: 75 }, { name: 'glutes', percentage: 15 }], secondaryMuscles: [{ name: 'core', percentage: 10 }] },
      { name: 'Leg Press', sets: 4, reps: '10-12', muscle: 'Quads', type: 'Machine', difficulty: 'intermediate', primaryMuscles: [{ name: 'legs', percentage: 80 }], secondaryMuscles: [{ name: 'glutes', percentage: 20 }] },
      { name: 'Bulgarian Split Squats', sets: 3, reps: '10-12/leg', muscle: 'Quads', type: 'Dumbbell', difficulty: 'intermediate', primaryMuscles: [{ name: 'legs', percentage: 65 }, { name: 'glutes', percentage: 25 }], secondaryMuscles: [{ name: 'core', percentage: 10 }] },
      { name: 'Walking Lunges', sets: 3, reps: '12/leg', muscle: 'Quads', type: 'Dumbbell', difficulty: 'intermediate', primaryMuscles: [{ name: 'legs', percentage: 60 }, { name: 'glutes', percentage: 30 }], secondaryMuscles: [{ name: 'core', percentage: 10 }] },
      { name: 'Leg Extensions', sets: 4, reps: '12-15', muscle: 'Quads', type: 'Machine', difficulty: 'intermediate', primaryMuscles: [{ name: 'legs', percentage: 90 }], secondaryMuscles: [] },
      { name: 'Romanian Deadlifts', sets: 4, reps: '10-12', muscle: 'Hamstrings', type: 'Barbell', difficulty: 'intermediate', primaryMuscles: [{ name: 'legs', percentage: 70 }, { name: 'glutes', percentage: 20 }], secondaryMuscles: [{ name: 'back', percentage: 10 }] },
      { name: 'Lying Leg Curls', sets: 4, reps: '12-15', muscle: 'Hamstrings', type: 'Machine', difficulty: 'intermediate', primaryMuscles: [{ name: 'legs', percentage: 85 }], secondaryMuscles: [{ name: 'glutes', percentage: 15 }] },
      { name: 'Hip Thrusts', sets: 3, reps: '12-15', muscle: 'Glutes', type: 'Barbell', difficulty: 'intermediate', primaryMuscles: [{ name: 'glutes', percentage: 80 }], secondaryMuscles: [{ name: 'legs', percentage: 20 }] },
      { name: 'Standing Calf Raises', sets: 4, reps: '15-20', muscle: 'Calves', type: 'Machine', difficulty: 'intermediate', primaryMuscles: [{ name: 'legs', percentage: 90 }], secondaryMuscles: [] },
      { name: 'Seated Calf Raises', sets: 3, reps: '15-20', muscle: 'Calves', type: 'Machine', difficulty: 'intermediate', primaryMuscles: [{ name: 'legs', percentage: 85 }], secondaryMuscles: [] },
      { name: 'Sled Pushes', sets: 3, reps: '30m', muscle: 'Full Legs', type: 'Machine', difficulty: 'intermediate', primaryMuscles: [{ name: 'legs', percentage: 60 }, { name: 'glutes', percentage: 20 }], secondaryMuscles: [{ name: 'core', percentage: 20 }] },
      { name: 'Plank', sets: 3, reps: '60s', muscle: 'Core', type: 'Bodyweight', difficulty: 'intermediate', primaryMuscles: [{ name: 'core', percentage: 85 }], secondaryMuscles: [{ name: 'back', percentage: 15 }] },
    ],
  },
  {
    day: 'monday', label: 'Monday',
    exercises: [
      { name: 'Barbell Bench Press', sets: 4, reps: '8-10', muscle: 'Chest', type: 'Barbell', difficulty: 'intermediate', primaryMuscles: [{ name: 'chest', percentage: 80 }, { name: 'triceps', percentage: 15 }], secondaryMuscles: [{ name: 'shoulders', percentage: 5 }] },
      { name: 'Incline Dumbbell Press', sets: 4, reps: '10-12', muscle: 'Upper Chest', type: 'Dumbbell', difficulty: 'intermediate', primaryMuscles: [{ name: 'chest', percentage: 85 }], secondaryMuscles: [{ name: 'shoulders', percentage: 10 }, { name: 'triceps', percentage: 5 }] },
      { name: 'Decline Bench Press', sets: 3, reps: '10-12', muscle: 'Lower Chest', type: 'Barbell', difficulty: 'intermediate', primaryMuscles: [{ name: 'chest', percentage: 80 }], secondaryMuscles: [{ name: 'triceps', percentage: 15 }, { name: 'shoulders', percentage: 5 }] },
      { name: 'Cable Flys', sets: 3, reps: '12-15', muscle: 'Chest', type: 'Cable', difficulty: 'intermediate', primaryMuscles: [{ name: 'chest', percentage: 90 }], secondaryMuscles: [{ name: 'shoulders', percentage: 10 }] },
      { name: 'Pec Deck Machine', sets: 3, reps: '12-15', muscle: 'Chest', type: 'Machine', difficulty: 'intermediate', primaryMuscles: [{ name: 'chest', percentage: 85 }], secondaryMuscles: [{ name: 'shoulders', percentage: 15 }] },
      { name: 'Dips', sets: 3, reps: '10-12', muscle: 'Chest/Triceps', type: 'Bodyweight', difficulty: 'intermediate', primaryMuscles: [{ name: 'chest', percentage: 50 }, { name: 'triceps', percentage: 40 }], secondaryMuscles: [{ name: 'shoulders', percentage: 10 }] },
      { name: 'Close-Grip Bench Press', sets: 3, reps: '8-10', muscle: 'Triceps', type: 'Barbell', difficulty: 'intermediate', primaryMuscles: [{ name: 'triceps', percentage: 70 }], secondaryMuscles: [{ name: 'chest', percentage: 20 }, { name: 'shoulders', percentage: 10 }] },
      { name: 'Overhead Tricep Extension', sets: 3, reps: '12-15', muscle: 'Triceps', type: 'Dumbbell', difficulty: 'intermediate', primaryMuscles: [{ name: 'triceps', percentage: 85 }], secondaryMuscles: [{ name: 'chest', percentage: 15 }] },
      { name: 'Tricep Pushdowns', sets: 3, reps: '12-15', muscle: 'Triceps', type: 'Cable', difficulty: 'intermediate', primaryMuscles: [{ name: 'triceps', percentage: 90 }], secondaryMuscles: [{ name: 'chest', percentage: 10 }] },
      { name: 'Skull Crushers', sets: 3, reps: '10-12', muscle: 'Triceps', type: 'Barbell', difficulty: 'intermediate', primaryMuscles: [{ name: 'triceps', percentage: 80 }], secondaryMuscles: [{ name: 'chest', percentage: 15 }, { name: 'shoulders', percentage: 5 }] },
      { name: 'Pushups', sets: 3, reps: '15-20', muscle: 'Chest', type: 'Bodyweight', difficulty: 'intermediate', primaryMuscles: [{ name: 'chest', percentage: 70 }], secondaryMuscles: [{ name: 'triceps', percentage: 20 }, { name: 'shoulders', percentage: 10 }] },
      { name: 'Cable Crossovers', sets: 3, reps: '15-20', muscle: 'Chest', type: 'Cable', difficulty: 'intermediate', primaryMuscles: [{ name: 'chest', percentage: 85 }], secondaryMuscles: [{ name: 'shoulders', percentage: 15 }] },
    ],
  },
  {
    day: 'tuesday', label: 'Tuesday',
    exercises: [
      { name: 'Deadlifts', sets: 4, reps: '6-8', muscle: 'Back', type: 'Barbell', difficulty: 'intermediate', primaryMuscles: [{ name: 'back', percentage: 60 }, { name: 'legs', percentage: 30 }], secondaryMuscles: [{ name: 'core', percentage: 10 }] },
      { name: 'Pull-ups', sets: 4, reps: '8-10', muscle: 'Back', type: 'Bodyweight', difficulty: 'intermediate', primaryMuscles: [{ name: 'back', percentage: 70 }], secondaryMuscles: [{ name: 'biceps', percentage: 20 }, { name: 'core', percentage: 10 }] },
      { name: 'Barbell Rows', sets: 4, reps: '8-10', muscle: 'Back', type: 'Barbell', difficulty: 'intermediate', primaryMuscles: [{ name: 'back', percentage: 80 }], secondaryMuscles: [{ name: 'biceps', percentage: 15 }, { name: 'core', percentage: 5 }] },
      { name: 'Lat Pulldowns', sets: 3, reps: '10-12', muscle: 'Back', type: 'Cable', difficulty: 'intermediate', primaryMuscles: [{ name: 'back', percentage: 75 }], secondaryMuscles: [{ name: 'biceps', percentage: 20 }, { name: 'core', percentage: 5 }] },
      { name: 'Seated Cable Rows', sets: 3, reps: '10-12', muscle: 'Back', type: 'Cable', difficulty: 'intermediate', primaryMuscles: [{ name: 'back', percentage: 80 }], secondaryMuscles: [{ name: 'biceps', percentage: 15 }, { name: 'core', percentage: 5 }] },
      { name: 'T-Bar Rows', sets: 3, reps: '10-12', muscle: 'Back', type: 'Barbell', difficulty: 'intermediate', primaryMuscles: [{ name: 'back', percentage: 80 }], secondaryMuscles: [{ name: 'biceps', percentage: 15 }, { name: 'core', percentage: 5 }] },
      { name: 'Dumbbell Rows', sets: 3, reps: '10-12/arm', muscle: 'Back', type: 'Dumbbell', difficulty: 'intermediate', primaryMuscles: [{ name: 'back', percentage: 75 }], secondaryMuscles: [{ name: 'biceps', percentage: 20 }, { name: 'core', percentage: 5 }] },
      { name: 'Barbell Curls', sets: 4, reps: '10-12', muscle: 'Biceps', type: 'Barbell', difficulty: 'intermediate', primaryMuscles: [{ name: 'biceps', percentage: 85 }], secondaryMuscles: [{ name: 'forearms', percentage: 15 }] },
      { name: 'Hammer Curls', sets: 3, reps: '12-15', muscle: 'Biceps', type: 'Dumbbell', difficulty: 'intermediate', primaryMuscles: [{ name: 'biceps', percentage: 80 }], secondaryMuscles: [{ name: 'forearms', percentage: 20 }] },
      { name: 'Preacher Curls', sets: 3, reps: '10-12', muscle: 'Biceps', type: 'Barbell', difficulty: 'intermediate', primaryMuscles: [{ name: 'biceps', percentage: 85 }], secondaryMuscles: [{ name: 'forearms', percentage: 15 }] },
      { name: 'Cable Curls', sets: 3, reps: '12-15', muscle: 'Biceps', type: 'Cable', difficulty: 'intermediate', primaryMuscles: [{ name: 'biceps', percentage: 80 }], secondaryMuscles: [{ name: 'forearms', percentage: 20 }] },
      { name: 'Farmer Walks', sets: 3, reps: '30m', muscle: 'Forearms', type: 'Dumbbell', difficulty: 'intermediate', primaryMuscles: [{ name: 'forearms', percentage: 60 }, { name: 'biceps', percentage: 20 }], secondaryMuscles: [{ name: 'core', percentage: 20 }] },
    ],
  },
  {
    day: 'wednesday', label: 'Wednesday',
    exercises: [
      { name: 'Front Squats', sets: 4, reps: '8-10', muscle: 'Quads', type: 'Barbell', difficulty: 'intermediate', primaryMuscles: [{ name: 'legs', percentage: 75 }, { name: 'core', percentage: 15 }], secondaryMuscles: [{ name: 'glutes', percentage: 10 }] },
      { name: 'Hack Squats', sets: 3, reps: '10-12', muscle: 'Quads', type: 'Machine', difficulty: 'intermediate', primaryMuscles: [{ name: 'legs', percentage: 80 }], secondaryMuscles: [{ name: 'glutes', percentage: 20 }] },
      { name: 'Reverse Lunges', sets: 3, reps: '10-12/leg', muscle: 'Legs', type: 'Dumbbell', difficulty: 'intermediate', primaryMuscles: [{ name: 'legs', percentage: 60 }, { name: 'glutes', percentage: 25 }], secondaryMuscles: [{ name: 'core', percentage: 15 }] },
      { name: 'Step Ups', sets: 3, reps: '10-12/leg', muscle: 'Quads/Glutes', type: 'Dumbbell', difficulty: 'intermediate', primaryMuscles: [{ name: 'legs', percentage: 55 }, { name: 'glutes', percentage: 35 }], secondaryMuscles: [{ name: 'core', percentage: 10 }] },
      { name: 'Nordic Curls', sets: 3, reps: '8-10', muscle: 'Hamstrings', type: 'Bodyweight', difficulty: 'intermediate', primaryMuscles: [{ name: 'legs', percentage: 85 }], secondaryMuscles: [{ name: 'glutes', percentage: 15 }] },
      { name: 'Glute Ham Raise', sets: 3, reps: '10-12', muscle: 'Hamstrings', type: 'Machine', difficulty: 'intermediate', primaryMuscles: [{ name: 'legs', percentage: 80 }], secondaryMuscles: [{ name: 'glutes', percentage: 15 }, { name: 'back', percentage: 5 }] },
      { name: 'Good Mornings', sets: 3, reps: '10-12', muscle: 'Hamstrings', type: 'Barbell', difficulty: 'intermediate', primaryMuscles: [{ name: 'legs', percentage: 50 }], secondaryMuscles: [{ name: 'back', percentage: 40 }, { name: 'core', percentage: 10 }] },
      { name: 'Donkey Calf Raises', sets: 4, reps: '15-20', muscle: 'Calves', type: 'Machine', difficulty: 'intermediate', primaryMuscles: [{ name: 'legs', percentage: 90 }], secondaryMuscles: [] },
      { name: 'Box Jumps', sets: 3, reps: '8-10', muscle: 'Legs', type: 'Bodyweight', difficulty: 'intermediate', primaryMuscles: [{ name: 'legs', percentage: 60 }, { name: 'glutes', percentage: 30 }], secondaryMuscles: [{ name: 'core', percentage: 10 }] },
      { name: 'Wall Sit', sets: 3, reps: '60s', muscle: 'Quads', type: 'Bodyweight', difficulty: 'intermediate', primaryMuscles: [{ name: 'legs', percentage: 85 }], secondaryMuscles: [{ name: 'glutes', percentage: 10 }, { name: 'core', percentage: 5 }] },
      { name: 'Cable Pull Through', sets: 3, reps: '12-15', muscle: 'Glutes', type: 'Cable', difficulty: 'intermediate', primaryMuscles: [{ name: 'glutes', percentage: 75 }], secondaryMuscles: [{ name: 'back', percentage: 15 }, { name: 'legs', percentage: 10 }] },
      { name: 'Russian Twists', sets: 3, reps: '20/side', muscle: 'Core', type: 'Bodyweight', difficulty: 'intermediate', primaryMuscles: [{ name: 'core', percentage: 80 }], secondaryMuscles: [{ name: 'back', percentage: 20 }] },
    ],
  },
  {
    day: 'thursday', label: 'Thursday',
    exercises: [
      { name: 'Overhead Press', sets: 4, reps: '8-10', muscle: 'Shoulders', type: 'Barbell', difficulty: 'intermediate', primaryMuscles: [{ name: 'shoulders', percentage: 75 }], secondaryMuscles: [{ name: 'triceps', percentage: 15 }, { name: 'chest', percentage: 10 }] },
      { name: 'Seated Dumbbell Press', sets: 4, reps: '10-12', muscle: 'Shoulders', type: 'Dumbbell', difficulty: 'intermediate', primaryMuscles: [{ name: 'shoulders', percentage: 80 }], secondaryMuscles: [{ name: 'triceps', percentage: 15 }, { name: 'traps', percentage: 5 }] },
      { name: 'Arnold Press', sets: 3, reps: '10-12', muscle: 'Shoulders', type: 'Dumbbell', difficulty: 'intermediate', primaryMuscles: [{ name: 'shoulders', percentage: 85 }], secondaryMuscles: [{ name: 'triceps', percentage: 10 }, { name: 'traps', percentage: 5 }] },
      { name: 'Lateral Raises', sets: 4, reps: '12-15', muscle: 'Side Delts', type: 'Dumbbell', difficulty: 'intermediate', primaryMuscles: [{ name: 'shoulders', percentage: 85 }], secondaryMuscles: [{ name: 'traps', percentage: 15 }] },
      { name: 'Front Raises', sets: 3, reps: '12-15', muscle: 'Front Delts', type: 'Dumbbell', difficulty: 'intermediate', primaryMuscles: [{ name: 'shoulders', percentage: 80 }], secondaryMuscles: [{ name: 'chest', percentage: 20 }] },
      { name: 'Face Pulls', sets: 3, reps: '15-20', muscle: 'Rear Delts', type: 'Cable', difficulty: 'intermediate', primaryMuscles: [{ name: 'shoulders', percentage: 80 }], secondaryMuscles: [{ name: 'back', percentage: 20 }] },
      { name: 'Reverse Flys', sets: 3, reps: '12-15', muscle: 'Rear Delts', type: 'Dumbbell', difficulty: 'intermediate', primaryMuscles: [{ name: 'shoulders', percentage: 75 }], secondaryMuscles: [{ name: 'back', percentage: 25 }] },
      { name: 'Shrugs', sets: 4, reps: '12-15', muscle: 'Traps', type: 'Dumbbell', difficulty: 'intermediate', primaryMuscles: [{ name: 'traps', percentage: 85 }], secondaryMuscles: [{ name: 'shoulders', percentage: 15 }] },
      { name: 'Upright Rows', sets: 3, reps: '10-12', muscle: 'Traps/Shoulders', type: 'Barbell', difficulty: 'intermediate', primaryMuscles: [{ name: 'traps', percentage: 50 }, { name: 'shoulders', percentage: 40 }], secondaryMuscles: [{ name: 'biceps', percentage: 10 }] },
      { name: 'Cable Lateral Raises', sets: 3, reps: '12-15', muscle: 'Side Delts', type: 'Cable', difficulty: 'intermediate', primaryMuscles: [{ name: 'shoulders', percentage: 85 }], secondaryMuscles: [{ name: 'traps', percentage: 15 }] },
      { name: 'Plate Front Raises', sets: 3, reps: '15-20', muscle: 'Front Delts', type: 'Plate', difficulty: 'intermediate', primaryMuscles: [{ name: 'shoulders', percentage: 80 }], secondaryMuscles: [{ name: 'chest', percentage: 20 }] },
      { name: 'Band Pull Aparts', sets: 3, reps: '15-20', muscle: 'Rear Delts', type: 'Band', difficulty: 'intermediate', primaryMuscles: [{ name: 'shoulders', percentage: 70 }], secondaryMuscles: [{ name: 'back', percentage: 30 }] },
    ],
  },
  {
    day: 'friday', label: 'Friday',
    exercises: [],
  },
  {
    day: 'saturday', label: 'Saturday',
    exercises: [
      { name: 'Sumo Deadlifts', sets: 4, reps: '6-8', muscle: 'Back/Legs', type: 'Barbell', difficulty: 'intermediate', primaryMuscles: [{ name: 'back', percentage: 50 }, { name: 'legs', percentage: 35 }], secondaryMuscles: [{ name: 'glutes', percentage: 15 }] },
      { name: 'Rack Pulls', sets: 3, reps: '6-8', muscle: 'Back', type: 'Barbell', difficulty: 'intermediate', primaryMuscles: [{ name: 'back', percentage: 70 }], secondaryMuscles: [{ name: 'legs', percentage: 20 }, { name: 'core', percentage: 10 }] },
      { name: 'Chinups', sets: 3, reps: '8-10', muscle: 'Back/Biceps', type: 'Bodyweight', difficulty: 'intermediate', primaryMuscles: [{ name: 'back', percentage: 60 }, { name: 'biceps', percentage: 30 }], secondaryMuscles: [{ name: 'core', percentage: 10 }] },
      { name: 'V-Bar Pulldowns', sets: 3, reps: '10-12', muscle: 'Back', type: 'Cable', difficulty: 'intermediate', primaryMuscles: [{ name: 'back', percentage: 75 }], secondaryMuscles: [{ name: 'biceps', percentage: 20 }, { name: 'core', percentage: 5 }] },
      { name: 'Chest Supported Row', sets: 3, reps: '10-12', muscle: 'Back', type: 'Machine', difficulty: 'intermediate', primaryMuscles: [{ name: 'back', percentage: 80 }], secondaryMuscles: [{ name: 'biceps', percentage: 15 }, { name: 'core', percentage: 5 }] },
      { name: 'Single Arm Cable Row', sets: 3, reps: '12-15/arm', muscle: 'Back', type: 'Cable', difficulty: 'intermediate', primaryMuscles: [{ name: 'back', percentage: 75 }], secondaryMuscles: [{ name: 'biceps', percentage: 20 }, { name: 'core', percentage: 5 }] },
      { name: 'Hyperextensions', sets: 3, reps: '12-15', muscle: 'Lower Back', type: 'Bodyweight', difficulty: 'intermediate', primaryMuscles: [{ name: 'back', percentage: 80 }], secondaryMuscles: [{ name: 'glutes', percentage: 20 }] },
      { name: 'Incline Dumbbell Curls', sets: 3, reps: '10-12', muscle: 'Biceps', type: 'Dumbbell', difficulty: 'intermediate', primaryMuscles: [{ name: 'biceps', percentage: 85 }], secondaryMuscles: [{ name: 'forearms', percentage: 15 }] },
      { name: 'Concentration Curls', sets: 3, reps: '12-15', muscle: 'Biceps', type: 'Dumbbell', difficulty: 'intermediate', primaryMuscles: [{ name: 'biceps', percentage: 80 }], secondaryMuscles: [{ name: 'forearms', percentage: 20 }] },
      { name: 'Wrist Curls', sets: 3, reps: '15-20', muscle: 'Forearms', type: 'Barbell', difficulty: 'intermediate', primaryMuscles: [{ name: 'forearms', percentage: 85 }], secondaryMuscles: [{ name: 'biceps', percentage: 15 }] },
      { name: 'Reverse Wrist Curls', sets: 3, reps: '15-20', muscle: 'Forearms', type: 'Barbell', difficulty: 'intermediate', primaryMuscles: [{ name: 'forearms', percentage: 80 }], secondaryMuscles: [{ name: 'biceps', percentage: 20 }] },
      { name: 'Hanging Leg Raises', sets: 3, reps: '12-15', muscle: 'Core', type: 'Bodyweight', difficulty: 'intermediate', primaryMuscles: [{ name: 'core', percentage: 85 }], secondaryMuscles: [{ name: 'back', percentage: 10 }, { name: 'legs', percentage: 5 }] },
    ],
  },
];

const pro: DaySplit[] = [
  {
    day: 'sunday', label: 'Sunday',
    exercises: [
      { name: 'Pause Squats (3s)', sets: 4, reps: '6-8', muscle: 'Quads', type: 'Barbell', difficulty: 'pro', primaryMuscles: [{ name: 'legs', percentage: 80 }, { name: 'core', percentage: 15 }], secondaryMuscles: [{ name: 'glutes', percentage: 5 }] },
      { name: 'Front Squats + Push Press', sets: 4, reps: '6-8', muscle: 'Quads/Shoulders', type: 'Barbell', difficulty: 'pro', primaryMuscles: [{ name: 'legs', percentage: 60 }, { name: 'shoulders', percentage: 25 }], secondaryMuscles: [{ name: 'core', percentage: 15 }] },
      { name: 'Belt Squats', sets: 3, reps: '10-12', muscle: 'Quads', type: 'Machine', difficulty: 'pro', primaryMuscles: [{ name: 'legs', percentage: 85 }], secondaryMuscles: [{ name: 'glutes', percentage: 15 }] },
      { name: 'Bulgarian Split Squats (Deficit)', sets: 3, reps: '8-10/leg', muscle: 'Quads', type: 'Dumbbell', difficulty: 'pro', primaryMuscles: [{ name: 'legs', percentage: 70 }, { name: 'glutes', percentage: 20 }], secondaryMuscles: [{ name: 'core', percentage: 10 }] },
      { name: 'Pistol Squat Progressions', sets: 3, reps: '6-8/leg', muscle: 'Quads', type: 'Bodyweight', difficulty: 'pro', primaryMuscles: [{ name: 'legs', percentage: 80 }], secondaryMuscles: [{ name: 'glutes', percentage: 15 }, { name: 'core', percentage: 5 }] },
      { name: 'Romanian Deadlifts (Deficit)', sets: 4, reps: '8-10', muscle: 'Hamstrings', type: 'Barbell', difficulty: 'pro', primaryMuscles: [{ name: 'legs', percentage: 75 }, { name: 'glutes', percentage: 15 }], secondaryMuscles: [{ name: 'back', percentage: 10 }] },
      { name: 'Nordic Hamstring Curls', sets: 3, reps: '6-8', muscle: 'Hamstrings', type: 'Bodyweight', difficulty: 'pro', primaryMuscles: [{ name: 'legs', percentage: 90 }], secondaryMuscles: [{ name: 'glutes', percentage: 10 }] },
      { name: 'Barbell Hip Thrusts', sets: 4, reps: '10-12', muscle: 'Glutes', type: 'Barbell', difficulty: 'pro', primaryMuscles: [{ name: 'glutes', percentage: 85 }], secondaryMuscles: [{ name: 'legs', percentage: 15 }] },
      { name: 'Weighted Calf Raises', sets: 5, reps: '10-15', muscle: 'Calves', type: 'Barbell', difficulty: 'pro', primaryMuscles: [{ name: 'legs', percentage: 90 }], secondaryMuscles: [] },
      { name: 'Sled Drags', sets: 4, reps: '40m', muscle: 'Full Legs', type: 'Machine', difficulty: 'pro', primaryMuscles: [{ name: 'legs', percentage: 70 }, { name: 'glutes', percentage: 20 }], secondaryMuscles: [{ name: 'core', percentage: 10 }] },
      { name: 'Dragon Flag', sets: 3, reps: '8-10', muscle: 'Core', type: 'Bodyweight', difficulty: 'pro', primaryMuscles: [{ name: 'core', percentage: 90 }], secondaryMuscles: [{ name: 'back', percentage: 10 }] },
      { name: 'Ab Wheel Rollouts', sets: 3, reps: '12-15', muscle: 'Core', type: 'Bodyweight', difficulty: 'pro', primaryMuscles: [{ name: 'core', percentage: 85 }], secondaryMuscles: [{ name: 'back', percentage: 10 }, { name: 'shoulders', percentage: 5 }] },
      { name: 'Pallof Press', sets: 3, reps: '12/side', muscle: 'Core', type: 'Cable', difficulty: 'pro', primaryMuscles: [{ name: 'core', percentage: 80 }], secondaryMuscles: [{ name: 'shoulders', percentage: 20 }] },
    ],
  },
  {
    day: 'monday', label: 'Monday',
    exercises: [
      { name: 'Competition Bench Press', sets: 5, reps: '5-8', muscle: 'Chest', type: 'Barbell', difficulty: 'pro', primaryMuscles: [{ name: 'chest', percentage: 85 }, { name: 'triceps', percentage: 10 }], secondaryMuscles: [{ name: 'shoulders', percentage: 5 }] },
      { name: 'Spoto Press', sets: 4, reps: '8-10', muscle: 'Chest', type: 'Barbell', difficulty: 'pro', primaryMuscles: [{ name: 'chest', percentage: 85 }], secondaryMuscles: [{ name: 'triceps', percentage: 10 }, { name: 'shoulders', percentage: 5 }] },
      { name: 'Incline Bench (30°)', sets: 4, reps: '8-10', muscle: 'Upper Chest', type: 'Barbell', difficulty: 'pro', primaryMuscles: [{ name: 'chest', percentage: 85 }], secondaryMuscles: [{ name: 'shoulders', percentage: 10 }, { name: 'triceps', percentage: 5 }] },
      { name: 'Dumbbell Flys (Flat)', sets: 3, reps: '10-12', muscle: 'Chest', type: 'Dumbbell', difficulty: 'pro', primaryMuscles: [{ name: 'chest', percentage: 90 }], secondaryMuscles: [{ name: 'shoulders', percentage: 10 }] },
      { name: 'Cable Crossovers (Low to High)', sets: 3, reps: '12-15', muscle: 'Upper Chest', type: 'Cable', difficulty: 'pro', primaryMuscles: [{ name: 'chest', percentage: 85 }], secondaryMuscles: [{ name: 'shoulders', percentage: 15 }] },
      { name: 'Weighted Dips', sets: 4, reps: '8-10', muscle: 'Chest/Triceps', type: 'Bodyweight', difficulty: 'pro', primaryMuscles: [{ name: 'chest', percentage: 50 }, { name: 'triceps', percentage: 40 }], secondaryMuscles: [{ name: 'shoulders', percentage: 10 }] },
      { name: 'JM Press', sets: 3, reps: '8-10', muscle: 'Triceps', type: 'Barbell', difficulty: 'pro', primaryMuscles: [{ name: 'triceps', percentage: 75 }], secondaryMuscles: [{ name: 'chest', percentage: 20 }, { name: 'shoulders', percentage: 5 }] },
      { name: 'EZ Bar French Press', sets: 3, reps: '10-12', muscle: 'Triceps', type: 'Barbell', difficulty: 'pro', primaryMuscles: [{ name: 'triceps', percentage: 85 }], secondaryMuscles: [{ name: 'chest', percentage: 15 }] },
      { name: 'Tricep Rope Pushdowns', sets: 4, reps: '12-15', muscle: 'Triceps', type: 'Cable', difficulty: 'pro', primaryMuscles: [{ name: 'triceps', percentage: 90 }], secondaryMuscles: [{ name: 'chest', percentage: 10 }] },
      { name: 'One Arm Overhead Ext', sets: 3, reps: '12-15/arm', muscle: 'Triceps', type: 'Dumbbell', difficulty: 'pro', primaryMuscles: [{ name: 'triceps', percentage: 85 }], secondaryMuscles: [{ name: 'shoulders', percentage: 15 }] },
      { name: 'Floor Press', sets: 3, reps: '10-12', muscle: 'Chest', type: 'Barbell', difficulty: 'pro', primaryMuscles: [{ name: 'chest', percentage: 75 }], secondaryMuscles: [{ name: 'triceps', percentage: 20 }, { name: 'shoulders', percentage: 5 }] },
      { name: 'Svend Press', sets: 3, reps: '15-20', muscle: 'Chest', type: 'Plate', difficulty: 'pro', primaryMuscles: [{ name: 'chest', percentage: 85 }], secondaryMuscles: [{ name: 'triceps', percentage: 15 }] },
      { name: 'Pushups (Weighted)', sets: 3, reps: '15-20', muscle: 'Chest', type: 'Bodyweight', difficulty: 'pro', primaryMuscles: [{ name: 'chest', percentage: 70 }], secondaryMuscles: [{ name: 'triceps', percentage: 20 }, { name: 'shoulders', percentage: 10 }] },
    ],
  },
  {
    day: 'tuesday', label: 'Tuesday',
    exercises: [
      { name: 'Conventional Deadlifts (Heavy)', sets: 5, reps: '3-5', muscle: 'Full Posterior', type: 'Barbell', difficulty: 'pro', primaryMuscles: [{ name: 'back', percentage: 55 }, { name: 'legs', percentage: 30 }], secondaryMuscles: [{ name: 'core', percentage: 10 }, { name: 'forearms', percentage: 5 }] },
      { name: 'Deficit Deadlifts', sets: 3, reps: '5-6', muscle: 'Back/Legs', type: 'Barbell', difficulty: 'pro', primaryMuscles: [{ name: 'legs', percentage: 50 }, { name: 'back', percentage: 40 }], secondaryMuscles: [{ name: 'core', percentage: 10 }] },
      { name: 'Weighted Pull-ups', sets: 4, reps: '6-8', muscle: 'Back', type: 'Bodyweight', difficulty: 'pro', primaryMuscles: [{ name: 'back', percentage: 75 }], secondaryMuscles: [{ name: 'biceps', percentage: 15 }, { name: 'core', percentage: 10 }] },
      { name: 'Meadows Rows', sets: 4, reps: '8-10', muscle: 'Back', type: 'Barbell', difficulty: 'pro', primaryMuscles: [{ name: 'back', percentage: 80 }], secondaryMuscles: [{ name: 'biceps', percentage: 15 }, { name: 'core', percentage: 5 }] },
      { name: 'Pendlay Rows', sets: 4, reps: '6-8', muscle: 'Back', type: 'Barbell', difficulty: 'pro', primaryMuscles: [{ name: 'back', percentage: 85 }], secondaryMuscles: [{ name: 'biceps', percentage: 10 }, { name: 'core', percentage: 5 }] },
      { name: 'Wide Grip Pulldowns', sets: 3, reps: '10-12', muscle: 'Lats', type: 'Cable', difficulty: 'pro', primaryMuscles: [{ name: 'back', percentage: 80 }], secondaryMuscles: [{ name: 'biceps', percentage: 15 }, { name: 'core', percentage: 5 }] },
      { name: 'Chest Supported T-Bar', sets: 3, reps: '10-12', muscle: 'Back', type: 'Machine', difficulty: 'pro', primaryMuscles: [{ name: 'back', percentage: 80 }], secondaryMuscles: [{ name: 'biceps', percentage: 15 }, { name: 'core', percentage: 5 }] },
      { name: 'EZ Bar Curls', sets: 4, reps: '8-10', muscle: 'Biceps', type: 'Barbell', difficulty: 'pro', primaryMuscles: [{ name: 'biceps', percentage: 85 }], secondaryMuscles: [{ name: 'forearms', percentage: 15 }] },
      { name: 'Bayesian Cable Curls', sets: 3, reps: '12-15', muscle: 'Biceps', type: 'Cable', difficulty: 'pro', primaryMuscles: [{ name: 'biceps', percentage: 85 }], secondaryMuscles: [{ name: 'forearms', percentage: 15 }] },
      { name: 'Spider Curls', sets: 3, reps: '10-12', muscle: 'Biceps', type: 'Barbell', difficulty: 'pro', primaryMuscles: [{ name: 'biceps', percentage: 85 }], secondaryMuscles: [{ name: 'forearms', percentage: 15 }] },
      { name: 'Reverse Barbell Curls', sets: 3, reps: '12-15', muscle: 'Forearms', type: 'Barbell', difficulty: 'pro', primaryMuscles: [{ name: 'forearms', percentage: 80 }], secondaryMuscles: [{ name: 'biceps', percentage: 20 }] },
      { name: 'Dead Hangs', sets: 3, reps: '60s', muscle: 'Grip/Forearms', type: 'Bodyweight', difficulty: 'pro', primaryMuscles: [{ name: 'forearms', percentage: 80 }], secondaryMuscles: [{ name: 'back', percentage: 20 }] },
      { name: 'Waiter Walks', sets: 3, reps: '30m/arm', muscle: 'Grip/Core', type: 'Dumbbell', difficulty: 'pro', primaryMuscles: [{ name: 'forearms', percentage: 50 }, { name: 'core', percentage: 40 }], secondaryMuscles: [{ name: 'shoulders', percentage: 10 }] },
    ],
  },
  {
    day: 'wednesday', label: 'Wednesday',
    exercises: [
      { name: 'Safety Bar Squats', sets: 4, reps: '6-8', muscle: 'Quads', type: 'Barbell', difficulty: 'pro', primaryMuscles: [{ name: 'legs', percentage: 75 }, { name: 'core', percentage: 20 }], secondaryMuscles: [{ name: 'glutes', percentage: 5 }] },
      { name: 'V-Squats', sets: 4, reps: '8-10', muscle: 'Quads', type: 'Machine', difficulty: 'pro', primaryMuscles: [{ name: 'legs', percentage: 85 }], secondaryMuscles: [{ name: 'glutes', percentage: 15 }] },
      { name: 'Reverse Lunges (Barbell)', sets: 3, reps: '8-10/leg', muscle: 'Quads/Glutes', type: 'Barbell', difficulty: 'pro', primaryMuscles: [{ name: 'legs', percentage: 60 }, { name: 'glutes', percentage: 30 }], secondaryMuscles: [{ name: 'core', percentage: 10 }] },
      { name: 'Pistol Squats', sets: 3, reps: '5-8/leg', muscle: 'Quads', type: 'Bodyweight', difficulty: 'pro', primaryMuscles: [{ name: 'legs', percentage: 80 }], secondaryMuscles: [{ name: 'glutes', percentage: 15 }, { name: 'core', percentage: 5 }] },
      { name: 'Snatch Grip RDLs', sets: 3, reps: '8-10', muscle: 'Hamstrings', type: 'Barbell', difficulty: 'pro', primaryMuscles: [{ name: 'legs', percentage: 70 }], secondaryMuscles: [{ name: 'back', percentage: 25 }, { name: 'glutes', percentage: 5 }] },
      { name: 'GHR (Glute Ham Raise)', sets: 3, reps: '8-10', muscle: 'Hamstrings', type: 'Machine', difficulty: 'pro', primaryMuscles: [{ name: 'legs', percentage: 85 }], secondaryMuscles: [{ name: 'glutes', percentage: 10 }, { name: 'back', percentage: 5 }] },
      { name: 'Barbell Good Mornings', sets: 3, reps: '8-10', muscle: 'Hamstrings/Lower Back', type: 'Barbell', difficulty: 'pro', primaryMuscles: [{ name: 'back', percentage: 50 }, { name: 'legs', percentage: 40 }], secondaryMuscles: [{ name: 'core', percentage: 10 }] },
      { name: 'Single Leg Calf Raises', sets: 4, reps: '12-15/leg', muscle: 'Calves', type: 'Dumbbell', difficulty: 'pro', primaryMuscles: [{ name: 'legs', percentage: 90 }], secondaryMuscles: [] },
      { name: 'Box Jumps (30"+)', sets: 3, reps: '6-8', muscle: 'Explosive Legs', type: 'Bodyweight', difficulty: 'pro', primaryMuscles: [{ name: 'legs', percentage: 65 }, { name: 'glutes', percentage: 25 }], secondaryMuscles: [{ name: 'core', percentage: 10 }] },
      { name: 'Barbell Glute Bridges', sets: 4, reps: '10-12', muscle: 'Glutes', type: 'Barbell', difficulty: 'pro', primaryMuscles: [{ name: 'glutes', percentage: 85 }], secondaryMuscles: [{ name: 'legs', percentage: 15 }] },
      { name: 'Plyo Lunges', sets: 3, reps: '8/leg', muscle: 'Legs', type: 'Bodyweight', difficulty: 'pro', primaryMuscles: [{ name: 'legs', percentage: 60 }, { name: 'glutes', percentage: 25 }], secondaryMuscles: [{ name: 'core', percentage: 15 }] },
      { name: 'L-Sits', sets: 3, reps: '20s', muscle: 'Core', type: 'Bodyweight', difficulty: 'pro', primaryMuscles: [{ name: 'core', percentage: 85 }], secondaryMuscles: [{ name: 'shoulders', percentage: 10 }, { name: 'legs', percentage: 5 }] },
      { name: 'Cable Woodchoppers', sets: 3, reps: '12/side', muscle: 'Core', type: 'Cable', difficulty: 'pro', primaryMuscles: [{ name: 'core', percentage: 80 }], secondaryMuscles: [{ name: 'back', percentage: 15 }, { name: 'shoulders', percentage: 5 }] },
    ],
  },
  {
    day: 'thursday', label: 'Thursday',
    exercises: [
      { name: 'Standing OHP (Barbell)', sets: 5, reps: '6-8', muscle: 'Shoulders', type: 'Barbell', difficulty: 'pro', primaryMuscles: [{ name: 'shoulders', percentage: 80 }], secondaryMuscles: [{ name: 'triceps', percentage: 12 }, { name: 'core', percentage: 8 }] },
      { name: 'Push Press', sets: 4, reps: '5-6', muscle: 'Shoulders/Explosive', type: 'Barbell', difficulty: 'pro', primaryMuscles: [{ name: 'shoulders', percentage: 60 }, { name: 'legs', percentage: 25 }], secondaryMuscles: [{ name: 'triceps', percentage: 10 }, { name: 'core', percentage: 5 }] },
      { name: 'Single Arm Dumbbell Press', sets: 3, reps: '8-10/arm', muscle: 'Shoulders', type: 'Dumbbell', difficulty: 'pro', primaryMuscles: [{ name: 'shoulders', percentage: 80 }], secondaryMuscles: [{ name: 'triceps', percentage: 15 }, { name: 'core', percentage: 5 }] },
      { name: 'Leaning Lateral Raises', sets: 4, reps: '12-15', muscle: 'Side Delts', type: 'Dumbbell', difficulty: 'pro', primaryMuscles: [{ name: 'shoulders', percentage: 85 }], secondaryMuscles: [{ name: 'traps', percentage: 15 }] },
      { name: 'Cable Lateral Raises (Behind)', sets: 3, reps: '12-15', muscle: 'Side Delts', type: 'Cable', difficulty: 'pro', primaryMuscles: [{ name: 'shoulders', percentage: 85 }], secondaryMuscles: [{ name: 'traps', percentage: 15 }] },
      { name: 'Face Pulls (Heavy)', sets: 4, reps: '12-15', muscle: 'Rear Delts', type: 'Cable', difficulty: 'pro', primaryMuscles: [{ name: 'shoulders', percentage: 80 }], secondaryMuscles: [{ name: 'back', percentage: 20 }] },
      { name: 'Bent Over Reverse Flys', sets: 3, reps: '10-12', muscle: 'Rear Delts', type: 'Dumbbell', difficulty: 'pro', primaryMuscles: [{ name: 'shoulders', percentage: 75 }], secondaryMuscles: [{ name: 'back', percentage: 25 }] },
      { name: 'Barbell Shrugs (Heavy)', sets: 5, reps: '10-12', muscle: 'Traps', type: 'Barbell', difficulty: 'pro', primaryMuscles: [{ name: 'traps', percentage: 85 }], secondaryMuscles: [{ name: 'shoulders', percentage: 15 }] },
      { name: 'Farmer Carries (Heavy)', sets: 4, reps: '40m', muscle: 'Traps/Grip', type: 'Dumbbell', difficulty: 'pro', primaryMuscles: [{ name: 'traps', percentage: 40 }, { name: 'forearms', percentage: 35 }], secondaryMuscles: [{ name: 'core', percentage: 25 }] },
      { name: 'Muscle Snatch', sets: 3, reps: '6-8', muscle: 'Shoulders/Explosive', type: 'Barbell', difficulty: 'pro', primaryMuscles: [{ name: 'shoulders', percentage: 50 }, { name: 'traps', percentage: 30 }], secondaryMuscles: [{ name: 'legs', percentage: 10 }, { name: 'core', percentage: 10 }] },
      { name: 'YTWL Raises', sets: 3, reps: '8 each', muscle: 'Shoulder Health', type: 'Dumbbell', difficulty: 'pro', primaryMuscles: [{ name: 'shoulders', percentage: 70 }], secondaryMuscles: [{ name: 'back', percentage: 30 }] },
      { name: 'Turkish Get Ups', sets: 3, reps: '5/side', muscle: 'Total Body', type: 'Dumbbell', difficulty: 'pro', primaryMuscles: [{ name: 'shoulders', percentage: 30 }, { name: 'core', percentage: 30 }], secondaryMuscles: [{ name: 'legs', percentage: 20 }, { name: 'back', percentage: 20 }] },
    ],
  },
  {
    day: 'friday', label: 'Friday',
    exercises: [],
  },
  {
    day: 'saturday', label: 'Saturday',
    exercises: [
      { name: 'Trap Bar Deadlifts', sets: 4, reps: '5-6', muscle: 'Full Body', type: 'Barbell', difficulty: 'pro', primaryMuscles: [{ name: 'legs', percentage: 40 }, { name: 'back', percentage: 35 }], secondaryMuscles: [{ name: 'core', percentage: 15 }, { name: 'glutes', percentage: 10 }] },
      { name: 'Snatch Grip Deadlifts', sets: 3, reps: '4-6', muscle: 'Back/Legs', type: 'Barbell', difficulty: 'pro', primaryMuscles: [{ name: 'back', percentage: 55 }, { name: 'legs', percentage: 30 }], secondaryMuscles: [{ name: 'core', percentage: 10 }, { name: 'forearms', percentage: 5 }] },
      { name: 'Muscle Ups', sets: 3, reps: '5-8', muscle: 'Back/Chest', type: 'Bodyweight', difficulty: 'pro', primaryMuscles: [{ name: 'back', percentage: 50 }, { name: 'chest', percentage: 30 }], secondaryMuscles: [{ name: 'triceps', percentage: 15 }, { name: 'shoulders', percentage: 5 }] },
      { name: 'Ring Rows (Feet Elevated)', sets: 3, reps: '10-12', muscle: 'Back', type: 'Bodyweight', difficulty: 'pro', primaryMuscles: [{ name: 'back', percentage: 75 }], secondaryMuscles: [{ name: 'biceps', percentage: 20 }, { name: 'core', percentage: 5 }] },
      { name: 'Kroc Rows', sets: 3, reps: '15-20', muscle: 'Back', type: 'Dumbbell', difficulty: 'pro', primaryMuscles: [{ name: 'back', percentage: 80 }], secondaryMuscles: [{ name: 'biceps', percentage: 15 }, { name: 'core', percentage: 5 }] },
      { name: 'Seated Pullovers', sets: 3, reps: '12-15', muscle: 'Lats', type: 'Machine', difficulty: 'pro', primaryMuscles: [{ name: 'back', percentage: 75 }], secondaryMuscles: [{ name: 'triceps', percentage: 15 }, { name: 'chest', percentage: 10 }] },
      { name: 'Rack Chins', sets: 4, reps: '8-10', muscle: 'Back', type: 'Bodyweight', difficulty: 'pro', primaryMuscles: [{ name: 'back', percentage: 70 }, { name: 'biceps', percentage: 25 }], secondaryMuscles: [{ name: 'core', percentage: 5 }] },
      { name: 'Dumbbell Preacher Curls', sets: 3, reps: '10-12', muscle: 'Biceps', type: 'Dumbbell', difficulty: 'pro', primaryMuscles: [{ name: 'biceps', percentage: 85 }], secondaryMuscles: [{ name: 'forearms', percentage: 15 }] },
      { name: '21s (Barbell Curls)', sets: 3, reps: '21', muscle: 'Biceps', type: 'Barbell', difficulty: 'pro', primaryMuscles: [{ name: 'biceps', percentage: 85 }], secondaryMuscles: [{ name: 'forearms', percentage: 15 }] },
      { name: 'Pinwheel Curls', sets: 3, reps: '12-15', muscle: 'Biceps', type: 'Dumbbell', difficulty: 'pro', primaryMuscles: [{ name: 'biceps', percentage: 80 }], secondaryMuscles: [{ name: 'forearms', percentage: 20 }] },
      { name: 'Zottman Curls', sets: 3, reps: '10-12', muscle: 'Biceps/Forearms', type: 'Dumbbell', difficulty: 'pro', primaryMuscles: [{ name: 'biceps', percentage: 60 }, { name: 'forearms', percentage: 30 }], secondaryMuscles: [{ name: 'shoulders', percentage: 10 }] },
      { name: 'Towel Pull-ups', sets: 3, reps: '6-8', muscle: 'Grip/Back', type: 'Bodyweight', difficulty: 'pro', primaryMuscles: [{ name: 'forearms', percentage: 50 }, { name: 'back', percentage: 40 }], secondaryMuscles: [{ name: 'biceps', percentage: 10 }] },
      { name: 'Dragon Flag Negative', sets: 3, reps: '8-10', muscle: 'Core', type: 'Bodyweight', difficulty: 'pro', primaryMuscles: [{ name: 'core', percentage: 85 }], secondaryMuscles: [{ name: 'back', percentage: 10 }, { name: 'legs', percentage: 5 }] },
    ],
  },
];

export const workoutPlans: PlanByLevel = {
  beginner,
  intermediate,
  pro,
};

export const difficultyLabels: Record<ExerciseDifficulty, string> = {
  beginner: 'Beginner',
  intermediate: 'Intermediate',
  pro: 'Pro',
};
