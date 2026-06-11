-- FITFORGE AI Database Schema
-- Run this in your Supabase SQL editor

-- Profiles table
CREATE TABLE profiles (
  id UUID REFERENCES auth.users(id) PRIMARY KEY,
  age INTEGER,
  gender TEXT CHECK (gender IN ('male', 'female')),
  height DECIMAL(5,1),
  weight DECIMAL(5,1),
  body_fat DECIMAL(4,1),
  activity_level TEXT CHECK (activity_level IN ('sedentary', 'light', 'moderate', 'active', 'very_active')),
  fitness_goal TEXT CHECK (fitness_goal IN ('weight_loss', 'weight_gain', 'muscle_building', 'fat_loss', 'body_recomposition', 'strength_gain', 'athletic_performance')),
  experience_level TEXT CHECK (experience_level IN ('beginner', 'intermediate', 'advanced')),
  equipment_access TEXT CHECK (equipment_access IN ('full_gym', 'home_gym', 'dumbbells_only', 'bodyweight_only')),
  diet_preference TEXT CHECK (diet_preference IN ('indian_vegetarian', 'indian_non_vegetarian', 'south_indian', 'north_indian', 'kerala', 'tamil', 'andhra', 'jain', 'vegan')),
  target_timeline TEXT CHECK (target_timeline IN ('30_days', '60_days', '90_days', 'custom')),
  custom_timeline_days INTEGER,
  bmr INTEGER,
  tdee INTEGER,
  calorie_target INTEGER,
  protein_target INTEGER,
  carb_target INTEGER,
  fat_target INTEGER,
  onboarding_completed BOOLEAN DEFAULT false,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Workout plans
CREATE TABLE workout_plans (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID REFERENCES profiles(id) NOT NULL,
  weekly_schedule JSONB,
  start_date DATE NOT NULL,
  end_date DATE NOT NULL,
  is_active BOOLEAN DEFAULT true,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Workouts
CREATE TABLE workouts (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID REFERENCES profiles(id) NOT NULL,
  plan_id UUID REFERENCES workout_plans(id),
  name TEXT NOT NULL,
  day TEXT CHECK (day IN ('monday', 'tuesday', 'wednesday', 'thursday', 'friday', 'saturday', 'sunday')),
  date DATE NOT NULL,
  completed BOOLEAN DEFAULT false,
  duration_minutes INTEGER,
  total_volume DECIMAL(10,2),
  notes TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Workout exercises
CREATE TABLE workout_exercises (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  workout_id UUID REFERENCES workouts(id) NOT NULL,
  exercise_id TEXT NOT NULL,
  exercise_order INTEGER NOT NULL,
  notes TEXT
);

-- Exercise sets
CREATE TABLE exercise_sets (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  workout_exercise_id UUID REFERENCES workout_exercises(id) NOT NULL,
  set_number INTEGER NOT NULL,
  reps INTEGER,
  weight DECIMAL(6,2),
  rpe DECIMAL(2,1),
  completed BOOLEAN DEFAULT false,
  actual_reps INTEGER,
  actual_weight DECIMAL(6,2)
);

-- Meal plans
CREATE TABLE meal_plans (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID REFERENCES profiles(id) NOT NULL,
  date DATE NOT NULL,
  total_calories INTEGER,
  total_protein INTEGER,
  total_carbs INTEGER,
  total_fats INTEGER,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Planned meals
CREATE TABLE planned_meals (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  meal_plan_id UUID REFERENCES meal_plans(id) NOT NULL,
  meal_id TEXT NOT NULL,
  category TEXT CHECK (category IN ('breakfast', 'lunch', 'snack', 'dinner', 'pre_workout', 'post_workout', 'before_bed')),
  serving_multiplier DECIMAL(3,1) DEFAULT 1,
  swapped BOOLEAN DEFAULT false,
  original_meal_id TEXT
);

-- Weight tracking
CREATE TABLE weight_entries (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID REFERENCES profiles(id) NOT NULL,
  date DATE NOT NULL,
  weight DECIMAL(5,1) NOT NULL,
  waist DECIMAL(4,1),
  chest DECIMAL(4,1),
  arms DECIMAL(4,1),
  thighs DECIMAL(4,1),
  notes TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  UNIQUE(user_id, date)
);

-- Recovery entries
CREATE TABLE recovery_entries (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID REFERENCES profiles(id) NOT NULL,
  date DATE NOT NULL,
  sleep_hours DECIMAL(3,1),
  water_intake INTEGER,
  energy_level INTEGER CHECK (energy_level BETWEEN 1 AND 10),
  recovery_score INTEGER,
  readiness_score INTEGER,
  notes TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  UNIQUE(user_id, date)
);

-- Chat history
CREATE TABLE chat_messages (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID REFERENCES profiles(id) NOT NULL,
  role TEXT CHECK (role IN ('user', 'assistant')),
  content TEXT NOT NULL,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Gamification / XP
CREATE TABLE gamification (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID REFERENCES profiles(id) UNIQUE NOT NULL,
  xp INTEGER DEFAULT 0,
  streak INTEGER DEFAULT 0,
  last_active_date DATE,
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Achievements
CREATE TABLE achievements (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID REFERENCES profiles(id) NOT NULL,
  achievement_key TEXT NOT NULL,
  unlocked_at TIMESTAMPTZ DEFAULT NOW(),
  UNIQUE(user_id, achievement_key)
);

-- Row Level Security
ALTER TABLE profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE workout_plans ENABLE ROW LEVEL SECURITY;
ALTER TABLE workouts ENABLE ROW LEVEL SECURITY;
ALTER TABLE workout_exercises ENABLE ROW LEVEL SECURITY;
ALTER TABLE exercise_sets ENABLE ROW LEVEL SECURITY;
ALTER TABLE meal_plans ENABLE ROW LEVEL SECURITY;
ALTER TABLE planned_meals ENABLE ROW LEVEL SECURITY;
ALTER TABLE weight_entries ENABLE ROW LEVEL SECURITY;
ALTER TABLE recovery_entries ENABLE ROW LEVEL SECURITY;
ALTER TABLE chat_messages ENABLE ROW LEVEL SECURITY;
ALTER TABLE gamification ENABLE ROW LEVEL SECURITY;
ALTER TABLE achievements ENABLE ROW LEVEL SECURITY;

-- RLS Policies
CREATE POLICY "Users can manage own profile" ON profiles FOR ALL USING (auth.uid() = id);
CREATE POLICY "Users can manage own workout plans" ON workout_plans FOR ALL USING (auth.uid() = user_id);
CREATE POLICY "Users can manage own workouts" ON workouts FOR ALL USING (auth.uid() = user_id);
CREATE POLICY "Users can manage own exercise sets" ON exercise_sets FOR ALL USING (auth.uid() IN (SELECT user_id FROM workouts WHERE id = (SELECT workout_id FROM workout_exercises WHERE id = exercise_sets.workout_exercise_id)));
CREATE POLICY "Users can manage own meal plans" ON meal_plans FOR ALL USING (auth.uid() = user_id);
CREATE POLICY "Users can manage own weight entries" ON weight_entries FOR ALL USING (auth.uid() = user_id);
CREATE POLICY "Users can manage own recovery" ON recovery_entries FOR ALL USING (auth.uid() = user_id);
CREATE POLICY "Users can manage own chat" ON chat_messages FOR ALL USING (auth.uid() = user_id);
CREATE POLICY "Users can manage own gamification" ON gamification FOR ALL USING (auth.uid() = user_id);
CREATE POLICY "Users can manage own achievements" ON achievements FOR ALL USING (auth.uid() = user_id);

-- Auto-create profile on signup
CREATE OR REPLACE FUNCTION handle_new_user()
RETURNS TRIGGER AS $$
BEGIN
  INSERT INTO profiles (id) VALUES (NEW.id);
  INSERT INTO gamification (user_id) VALUES (NEW.id);
  RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

CREATE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW EXECUTE FUNCTION handle_new_user();

-- Indexes
CREATE INDEX idx_workouts_user_date ON workouts(user_id, date);
CREATE INDEX idx_weight_entries_user_date ON weight_entries(user_id, date);
CREATE INDEX idx_recovery_entries_user_date ON recovery_entries(user_id, date);
CREATE INDEX idx_meal_plans_user_date ON meal_plans(user_id, date);
CREATE INDEX idx_chat_messages_user ON chat_messages(user_id);
