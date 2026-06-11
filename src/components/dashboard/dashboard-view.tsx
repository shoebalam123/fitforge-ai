'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { Sparkles, Dumbbell, UtensilsCrossed, Activity, Brain, Trophy, ChevronRight, Calendar, Flame, Clock, Zap } from 'lucide-react';

export function DashboardView() {
  const [activeTab] = useState('overview');

  const todayWorkout = {
    name: 'Push Day',
    exercises: ['Bench Press', 'Overhead Press', 'Incline Dumbbell Press', 'Lateral Raises', 'Tricep Pushdowns'],
    duration: '45 min',
    calories: '320',
  };

  return (
    <div className="min-h-screen bg-background">
      <header className="sticky top-0 z-50 border-b border-border/50 bg-background/80 backdrop-blur-xl">
        <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Sparkles className="w-5 h-5 text-primary" />
            <span className="font-bold">FITFORGE</span>
          </div>
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2 text-sm">
              <Zap className="w-4 h-4 text-yellow-400" />
              <span className="font-semibold">Level 12</span>
              <span className="text-muted-foreground">•</span>
              <span className="text-muted-foreground">1,450 XP</span>
            </div>
            <div className="w-8 h-8 rounded-full bg-gradient-to-br from-emerald-400 to-cyan-400 flex items-center justify-center text-white text-sm font-bold">U</div>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 py-8">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="mb-8">
          <h1 className="text-3xl font-bold mb-1">Good Morning, Athlete</h1>
          <p className="text-muted-foreground">Ready to crush your goals today?</p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="lg:col-span-2">
            <Card glass className="h-full">
              <CardContent className="p-6">
                <div className="flex items-center justify-between mb-4">
                  <div>
                    <h2 className="text-lg font-semibold">Today's Workout</h2>
                    <p className="text-sm text-muted-foreground">{todayWorkout.name}</p>
                  </div>
                  <div className="flex items-center gap-4 text-sm text-muted-foreground">
                    <span className="flex items-center gap-1"><Clock className="w-4 h-4" />{todayWorkout.duration}</span>
                    <span className="flex items-center gap-1"><Flame className="w-4 h-4" />{todayWorkout.calories}</span>
                  </div>
                </div>
                <div className="space-y-2 mb-6">
                  {todayWorkout.exercises.map((ex, i) => (
                    <div key={i} className="flex items-center justify-between p-3 rounded-xl bg-secondary/50 hover:bg-secondary/80 transition-colors cursor-pointer">
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center text-xs font-bold text-primary">{i + 1}</div>
                        <span className="text-sm font-medium">{ex}</span>
                      </div>
                      <ChevronRight className="w-4 h-4 text-muted-foreground" />
                    </div>
                  ))}
                </div>
                <Button variant="premium" className="w-full">Start Workout</Button>
              </CardContent>
            </Card>
          </motion.div>

          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="space-y-4">
            <Card glass>
              <CardContent className="p-4">
                <div className="flex items-center justify-between mb-3">
                  <span className="text-sm font-medium">Recovery Score</span>
                  <span className="text-2xl font-bold text-emerald-400">87</span>
                </div>
                <Progress value={87} size="sm" />
                <p className="text-xs text-muted-foreground mt-2">Ready for today's workout</p>
              </CardContent>
            </Card>

            <Card glass>
              <CardContent className="p-4">
                <div className="flex items-center justify-between mb-3">
                  <span className="text-sm font-medium">Calories Eaten</span>
                  <span className="text-sm font-medium">1,450 / 2,400</span>
                </div>
                <Progress value={60} size="sm" indicatorClassName="bg-orange-400" />
              </CardContent>
            </Card>

            <Card glass>
              <CardContent className="p-4">
                <div className="flex items-center justify-between mb-3">
                  <span className="text-sm font-medium">Protein</span>
                  <span className="text-sm font-medium">85g / 165g</span>
                </div>
                <Progress value={52} size="sm" indicatorClassName="bg-blue-400" />
              </CardContent>
            </Card>

            <Card glass>
              <CardContent className="p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <span className="text-sm font-medium">Streak</span>
                    <div className="flex items-center gap-1 mt-1">
                      <Flame className="w-4 h-4 text-orange-400" />
                      <span className="text-lg font-bold">12 days</span>
                    </div>
                  </div>
                  <Trophy className="w-8 h-8 text-yellow-400" />
                </div>
              </CardContent>
            </Card>
          </motion.div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <Card glass>
            <CardHeader>
              <CardTitle className="text-base flex items-center gap-2"><Dumbbell className="w-4 h-4" /> Weekly Plan</CardTitle>
            </CardHeader>
            <CardContent>
              {[
                { day: 'Mon', workout: 'Chest + Triceps', done: true },
                { day: 'Tue', workout: 'Back + Biceps', done: true },
                { day: 'Wed', workout: 'Legs', done: false },
                { day: 'Thu', workout: 'Shoulders', done: false },
                { day: 'Fri', workout: 'Push', done: false },
                { day: 'Sat', workout: 'Pull', done: false },
                { day: 'Sun', workout: 'Rest', done: false },
              ].map((day) => (
                <div key={day.day} className={`flex items-center justify-between py-2 border-b border-border/50 last:border-0 ${day.done ? 'opacity-60' : ''}`}>
                  <div className="flex items-center gap-3">
                    <div className={`w-8 h-8 rounded-lg flex items-center justify-center text-xs font-bold ${day.done ? 'bg-primary/20 text-primary' : 'bg-secondary text-muted-foreground'}`}>
                      {day.day}
                    </div>
                    <span className="text-sm">{day.workout}</span>
                  </div>
                  {day.done && <Check className="w-4 h-4 text-primary" />}
                </div>
              ))}
            </CardContent>
          </Card>

          <Card glass>
            <CardHeader>
              <CardTitle className="text-base flex items-center gap-2"><UtensilsCrossed className="w-4 h-4" /> Today's Meals</CardTitle>
            </CardHeader>
            <CardContent>
              {[
                { meal: 'Oats + Whey Protein', cal: 350, time: 'Breakfast' },
                { meal: 'Chicken Rice Bowl', cal: 650, time: 'Lunch' },
                { meal: 'Paneer Salad', cal: 280, time: 'Snack' },
                { meal: 'Dal + Roti + Veg', cal: 520, time: 'Dinner' },
              ].map((m, i) => (
                <div key={i} className="flex items-center justify-between py-2 border-b border-border/50 last:border-0">
                  <div>
                    <div className="text-sm font-medium">{m.meal}</div>
                    <div className="text-xs text-muted-foreground">{m.time}</div>
                  </div>
                  <span className="text-sm text-muted-foreground">{m.cal} cal</span>
                </div>
              ))}
            </CardContent>
          </Card>

          <Card glass>
            <CardHeader>
              <CardTitle className="text-base flex items-center gap-2"><Activity className="w-4 h-4" /> Weekly Progress</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div>
                  <div className="flex justify-between text-sm mb-1">
                    <span>Weight</span>
                    <span className="font-medium">72.5 kg</span>
                  </div>
                  <Progress value={65} size="sm" />
                </div>
                <div>
                  <div className="flex justify-between text-sm mb-1">
                    <span>Strength</span>
                    <span className="font-medium">+12%</span>
                  </div>
                  <Progress value={72} size="sm" indicatorClassName="bg-purple-400" />
                </div>
                <div>
                  <div className="flex justify-between text-sm mb-1">
                    <span>Goal</span>
                    <span className="font-medium">68%</span>
                  </div>
                  <Progress value={68} size="sm" indicatorClassName="bg-cyan-400" />
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </main>
    </div>
  );
}

function Check(props: any) {
  return (
    <svg {...props} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <polyline points="20 6 9 17 4 12" />
    </svg>
  );
}
