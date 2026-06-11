'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { UtensilsCrossed, RotateCcw, ChevronRight, Sparkles, Sun, Moon, Sunrise, Sunset, Coffee } from 'lucide-react';

const indianFoodDB = {
  breakfast: [
    { name: 'Masala Oats with Veggies', cals: 280, protein: 12, carbs: 45, fats: 6, tags: ['indian_vegetarian', 'south_indian', 'north_indian'] },
    { name: 'Moong Dal Chilla (2)', cals: 220, protein: 14, carbs: 28, fats: 8, tags: ['indian_vegetarian', 'north_indian'] },
    { name: 'Paneer Paratha + Curd', cals: 380, protein: 18, carbs: 38, fats: 16, tags: ['indian_vegetarian', 'north_indian'] },
    { name: 'Idli (4) + Sambar', cals: 310, protein: 10, carbs: 62, fats: 3, tags: ['indian_vegetarian', 'south_indian', 'tamil'] },
    { name: 'Egg Bhurji + 2 Roti', cals: 350, protein: 22, carbs: 30, fats: 14, tags: ['indian_non_vegetarian'] },
    { name: 'Dosa + Coconut Chutney', cals: 290, protein: 8, carbs: 52, fats: 6, tags: ['indian_vegetarian', 'south_indian', 'tamil'] },
    { name: 'Protein Smoothie Bowl', cals: 320, protein: 30, carbs: 35, fats: 8, tags: ['vegan', 'indian_vegetarian'] },
    { name: 'Poha with Peanuts & Lemon', cals: 260, protein: 7, carbs: 48, fats: 6, tags: ['indian_vegetarian', 'jain'] },
    { name: 'Chicken Oats Porridge', cals: 340, protein: 28, carbs: 32, fats: 10, tags: ['indian_non_vegetarian'] },
    { name: 'Upma with Vegetables', cals: 270, protein: 8, carbs: 50, fats: 5, tags: ['indian_vegetarian', 'south_indian', 'andhra'] },
  ],
  lunch: [
    { name: 'Chicken Breast + Brown Rice + Veg Sabzi', cals: 550, protein: 45, carbs: 55, fats: 14, tags: ['indian_non_vegetarian'] },
    { name: 'Dal + Rice + Roasted Papad + Salad', cals: 480, protein: 18, carbs: 72, fats: 10, tags: ['indian_vegetarian', 'north_indian'] },
    { name: 'Fish Curry + Rice', cals: 520, protein: 38, carbs: 55, fats: 16, tags: ['indian_non_vegetarian', 'kerala', 'andhra'] },
    { name: 'Sambar Rice + Aviyal', cals: 450, protein: 14, carbs: 68, fats: 12, tags: ['indian_vegetarian', 'south_indian', 'tamil'] },
    { name: 'Rajma Chawal + Curd', cals: 520, protein: 20, carbs: 74, fats: 14, tags: ['indian_vegetarian', 'north_indian'] },
    { name: 'Paneer Butter Masala + Naan (2)', cals: 580, protein: 28, carbs: 50, fats: 26, tags: ['indian_vegetarian', 'north_indian'] },
    { name: 'Grilled Fish + Quinoa + Roasted Veg', cals: 480, protein: 42, carbs: 40, fats: 16, tags: ['indian_non_vegetarian'] },
    { name: 'Chole Bhature (1 bhatura)', cals: 520, protein: 16, carbs: 65, fats: 22, tags: ['indian_vegetarian', 'north_indian'] },
    { name: 'Lemon Rasam Rice + Potato Roast', cals: 380, protein: 10, carbs: 68, fats: 8, tags: ['indian_vegetarian', 'south_indian', 'tamil'] },
    { name: 'Egg Curry + Rice', cals: 450, protein: 24, carbs: 55, fats: 16, tags: ['indian_non_vegetarian'] },
  ],
  snack: [
    { name: 'Roasted Makhana (50g)', cals: 180, protein: 8, carbs: 28, fats: 4, tags: ['indian_vegetarian', 'vegan', 'jain'] },
    { name: 'Sprouts Chaat', cals: 150, protein: 10, carbs: 22, fats: 3, tags: ['indian_vegetarian', 'vegan'] },
    { name: 'Greek Yogurt + Mixed Nuts', cals: 220, protein: 16, carbs: 12, fats: 14, tags: ['indian_vegetarian', 'north_indian'] },
    { name: 'Fruit Bowl + Chia Seeds', cals: 160, protein: 4, carbs: 32, fats: 3, tags: ['indian_vegetarian', 'vegan', 'jain'] },
    { name: 'Chicken Tikka (3 pcs)', cals: 200, protein: 28, carbs: 4, fats: 9, tags: ['indian_non_vegetarian'] },
    { name: 'Peanut Chaat', cals: 240, protein: 12, carbs: 18, fats: 14, tags: ['indian_vegetarian', 'vegan'] },
    { name: 'Dhokla (2 pcs)', cals: 160, protein: 6, carbs: 28, fats: 3, tags: ['indian_vegetarian', 'jain'] },
    { name: 'Protein Lassi', cals: 200, protein: 18, carbs: 22, fats: 5, tags: ['indian_vegetarian'] },
    { name: 'Roasted Chana + Coconut', cals: 190, protein: 10, carbs: 24, fats: 7, tags: ['indian_vegetarian', 'vegan'] },
    { name: 'Veg Handvo (1 slice)', cals: 180, protein: 6, carbs: 28, fats: 6, tags: ['indian_vegetarian', 'jain'] },
  ],
  dinner: [
    { name: 'Grilled Chicken + Sauteed Veggies', cals: 420, protein: 42, carbs: 20, fats: 18, tags: ['indian_non_vegetarian'] },
    { name: 'Dal + Roti (2) + Lauki Sabzi', cals: 420, protein: 16, carbs: 56, fats: 12, tags: ['indian_vegetarian', 'north_indian'] },
    { name: 'Paneer Tikka + Mint Chutney + Salad', cals: 340, protein: 24, carbs: 12, fats: 22, tags: ['indian_vegetarian', 'north_indian'] },
    { name: 'Meen Moilee + Appam (2)', cals: 480, protein: 30, carbs: 44, fats: 20, tags: ['indian_non_vegetarian', 'kerala'] },
    { name: 'Tofu Stir Fry + Brown Rice', cals: 380, protein: 22, carbs: 48, fats: 12, tags: ['vegan', 'indian_vegetarian'] },
    { name: 'Mixed Veg Curry + Roti (2)', cals: 380, protein: 12, carbs: 52, fats: 14, tags: ['indian_vegetarian', 'north_indian'] },
    { name: 'Chicken Chettinad + Rice', cals: 520, protein: 36, carbs: 55, fats: 18, tags: ['indian_non_vegetarian', 'tamil'] },
    { name: 'Rasam + Papad + Curd Rice', cals: 320, protein: 10, carbs: 54, fats: 6, tags: ['indian_vegetarian', 'south_indian', 'tamil'] },
    { name: 'Egg Curry + Roti (2)', cals: 380, protein: 22, carbs: 34, fats: 16, tags: ['indian_non_vegetarian'] },
    { name: 'Andhra Pepper Chicken + Rice', cals: 480, protein: 35, carbs: 50, fats: 16, tags: ['indian_non_vegetarian', 'andhra'] },
  ],
};

const mealIcons: Record<string, any> = {
  breakfast: Sun,
  lunch: Sun,
  snack: Coffee,
  dinner: Moon,
  pre_workout: Sunrise,
  post_workout: Sunset,
};

export function NutritionView() {
  const [meals, setMeals] = useState({
    breakfast: indianFoodDB.breakfast[0],
    lunch: indianFoodDB.lunch[0],
    snack: indianFoodDB.snack[0],
    dinner: indianFoodDB.dinner[0],
  });

  const [selectedMeal, setSelectedMeal] = useState<string | null>(null);

  const totals = Object.values(meals).reduce((acc, meal) => ({
    cals: acc.cals + meal.cals,
    protein: acc.protein + meal.protein,
    carbs: acc.carbs + meal.carbs,
    fats: acc.fats + meal.fats,
  }), { cals: 0, protein: 0, carbs: 0, fats: 0 });

  const replaceMeal = (category: string) => {
    const db = indianFoodDB[category as keyof typeof indianFoodDB];
    if (!db) return;
    const filtered = db.filter((m) => m.name !== meals[category as keyof typeof meals]?.name);
    const random = filtered[Math.floor(Math.random() * filtered.length)];
    setMeals((prev) => ({ ...prev, [category]: random }));
    setSelectedMeal(null);
  };

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-4 gap-4">
        {[
          { label: 'Calories', value: `${totals.cals}`, target: '2,400', color: 'text-orange-400', progress: (totals.cals / 2400) * 100 },
          { label: 'Protein', value: `${totals.protein}g`, target: '165g', color: 'text-blue-400', progress: (totals.protein / 165) * 100 },
          { label: 'Carbs', value: `${totals.carbs}g`, target: '280g', color: 'text-green-400', progress: (totals.carbs / 280) * 100 },
          { label: 'Fats', value: `${totals.fats}g`, target: '65g', color: 'text-yellow-400', progress: (totals.fats / 65) * 100 },
        ].map((macro) => (
          <Card key={macro.label} glass>
            <CardContent className="p-4 text-center">
              <div className={`text-lg font-bold ${macro.color}`}>{macro.value}</div>
              <div className="text-xs text-muted-foreground">{macro.label}</div>
              <div className="text-[10px] text-muted-foreground">/ {macro.target}</div>
              <Progress value={Math.min(macro.progress, 100)} size="sm" className="mt-2" />
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {Object.entries(meals).map(([category, meal]) => {
          const Icon = mealIcons[category] || Sun;
          const db = indianFoodDB[category as keyof typeof indianFoodDB];
          const alternatives = db?.filter((m) => m.name !== meal.name).slice(0, 3) || [];

          return (
            <Card key={category} glass className="group">
              <CardContent className="p-4">
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center gap-2">
                    <div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center">
                      <Icon className="w-4 h-4 text-primary" />
                    </div>
                    <span className="text-sm font-medium capitalize">{category}</span>
                  </div>
                  <Button variant="ghost" size="sm" onClick={() => setSelectedMeal(selectedMeal === category ? null : category)}>
                    <RotateCcw className="w-3 h-3 mr-1" />
                    Swap
                  </Button>
                </div>
                <div className="text-sm font-medium mb-1">{meal.name}</div>
                <div className="flex gap-3 text-xs text-muted-foreground">
                  <span className="text-orange-400">{meal.cals} cal</span>
                  <span className="text-blue-400">P: {meal.protein}g</span>
                  <span className="text-green-400">C: {meal.carbs}g</span>
                  <span className="text-yellow-400">F: {meal.fats}g</span>
                </div>

                <AnimatePresence>
                  {selectedMeal === category && (
                    <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} className="overflow-hidden">
                      <div className="mt-3 pt-3 border-t border-border space-y-2">
                        <p className="text-xs text-muted-foreground">Alternatives:</p>
                        {alternatives.map((alt) => (
                          <button
                            key={alt.name}
                            onClick={() => {
                              setMeals((prev) => ({ ...prev, [category]: alt }));
                              setSelectedMeal(null);
                            }}
                            className="w-full text-left p-2 rounded-lg bg-secondary/50 hover:bg-secondary text-sm transition-colors"
                          >
                            <div className="font-medium">{alt.name}</div>
                            <div className="text-xs text-muted-foreground">{alt.cals} cal | P: {alt.protein}g | C: {alt.carbs}g | F: {alt.fats}g</div>
                          </button>
                        ))}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </CardContent>
            </Card>
          );
        })}
      </div>
    </div>
  );
}
