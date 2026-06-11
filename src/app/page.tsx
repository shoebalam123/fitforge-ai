'use client';

import { useState, useEffect } from 'react';
import { AppShell } from '@/components/app-shell';
import { OnboardingFlow } from '@/components/onboarding/onboarding-flow';
import { useOnboardingStore } from '@/stores/onboarding-store';

export default function AppPage() {
  const [mounted, setMounted] = useState(false);
  const storeCompleted = useOnboardingStore((s) => s.completed);
  const setCompleted = useOnboardingStore((s) => s.setCompleted);
  const [localComplete, setLocalComplete] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) {
    return <div className="min-h-screen bg-background" />;
  }

  const isComplete = localComplete || storeCompleted;

  if (!isComplete) {
    return (
      <OnboardingFlow
        onComplete={() => {
          setCompleted(true);
          setLocalComplete(true);
        }}
      />
    );
  }

  return <AppShell />;
}
