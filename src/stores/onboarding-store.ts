import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { Gender, ActivityLevel, FitnessGoal, ExperienceLevel, EquipmentAccess, DietPreference, TargetTimeline } from '@/types';

interface OnboardingData {
  age: string;
  gender: Gender | '';
  height: string;
  weight: string;
  bodyFat: string;
  activityLevel: ActivityLevel | '';
  fitnessGoal: FitnessGoal | '';
  experienceLevel: ExperienceLevel | '';
  equipmentAccess: EquipmentAccess | '';
  dietPreference: DietPreference | '';
  targetTimeline: TargetTimeline | '';
  customDays: string;
}

interface OnboardingStore {
  step: number;
  completed: boolean;
  data: OnboardingData;
  setStep: (step: number) => void;
  setCompleted: (completed: boolean) => void;
  updateData: (data: Partial<OnboardingData>) => void;
  reset: () => void;
}

const initialState: OnboardingData = {
  age: '', gender: '', height: '', weight: '', bodyFat: '',
  activityLevel: '', fitnessGoal: '', experienceLevel: '',
  equipmentAccess: '', dietPreference: '', targetTimeline: '', customDays: '',
};

export const useOnboardingStore = create<OnboardingStore>()(
  persist(
    (set) => ({
      step: 0,
      completed: false,
      data: initialState,
      setStep: (step) => set({ step }),
      setCompleted: (completed) => set({ completed }),
      updateData: (data) => set((state) => ({ data: { ...state.data, ...data } })),
      reset: () => set({ step: 0, completed: false, data: initialState }),
    }),
    { name: 'fitforge-onboarding' }
  )
);
