'use client';

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { TrendingUp, TrendingDown, Activity, Target, Flame, Dumbbell, Heart } from 'lucide-react';

export function AnalyticsView() {
  const fitnessScore = {
    overall: 72,
    strength: 68,
    endurance: 75,
    flexibility: 60,
    consistency: 82,
  };

  const predictions = [
    { label: '30 Days', weight: '70.2 kg', change: '-2.3 kg' },
    { label: '60 Days', weight: '68.5 kg', change: '-4.0 kg' },
    { label: '90 Days', weight: '67.0 kg', change: '-5.5 kg' },
  ];

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <Card glass className="lg:col-span-2">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Activity className="w-5 h-5 text-primary" />
              Fitness Score
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-center gap-6 mb-6">
              <div className="relative w-24 h-24">
                <svg className="w-24 h-24 -rotate-90" viewBox="0 0 100 100">
                  <circle cx="50" cy="50" r="42" fill="none" stroke="currentColor" className="text-secondary" strokeWidth="8" />
                  <circle
                    cx="50" cy="50" r="42" fill="none" stroke="currentColor"
                    className="text-primary" strokeWidth="8" strokeDasharray={`${(fitnessScore.overall / 100) * 264}`} strokeDashoffset="0"
                    strokeLinecap="round"
                  />
                </svg>
                <div className="absolute inset-0 flex items-center justify-center">
                  <span className="text-2xl font-bold">{fitnessScore.overall}</span>
                </div>
              </div>
              <div className="flex-1 space-y-3">
                {[
                  { label: 'Strength', value: fitnessScore.strength, icon: Dumbbell, color: 'bg-red-400' },
                  { label: 'Endurance', value: fitnessScore.endurance, icon: Heart, color: 'bg-green-400' },
                  { label: 'Flexibility', value: fitnessScore.flexibility, icon: Activity, color: 'bg-blue-400' },
                  { label: 'Consistency', value: fitnessScore.consistency, icon: Target, color: 'bg-purple-400' },
                ].map((item) => (
                  <div key={item.label} className="flex items-center gap-3">
                    <item.icon className="w-4 h-4 text-muted-foreground" />
                    <span className="text-sm w-24">{item.label}</span>
                    <Progress value={item.value} size="sm" indicatorClassName={item.color} />
                    <span className="text-sm font-medium w-8 text-right">{item.value}</span>
                  </div>
                ))}
              </div>
            </div>
          </CardContent>
        </Card>

        <Card glass>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Target className="w-5 h-5 text-primary" />
              Transformation Prediction
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {predictions.map((p) => (
                <div key={p.label} className="p-3 rounded-xl bg-secondary/50">
                  <div className="text-xs text-muted-foreground">{p.label}</div>
                  <div className="flex items-center justify-between mt-1">
                    <span className="font-semibold">{p.weight}</span>
                    <span className="text-sm text-emerald-400 flex items-center gap-1">
                      <TrendingDown className="w-3 h-3" />
                      {p.change}
                    </span>
                  </div>
                  <Progress value={65} size="sm" className="mt-2" />
                </div>
              ))}
              <div className="text-xs text-muted-foreground text-center mt-2">
                Based on current adherence score: 72%
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        {[
          { icon: TrendingDown, label: 'Weight Trend', value: '72.5 kg', change: '-1.2 kg this week', color: 'text-emerald-400' },
          { icon: TrendingUp, label: 'Strength Progress', value: '+12%', change: 'Bench: +5kg, Squat: +7kg', color: 'text-blue-400' },
          { icon: Flame, label: 'Goal Completion', value: '68%', change: 'On track for 90-day goal', color: 'text-orange-400' },
        ].map((item) => (
          <Card key={item.label} glass>
            <CardContent className="p-4">
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm text-muted-foreground">{item.label}</span>
                <item.icon className={`w-4 h-4 ${item.color}`} />
              </div>
              <div className="text-xl font-bold">{item.value}</div>
              <div className="text-xs text-muted-foreground mt-1">{item.change}</div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
