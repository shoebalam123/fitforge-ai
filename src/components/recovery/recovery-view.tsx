'use client';

import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { Button } from '@/components/ui/button';
import { Moon, Droplets, Zap, Shield, Activity, Plus } from 'lucide-react';
import { calculateRecoveryScore, calculateReadiness } from '@/lib/utils';

export function RecoveryView() {
  const [sleep, setSleep] = useState(7.5);
  const [water, setWater] = useState(6);
  const [energy, setEnergy] = useState(8);

  const recoveryScore = calculateRecoveryScore(sleep, water, energy);
  const readinessScore = calculateReadiness(recoveryScore, 4500, 4200);

  const getScoreColor = (score: number) => {
    if (score >= 80) return 'text-emerald-400';
    if (score >= 60) return 'text-yellow-400';
    if (score >= 40) return 'text-orange-400';
    return 'text-red-400';
  };

  const getScoreBg = (score: number) => {
    if (score >= 80) return 'from-emerald-500/20 to-emerald-500/5';
    if (score >= 60) return 'from-yellow-500/20 to-yellow-500/5';
    if (score >= 40) return 'from-orange-500/20 to-orange-500/5';
    return 'from-red-500/20 to-red-500/5';
  };

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card glass className={`bg-gradient-to-br ${getScoreBg(readinessScore)}`}>
          <CardContent className="p-8 text-center">
            <div className="text-sm text-muted-foreground mb-2">Readiness Score</div>
            <div className={`text-6xl font-bold mb-2 ${getScoreColor(readinessScore)}`}>
              {readinessScore}
            </div>
            <div className="text-sm text-muted-foreground">/ 100</div>
            <Progress value={readinessScore} size="md" className="my-4 max-w-xs mx-auto" />
            <p className="text-sm text-muted-foreground">
              {readinessScore >= 80
                ? "You're fully recovered. Time to crush it!"
                : readinessScore >= 60
                  ? 'Good recovery. Train as planned.'
                  : readinessScore >= 40
                    ? 'Moderate recovery. Consider lighter workout.'
                    : 'Low recovery. Take a rest day or do light cardio.'}
            </p>
          </CardContent>
        </Card>

        <Card glass>
          <CardContent className="p-8">
            <div className="text-sm text-muted-foreground mb-2">Recovery Score</div>
            <div className={`text-4xl font-bold mb-4 ${getScoreColor(recoveryScore)}`}>
              {recoveryScore}
            </div>
            <div className="space-y-4">
              <div>
                <div className="flex items-center justify-between text-sm mb-2">
                  <span className="flex items-center gap-2">
                    <Moon className="w-4 h-4 text-indigo-400" /> Sleep
                  </span>
                  <span className="font-medium">{sleep}h</span>
                </div>
                <div className="flex gap-1">
                  {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((hour) => (
                    <button
                      key={hour}
                      onClick={() => setSleep(hour)}
                      className={`flex-1 h-2 rounded-full transition-all ${
                        hour <= sleep ? 'bg-indigo-400' : 'bg-secondary'
                      }`}
                    />
                  ))}
                </div>
              </div>
              <div>
                <div className="flex items-center justify-between text-sm mb-2">
                  <span className="flex items-center gap-2">
                    <Droplets className="w-4 h-4 text-blue-400" /> Water
                  </span>
                  <span className="font-medium">{water} glasses</span>
                </div>
                <div className="flex gap-1">
                  {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((glass) => (
                    <button
                      key={glass}
                      onClick={() => setWater(glass)}
                      className={`flex-1 h-2 rounded-full transition-all ${
                        glass <= water ? 'bg-blue-400' : 'bg-secondary'
                      }`}
                    />
                  ))}
                </div>
              </div>
              <div>
                <div className="flex items-center justify-between text-sm mb-2">
                  <span className="flex items-center gap-2">
                    <Zap className="w-4 h-4 text-yellow-400" /> Energy
                  </span>
                  <span className="font-medium">{energy}/10</span>
                </div>
                <div className="flex gap-1">
                  {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((level) => (
                    <button
                      key={level}
                      onClick={() => setEnergy(level)}
                      className={`flex-1 h-2 rounded-full transition-all ${
                        level <= energy ? 'bg-yellow-400' : 'bg-secondary'
                      }`}
                    />
                  ))}
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        {[
          { icon: Activity, label: 'HRV', value: '52 ms', status: 'Normal' },
          { icon: Moon, label: 'Deep Sleep', value: '2h 15m', status: 'Good' },
          { icon: Shield, label: 'Recovery Tip', value: 'Hydrate more', status: 'Action' },
        ].map((item) => (
          <Card key={item.label} glass>
            <CardContent className="p-4 flex items-center gap-3">
              <item.icon className="w-8 h-8 text-primary" />
              <div>
                <div className="text-xs text-muted-foreground">{item.label}</div>
                <div className="font-semibold">{item.value}</div>
                <div className="text-xs text-muted-foreground">{item.status}</div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
