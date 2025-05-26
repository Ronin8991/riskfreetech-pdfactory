'use client';

import { HeroUIProvider } from '@heroui/react';
import { Sales2AppProvider } from '@/contexts/Sales2AppContext';

export function Providers({ children }: { children: React.ReactNode }) {
  return (
    <HeroUIProvider>
      <Sales2AppProvider>
        {children}
      </Sales2AppProvider>
    </HeroUIProvider>
  );
} 