import { type ClassValue, clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function calculateBMR(weight: number, height: number, age: number, gender: 'male' | 'female'): number {
  if (gender === 'male') {
    return 88.362 + (13.397 * weight) + (4.799 * height) - (5.677 * age);
  }
  return 447.593 + (9.247 * weight) + (3.098 * height) - (4.330 * age);
}

export function calculateTDEE(bmr: number, activityLevel: string): number {
  const multipliers: Record<string, number> = {
    sedentary: 1.2,
    light: 1.375,
    moderate: 1.55,
    active: 1.725,
    very_active: 1.9,
  };
  return Math.round(bmr * (multipliers[activityLevel] || 1.2));
}

export function calculateMacros(tdee: number, goal: string, weight: number): { protein: number; carbs: number; fats: number; calories: number } {
  let calories = tdee;
  let protein = 0;
  let fats = 0;
  let carbs = 0;

  switch (goal) {
    case 'weight_loss':
    case 'fat_loss':
      calories = tdee - 500;
      protein = 2.0 * weight;
      fats = 0.25 * weight;
      carbs = (calories - (protein * 4) - (fats * 9)) / 4;
      break;
    case 'weight_gain':
      calories = tdee + 500;
      protein = 2.2 * weight;
      fats = 0.3 * weight;
      carbs = (calories - (protein * 4) - (fats * 9)) / 4;
      break;
    case 'muscle_building':
      calories = tdee + 300;
      protein = 2.2 * weight;
      fats = 0.3 * weight;
      carbs = (calories - (protein * 4) - (fats * 9)) / 4;
      break;
    case 'body_recomposition':
      calories = tdee;
      protein = 2.4 * weight;
      fats = 0.25 * weight;
      carbs = (calories - (protein * 4) - (fats * 9)) / 4;
      break;
    case 'strength_gain':
      calories = tdee + 200;
      protein = 2.0 * weight;
      fats = 0.3 * weight;
      carbs = (calories - (protein * 4) - (fats * 9)) / 4;
      break;
    default:
      calories = tdee;
      protein = 1.8 * weight;
      fats = 0.25 * weight;
      carbs = (calories - (protein * 4) - (fats * 9)) / 4;
  }

  return {
    calories: Math.round(calories),
    protein: Math.round(protein),
    carbs: Math.round(carbs),
    fats: Math.round(fats),
  };
}

export function formatDate(date: string | Date): string {
  return new Date(date).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' });
}

export function formatWeight(kg: number): string {
  return `${kg.toFixed(1)} kg`;
}

export function calculateRecoveryScore(sleep: number, water: number, energy: number): number {
  const sleepScore = Math.min((sleep / 8) * 100, 100) * 0.35;
  const waterScore = Math.min((water / 8) * 100, 100) * 0.25;
  const energyScore = energy * 10 * 0.4;
  return Math.round(sleepScore + waterScore + energyScore);
}

export function calculateReadiness(recoveryScore: number, previousDayVolume: number, averageVolume: number): number {
  const volumeRatio = averageVolume > 0 ? previousDayVolume / averageVolume : 1;
  const readiness = recoveryScore - (volumeRatio > 1 ? (volumeRatio - 1) * 10 : 0);
  return Math.max(0, Math.min(100, Math.round(readiness)));
}

export function calculateXP(workoutCompleted: boolean, mealsLogged: number, weightLogged: boolean, streak: number): number {
  let xp = 0;
  if (workoutCompleted) xp += 50 + (streak > 0 ? Math.min(streak * 2, 20) : 0);
  xp += mealsLogged * 10;
  if (weightLogged) xp += 15;
  return xp;
}

export const levelThresholds = [0, 100, 250, 500, 1000, 2000, 3500, 5500, 8000, 12000, 17000, 23000, 30000, 40000, 55000, 75000, 100000];

export function getLevel(xp: number): number {
  for (let i = levelThresholds.length - 1; i >= 0; i--) {
    if (xp >= levelThresholds[i]) return i + 1;
  }
  return 1;
}

export function getLevelProgress(xp: number): { current: number; next: number; progress: number } {
  const level = getLevel(xp);
  const current = levelThresholds[level - 1] || 0;
  const next = levelThresholds[level] || levelThresholds[levelThresholds.length - 1];
  return { current, next, progress: ((xp - current) / (next - current)) * 100 };
}
