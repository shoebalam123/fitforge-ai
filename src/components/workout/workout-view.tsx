'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Dumbbell, ChevronRight, Play, CheckCircle, Clock, Flame, BarChart3, Target, ChevronLeft, ExternalLink } from 'lucide-react';
import { workoutPlans, difficultyLabels } from '@/components/workout/workout-data';
import type { ExerciseDifficulty } from '@/components/workout/workout-data';

const dayColors: Record<string, string> = {
  Monday: 'from-red-500/20 to-red-500/5',
  Tuesday: 'from-blue-500/20 to-blue-500/5',
  Wednesday: 'from-green-500/20 to-green-500/5',
  Thursday: 'from-purple-500/20 to-purple-500/5',
  Friday: 'from-orange-500/20 to-orange-500/5',
  Saturday: 'from-cyan-500/20 to-cyan-500/5',
  Sunday: 'from-gray-500/20 to-gray-500/5',
};

export function WorkoutView() {
  const [difficulty, setDifficulty] = useState<ExerciseDifficulty>('intermediate');
  const plan = workoutPlans[difficulty];
  const [selectedDay, setSelectedDay] = useState(plan[0]);
  const [selectedExercise, setSelectedExercise] = useState<typeof plan[0]['exercises'][0] | null>(null);
  const [completedExercises, setCompletedExercises] = useState<Set<string>>(new Set());

  const toggleComplete = (name: string) => {
    setCompletedExercises((prev) => {
      const next = new Set(prev);
      if (next.has(name)) next.delete(name);
      else next.add(name);
      return next;
    });
  };

  const switchDifficulty = (d: ExerciseDifficulty) => {
    setDifficulty(d);
    const newPlan = workoutPlans[d];
    setSelectedDay(newPlan[0]);
    setSelectedExercise(null);
    setCompletedExercises(new Set());
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
      <div className="lg:col-span-1 space-y-2">
        <div className="flex gap-1 p-1 rounded-xl bg-secondary mb-3">
          {(Object.entries(difficultyLabels) as [ExerciseDifficulty, string][]).map(([key, label]) => (
            <button
              key={key}
              onClick={() => switchDifficulty(key)}
              className={`flex-1 text-xs font-medium px-3 py-1.5 rounded-lg transition-all duration-200 ${
                difficulty === key
                  ? 'bg-primary text-primary-foreground shadow-lg shadow-primary/25'
                  : 'text-muted-foreground hover:text-foreground'
              }`}
            >
              {label}
            </button>
          ))}
        </div>
        <h2 className="text-lg font-semibold mb-3">Weekly Schedule</h2>
        {plan.map((day, i) => (
          <button
            key={day.day}
            onClick={() => { setSelectedDay(day); setSelectedExercise(null); }}
            className={`w-full text-left p-3 rounded-xl border transition-all duration-200 ${
              selectedDay.day === day.day
                ? 'border-primary bg-primary/10 shadow-lg shadow-primary/10'
                : 'border-border hover:border-primary/50 bg-card'
            }`}
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className={`w-8 h-8 rounded-lg flex items-center justify-center text-xs font-bold ${
                  day.exercises.length === 0 ? 'bg-secondary text-muted-foreground' : 'bg-primary/20 text-primary'
                }`}>
                  {day.label[0]}
                </div>
                <div>
                  <div className="text-sm font-medium">{day.label}</div>
                  <div className="text-xs text-muted-foreground">
                    {day.exercises.length === 0 ? 'Rest Day' : `${day.exercises.length} exercises`}
                  </div>
                </div>
              </div>
              {day.exercises.length > 0 && (
                <div className="flex -space-x-1">
                  {['bg-red-400', 'bg-blue-400', 'bg-green-400'].slice(0, Math.min(day.exercises.length, 3)).map((color, ci) => (
                    <div key={ci} className={`w-3 h-3 rounded-full ${color} border-2 border-background`} />
                  ))}
                </div>
              )}
            </div>
          </button>
        ))}
      </div>

      <div className="lg:col-span-2 space-y-4">
        {selectedExercise ? (
          <div>
            <button
              onClick={() => setSelectedExercise(null)}
              className="flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground mb-4 transition-colors"
            >
              <ChevronLeft className="w-4 h-4" />
              Back to {selectedDay.label}
            </button>
            <Card glass>
              <CardContent className="p-4">
                <div className="flex items-center gap-4 mb-4">
                  <div className="flex-1">
                    <h3 className="text-lg font-bold">{selectedExercise.name}</h3>
                    <div className="flex items-center gap-3 text-sm text-muted-foreground mt-1">
                      <span className="flex items-center gap-1"><BarChart3 className="w-3.5 h-3.5" />{selectedExercise.sets} sets</span>
                      <span className="flex items-center gap-1"><Target className="w-3.5 h-3.5" />{selectedExercise.reps} reps</span>
                      <span className="px-2 py-0.5 rounded-md bg-primary/10 text-primary text-xs">{selectedExercise.muscle}</span>
                      <span className="px-2 py-0.5 rounded-md bg-secondary text-xs">{selectedExercise.type}</span>
                    </div>
                  </div>
                  <a
                    href={`https://www.youtube.com/results?search_query=${encodeURIComponent(selectedExercise.name + " exercise tutorial")}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-red-500 text-white hover:bg-red-600 transition-all duration-200 text-sm font-medium shadow-lg shadow-red-500/25"
                  >
                    <ExternalLink className="w-4 h-4" />
                    Watch on YouTube
                  </a>
                </div>
                <div className="p-3 rounded-xl bg-amber-500/10 border border-amber-500/20 text-sm text-amber-600 dark:text-amber-400">
                  Opens YouTube search for &ldquo;{selectedExercise.name} exercise tutorial&rdquo; &mdash; pick the best video and follow along.
                </div>
                <ol className="space-y-2 text-sm text-muted-foreground">
                  <li className="flex gap-2"><span className="font-medium text-foreground">1.</span> Set up the bar/weights at the appropriate height</li>
                  <li className="flex gap-2"><span className="font-medium text-foreground">2.</span> Take a deep breath and brace your core</li>
                  <li className="flex gap-2"><span className="font-medium text-foreground">3.</span> Lower with control for 2-3 seconds</li>
                  <li className="flex gap-2"><span className="font-medium text-foreground">4.</span> Drive through the working muscles explosively</li>
                  <li className="flex gap-2"><span className="font-medium text-foreground">5.</span> Squeeze at the top and repeat</li>
                </ol>
              </CardContent>
            </Card>
          </div>
        ) : (
          <>
            <div className={`p-4 rounded-2xl bg-gradient-to-br ${dayColors[selectedDay.label] || 'from-primary/10 to-transparent'}`}>
              <div className="flex items-center justify-between mb-1">
                <h2 className="text-xl font-bold">{selectedDay.label}</h2>
                {selectedDay.exercises.length > 0 && (
                  <div className="flex items-center gap-3 text-sm text-muted-foreground">
                    <span className="flex items-center gap-1"><Clock className="w-4 h-4" />45 min</span>
                    <span className="flex items-center gap-1"><Flame className="w-4 h-4" />~350 cal</span>
                  </div>
                )}
              </div>
              <p className="text-sm text-muted-foreground">
                {selectedDay.exercises.length === 0 ? 'Rest and recovery day. Focus on nutrition and sleep.' : `${selectedDay.exercises.length} exercises · ${selectedDay.exercises.reduce((s, e) => s + e.sets, 0)} total sets`}
              </p>
            </div>

            <AnimatePresence mode="wait">
              <motion.div key={selectedDay.day} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="space-y-3">
                {selectedDay.exercises.map((ex, i) => (
                  <motion.div
                    key={ex.name}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: i * 0.05 }}
                  >
                    <Card
                      glass
                      className={`cursor-pointer transition-all duration-200 hover:scale-[1.01] ${
                        completedExercises.has(ex.name) ? 'opacity-60' : ''
                      }`}
                      onClick={() => setSelectedExercise(ex)}
                    >
                      <CardContent className="p-4">
                        <div className="flex items-center gap-3">
                          <button
                            onClick={(e) => { e.stopPropagation(); toggleComplete(ex.name); }}
                            className={`w-6 h-6 rounded-full border-2 flex items-center justify-center transition-all ${
                              completedExercises.has(ex.name)
                                ? 'bg-primary border-primary text-primary-foreground'
                                : 'border-muted-foreground hover:border-primary'
                            }`}
                          >
                            {completedExercises.has(ex.name) && <CheckCircle className="w-4 h-4" />}
                          </button>
                          <div className="flex-1">
                            <div className="flex items-center justify-between">
                              <div>
                                <div className="text-sm font-medium">{ex.name}</div>
                                <div className="text-xs text-muted-foreground flex items-center gap-2 mt-0.5">
                                  <span className="flex items-center gap-1"><BarChart3 className="w-3 h-3" />{ex.sets} sets</span>
                                  <span className="flex items-center gap-1"><Target className="w-3 h-3" />{ex.reps} reps</span>
                                  <span>{ex.type}</span>
                                </div>
                              </div>
                              <ChevronRight className="w-4 h-4 text-muted-foreground" />
                            </div>
                            <div className="flex gap-2 mt-2">
                              {ex.primaryMuscles.slice(0, 2).map((m) => (
                                <span key={m.name} className="text-[10px] px-2 py-0.5 rounded-full bg-primary/10 text-primary">
                                  {m.name} {m.percentage}%
                                </span>
                              ))}
                            </div>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  </motion.div>
                ))}
              </motion.div>
            </AnimatePresence>

            {selectedDay.exercises.length > 0 && (
              <Button variant="premium" className="w-full mt-4" size="lg">
                <Play className="w-4 h-4 mr-2" />
                Start Workout
              </Button>
            )}
          </>
        )}
      </div>
    </div>
  );
}
