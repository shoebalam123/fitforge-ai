'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Select } from '@/components/ui/select';
import { Progress } from '@/components/ui/progress';
import { Card, CardContent } from '@/components/ui/card';
import { useOnboardingStore } from '@/stores/onboarding-store';
import { calculateBMR, calculateTDEE, calculateMacros } from '@/lib/utils';
import type { Gender, ActivityLevel, FitnessGoal, ExperienceLevel, EquipmentAccess, DietPreference, TargetTimeline } from '@/types';
import { Sparkles, ArrowRight, ArrowLeft, Check, Brain, Dumbbell, UtensilsCrossed, Target, Clock, User } from 'lucide-react';

const steps = [
  { id: 'personal', title: 'Personal Info', icon: User },
  { id: 'goals', title: 'Your Goals', icon: Target },
  { id: 'experience', title: 'Experience', icon: Brain },
  { id: 'lifestyle', title: 'Lifestyle', icon: UtensilsCrossed },
  { id: 'results', title: 'Your Plan', icon: Sparkles },
];

export function OnboardingFlow({ onComplete }: { onComplete?: () => void }) {
  const { step, data, setStep, updateData } = useOnboardingStore();
  const [calculated, setCalculated] = useState<{ bmr: number; tdee: number; calories: number; protein: number; carbs: number; fats: number } | null>(null);

  const totalSteps = 5;
  const progress = ((step + 1) / totalSteps) * 100;

  const handleNext = () => {
    if (step + 1 === 4) {
      const bmr = calculateBMR(Number(data.weight), Number(data.height), Number(data.age), data.gender as 'male' | 'female');
      const tdee = calculateTDEE(bmr, data.activityLevel);
      const macros = calculateMacros(tdee, data.fitnessGoal, Number(data.weight));
      setCalculated({ bmr, tdee, ...macros });
    }
    if (step < totalSteps - 1) setStep(step + 1);
  };

  const handleBack = () => {
    if (step > 0) setStep(step - 1);
  };

  const canProceed = () => {
    switch (step) {
      case 0: return data.age && data.gender && data.height && data.weight;
      case 1: return data.fitnessGoal;
      case 2: return data.experienceLevel && data.equipmentAccess;
      case 3: return data.dietPreference && data.targetTimeline;
      default: return true;
    }
  };

  const slideVariants = {
    enter: (direction: number) => ({ x: direction > 0 ? 300 : -300, opacity: 0 }),
    center: { x: 0, opacity: 1 },
    exit: (direction: number) => ({ x: direction < 0 ? 300 : -300, opacity: 0 }),
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-background via-background to-primary/5 flex items-center justify-center p-4">
      <Card glass className="w-full max-w-2xl">
        <CardContent className="p-8">
          <div className="flex items-center justify-between mb-8">
            <div className="flex items-center gap-2">
              <Sparkles className="w-5 h-5 text-primary" />
              <span className="text-lg font-bold">FITFORGE</span>
            </div>
            <span className="text-sm text-muted-foreground">Step {step + 1} of {totalSteps}</span>
          </div>

          <Progress value={progress} className="mb-8" />

          <div className="flex gap-2 mb-8">
            {steps.map((s, i) => (
              <div key={s.id} className={`flex-1 text-center transition-all duration-300 ${i <= step ? 'text-primary' : 'text-muted-foreground'}`}>
                <div className={`text-xs font-medium ${i <= step ? 'opacity-100' : 'opacity-50'}`}>{s.title}</div>
              </div>
            ))}
          </div>

          <AnimatePresence mode="wait" custom={step}>
            <motion.div
              key={step}
              custom={step}
              variants={slideVariants}
              initial="enter"
              animate="center"
              exit="exit"
              transition={{ type: 'spring', stiffness: 300, damping: 30 }}
              className="min-h-[300px]"
            >
              {step === 0 && (
                <div className="space-y-6">
                  <div className="text-center mb-8">
                    <h2 className="text-2xl font-bold mb-2">Tell Us About Yourself</h2>
                    <p className="text-muted-foreground">We need some basics to calculate your perfect fitness plan.</p>
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <Input label="Age" type="number" placeholder="25" id="age" value={data.age} onChange={(e) => updateData({ age: e.target.value })} />
                    <Select
                      label="Gender"
                      value={data.gender}
                      onChange={(v) => updateData({ gender: v as Gender })}
                      options={[{ value: 'male', label: 'Male' }, { value: 'female', label: 'Female' }]}
                      placeholder="Select gender"
                    />
                    <Input label="Height (cm)" type="number" placeholder="175" id="height" value={data.height} onChange={(e) => updateData({ height: e.target.value })} />
                    <Input label="Weight (kg)" type="number" placeholder="70" id="weight" value={data.weight} onChange={(e) => updateData({ weight: e.target.value })} />
                    <Input label="Body Fat % (optional)" type="number" placeholder="15" id="bodyFat" value={data.bodyFat} onChange={(e) => updateData({ bodyFat: e.target.value })} />
                    <Select
                      label="Activity Level"
                      value={data.activityLevel}
                      onChange={(v) => updateData({ activityLevel: v as ActivityLevel })}
                      options={[
                        { value: 'sedentary', label: 'Sedentary (Desk job)' },
                        { value: 'light', label: 'Light (1-3 days/week)' },
                        { value: 'moderate', label: 'Moderate (3-5 days/week)' },
                        { value: 'active', label: 'Active (6-7 days/week)' },
                        { value: 'very_active', label: 'Very Active (2x/day)' },
                      ]}
                      placeholder="Select activity level"
                    />
                  </div>
                </div>
              )}

              {step === 1 && (
                <div className="space-y-6">
                  <div className="text-center mb-8">
                    <h2 className="text-2xl font-bold mb-2">What's Your Goal?</h2>
                    <p className="text-muted-foreground">We'll tailor every workout and meal around your primary goal.</p>
                  </div>
                  <div className="grid grid-cols-2 gap-3">
                    {[
                      { value: 'weight_loss', label: 'Weight Loss', icon: '🔥' },
                      { value: 'weight_gain', label: 'Weight Gain', icon: '💪' },
                      { value: 'muscle_building', label: 'Muscle Building', icon: '🏋️' },
                      { value: 'fat_loss', label: 'Fat Loss', icon: '✂️' },
                      { value: 'body_recomposition', label: 'Body Recomposition', icon: '⚖️' },
                      { value: 'strength_gain', label: 'Strength Gain', icon: '🔋' },
                      { value: 'athletic_performance', label: 'Athletic Performance', icon: '🏃' },
                    ].map((opt) => (
                      <button
                        key={opt.value}
                        onClick={() => updateData({ fitnessGoal: opt.value as FitnessGoal })}
                        className={`p-4 rounded-xl border-2 text-left transition-all duration-200 ${
                          data.fitnessGoal === opt.value
                            ? 'border-primary bg-primary/10 shadow-lg shadow-primary/10'
                            : 'border-border hover:border-primary/50'
                        }`}
                      >
                        <span className="text-2xl">{opt.icon}</span>
                        <div className="text-sm font-medium mt-1">{opt.label}</div>
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {step === 2 && (
                <div className="space-y-6">
                  <div className="text-center mb-8">
                    <h2 className="text-2xl font-bold mb-2">Your Experience & Equipment</h2>
                    <p className="text-muted-foreground">So we can set the right intensity and exercise selection.</p>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mb-6">
                    {[
                      { value: 'beginner', label: 'Beginner', desc: 'New to working out' },
                      { value: 'intermediate', label: 'Intermediate', desc: '6+ months training' },
                      { value: 'advanced', label: 'Advanced', desc: '2+ years training' },
                    ].map((opt) => (
                      <button
                        key={opt.value}
                        onClick={() => updateData({ experienceLevel: opt.value as ExperienceLevel })}
                        className={`p-4 rounded-xl border-2 text-center transition-all duration-200 ${
                          data.experienceLevel === opt.value
                            ? 'border-primary bg-primary/10 shadow-lg shadow-primary/10'
                            : 'border-border hover:border-primary/50'
                        }`}
                      >
                        <div className="text-sm font-medium">{opt.label}</div>
                        <div className="text-xs text-muted-foreground mt-1">{opt.desc}</div>
                      </button>
                    ))}
                  </div>
                  <Select
                    label="Equipment Access"
                    value={data.equipmentAccess}
                    onChange={(v) => updateData({ equipmentAccess: v as EquipmentAccess })}
                    options={[
                      { value: 'full_gym', label: 'Full Gym' },
                      { value: 'home_gym', label: 'Home Gym' },
                      { value: 'dumbbells_only', label: 'Dumbbells Only' },
                      { value: 'bodyweight_only', label: 'Bodyweight Only' },
                    ]}
                    placeholder="Select equipment"
                  />
                </div>
              )}

              {step === 3 && (
                <div className="space-y-6">
                  <div className="text-center mb-8">
                    <h2 className="text-2xl font-bold mb-2">Diet & Timeline</h2>
                    <p className="text-muted-foreground">We specialize in Indian cuisine — tell us your preference.</p>
                  </div>
                  <Select
                    label="Diet Preference"
                    value={data.dietPreference}
                    onChange={(v) => updateData({ dietPreference: v as DietPreference })}
                    options={[
                      { value: 'indian_vegetarian', label: 'Indian Vegetarian' },
                      { value: 'indian_non_vegetarian', label: 'Indian Non-Vegetarian' },
                      { value: 'south_indian', label: 'South Indian' },
                      { value: 'north_indian', label: 'North Indian' },
                      { value: 'kerala', label: 'Kerala Style' },
                      { value: 'tamil', label: 'Tamil Style' },
                      { value: 'andhra', label: 'Andhra Style' },
                      { value: 'jain', label: 'Jain' },
                      { value: 'vegan', label: 'Vegan' },
                    ]}
                    placeholder="Select diet preference"
                  />
                  <Select
                    label="Target Timeline"
                    value={data.targetTimeline}
                    onChange={(v) => updateData({ targetTimeline: v as TargetTimeline })}
                    options={[
                      { value: '30_days', label: '30 Days' },
                      { value: '60_days', label: '60 Days' },
                      { value: '90_days', label: '90 Days' },
                      { value: 'custom', label: 'Custom' },
                    ]}
                    placeholder="Select timeline"
                  />
                  {data.targetTimeline === 'custom' && (
                    <Input label="Custom Days" type="number" placeholder="45" value={data.customDays} onChange={(e) => updateData({ customDays: e.target.value })} />
                  )}
                </div>
              )}

              {step === 4 && calculated && (
                <div className="space-y-6">
                  <div className="text-center mb-8">
                    <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4">
                      <Sparkles className="w-8 h-8 text-primary" />
                    </div>
                    <h2 className="text-2xl font-bold mb-2">Your AI Fitness Profile</h2>
                    <p className="text-muted-foreground">Here's what our AI has calculated for you.</p>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div className="p-4 rounded-xl bg-secondary/50">
                      <div className="text-sm text-muted-foreground">BMR</div>
                      <div className="text-xl font-bold">{calculated.bmr} kcal</div>
                    </div>
                    <div className="p-4 rounded-xl bg-secondary/50">
                      <div className="text-sm text-muted-foreground">TDEE</div>
                      <div className="text-xl font-bold">{calculated.tdee} kcal</div>
                    </div>
                  </div>

                  <div className="p-6 rounded-2xl bg-gradient-to-br from-primary/10 to-emerald-500/10 border border-primary/20">
                    <h3 className="font-semibold mb-4">Daily Macros</h3>
                    <div className="grid grid-cols-4 gap-4 text-center">
                      <div>
                        <div className="text-2xl font-bold text-orange-400">{calculated.calories}</div>
                        <div className="text-xs text-muted-foreground">Calories</div>
                      </div>
                      <div>
                        <div className="text-2xl font-bold text-blue-400">{calculated.protein}g</div>
                        <div className="text-xs text-muted-foreground">Protein</div>
                      </div>
                      <div>
                        <div className="text-2xl font-bold text-green-400">{calculated.carbs}g</div>
                        <div className="text-xs text-muted-foreground">Carbs</div>
                      </div>
                      <div>
                        <div className="text-2xl font-bold text-yellow-400">{calculated.fats}g</div>
                        <div className="text-xs text-muted-foreground">Fats</div>
                      </div>
                    </div>
                  </div>

                  <div className="p-4 rounded-xl bg-secondary/50">
                    <div className="flex items-center gap-2 text-sm text-muted-foreground mb-2">
                      <Clock className="w-4 h-4" />
                      Workout plan ready
                    </div>
                    <div className="flex items-center gap-2 text-sm text-muted-foreground">
                      <UtensilsCrossed className="w-4 h-4" />
                      Meal plan personalized
                    </div>
                  </div>
                </div>
              )}
            </motion.div>
          </AnimatePresence>

          <div className="flex items-center justify-between mt-8 pt-6 border-t border-border">
            <Button variant="ghost" onClick={handleBack} disabled={step === 0}>
              <ArrowLeft className="w-4 h-4 mr-2" /> Back
            </Button>
            <Button onClick={step === 4 ? () => onComplete?.() : handleNext} disabled={!canProceed()} variant={step === 4 ? 'premium' : 'primary'}>
              {step === 4 ? (
                <>{'Start Your Journey'} <Sparkles className="w-4 h-4 ml-2" /></>
              ) : (
                <>{'Continue'} <ArrowRight className="w-4 h-4 ml-2" /></>
              )}
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
