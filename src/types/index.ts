export type Gender = 'male' | 'female';
export type ActivityLevel = 'sedentary' | 'light' | 'moderate' | 'active' | 'very_active';
export type FitnessGoal = 'weight_loss' | 'weight_gain' | 'muscle_building' | 'fat_loss' | 'body_recomposition' | 'strength_gain' | 'athletic_performance';
export type ExperienceLevel = 'beginner' | 'intermediate' | 'advanced';
export type EquipmentAccess = 'full_gym' | 'home_gym' | 'dumbbells_only' | 'bodyweight_only';
export type DietPreference = 'indian_vegetarian' | 'indian_non_vegetarian' | 'south_indian' | 'north_indian' | 'kerala' | 'tamil' | 'andhra' | 'jain' | 'vegan';
export type TargetTimeline = '30_days' | '60_days' | '90_days' | 'custom';
export type WorkoutDay = 'monday' | 'tuesday' | 'wednesday' | 'thursday' | 'friday' | 'saturday' | 'sunday';
export type MuscleGroup = 'chest' | 'back' | 'shoulders' | 'biceps' | 'triceps' | 'legs' | 'glutes' | 'core' | 'forearms' | 'traps' | 'calves' | 'full_body';
export type ExerciseType = 'gym' | 'home' | 'machine' | 'dumbbell' | 'cable' | 'barbell' | 'bodyweight';

export interface UserProfile {
  id: string;
  age: number;
  gender: Gender;
  height: number;
  weight: number;
  body_fat?: number;
  activity_level: ActivityLevel;
  fitness_goal: FitnessGoal;
  experience_level: ExperienceLevel;
  equipment_access: EquipmentAccess;
  diet_preference: DietPreference;
  target_timeline: TargetTimeline;
  custom_timeline_days?: number;
  bmr: number;
  tdee: number;
  calorie_target: number;
  protein_target: number;
  carb_target: number;
  fat_target: number;
  onboarding_completed: boolean;
  created_at: string;
  updated_at: string;
}

export interface Exercise {
  id: string;
  name: string;
  description: string;
  muscle_group: MuscleGroup;
  secondary_muscles: MuscleGroup[];
  type: ExerciseType;
  difficulty: 'beginner' | 'intermediate' | 'advanced';
  equipment: string[];
  instructions: string[];
  common_mistakes: string[];
  tips: string[];
  muscle_activation: { muscle: MuscleGroup; percentage: number }[];
  animation_svg?: string;
  video_url?: string;
  image_url?: string;
}

export interface Workout {
  id: string;
  user_id: string;
  name: string;
  day: WorkoutDay;
  exercises: WorkoutExercise[];
  date: string;
  completed: boolean;
  duration_minutes?: number;
  total_volume?: number;
  notes?: string;
  created_at: string;
}

export interface WorkoutExercise {
  exercise_id: string;
  exercise?: Exercise;
  sets: ExerciseSet[];
  order: number;
  notes?: string;
}

export interface ExerciseSet {
  set_number: number;
  reps: number;
  weight: number;
  rpe?: number;
  completed: boolean;
  actual_reps?: number;
  actual_weight?: number;
}

export interface WorkoutPlan {
  id: string;
  user_id: string;
  weekly_schedule: WeeklySchedule;
  start_date: string;
  end_date: string;
  is_active: boolean;
  created_at: string;
}

export interface WeeklySchedule {
  monday?: WorkoutSplit;
  tuesday?: WorkoutSplit;
  wednesday?: WorkoutSplit;
  thursday?: WorkoutSplit;
  friday?: WorkoutSplit;
  saturday?: WorkoutSplit;
  sunday?: WorkoutSplit;
}

export type WorkoutSplit = 'chest_triceps' | 'back_biceps' | 'legs' | 'shoulders' | 'push' | 'pull' | 'full_body' | 'upper_lower' | 'rest';

export interface Meal {
  id: string;
  name: string;
  category: MealCategory;
  calories: number;
  protein: number;
  carbs: number;
  fats: number;
  serving_size: string;
  ingredients: string[];
  recipe?: string;
  image_url?: string;
  diet_tags: DietPreference[];
}

export type MealCategory = 'breakfast' | 'lunch' | 'snack' | 'dinner' | 'pre_workout' | 'post_workout' | 'before_bed';

export interface MealPlan {
  id: string;
  user_id: string;
  date: string;
  meals: PlannedMeal[];
  total_calories: number;
  total_protein: number;
  total_carbs: number;
  total_fats: number;
}

export interface PlannedMeal {
  meal_id: string;
  meal?: Meal;
  category: MealCategory;
  serving_multiplier: number;
  swapped?: boolean;
  original_meal_id?: string;
}

export interface WeightEntry {
  id: string;
  user_id: string;
  date: string;
  weight: number;
  waist?: number;
  chest?: number;
  arms?: number;
  thighs?: number;
  notes?: string;
}

export interface BodyMetrics {
  current_weight: number;
  start_weight: number;
  goal_weight: number;
  weight_change: number;
  weekly_change: number;
  monthly_change: number;
  estimated_fat_loss: number;
  estimated_muscle_gain: number;
}

export interface RecoveryEntry {
  id: string;
  user_id: string;
  date: string;
  sleep_hours: number;
  water_intake: number;
  energy_level: number;
  recovery_score: number;
  readiness_score: number;
  notes?: string;
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  created_at: string;
}

export interface Achievement {
  id: string;
  name: string;
  description: string;
  icon: string;
  xp_reward: number;
  requirement: string;
}

export interface UserAchievement extends Achievement {
  unlocked_at: string;
}

export interface GamificationState {
  xp: number;
  level: number;
  streak: number;
  last_active_date: string;
  achievements: UserAchievement[];
}

export interface FitnessScore {
  overall: number;
  strength: number;
  endurance: number;
  flexibility: number;
  consistency: number;
}

export interface TransformationPrediction {
  date: string;
  predicted_weight: number;
  predicted_body_fat?: number;
  adherence_level: 'low' | 'medium' | 'high';
}
