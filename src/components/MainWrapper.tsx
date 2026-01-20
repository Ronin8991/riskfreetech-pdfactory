"use client";
import { usePathname } from 'next/navigation';

export default function MainWrapper({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const isEnergyCompanion = pathname === '/riskfree/energycompanion';
  const isHome = pathname === '/';
  return (
    <main className={isEnergyCompanion || isHome ? '' : 'container mx-auto px-4 py-8'}>
      {children}
    </main>
  );
} 
