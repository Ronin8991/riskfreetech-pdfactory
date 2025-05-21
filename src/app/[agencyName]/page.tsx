'use client';

import { useSession } from 'next-auth/react';
import { useRouter } from 'next/navigation';
import { useEffect } from 'react';
import { Card, CardBody, CardHeader } from '@heroui/react';
import { use } from 'react';
import Link from 'next/link';
import Image from 'next/image';

export default function AgencyHubPage({ params }: { params: Promise<{ agencyName: string }> }) {
  const { agencyName } = use(params);
  const { data: session, status } = useSession();
  const router = useRouter();

  useEffect(() => {
    if (status === 'unauthenticated') {
      router.push('/login');
    } else if (status === 'authenticated') {
      // Allow access if user is admin or if the hub matches their agency
      const isAdmin = session?.user?.role === 'admin';
      const sessionAgencyNameNormalized = session?.user?.agency?.name?.toLowerCase().replace(/\s+/g, '');
      const urlAgencyNameNormalized = agencyName.toLowerCase().replace(/\s+/g, '');
      const isUserHub = sessionAgencyNameNormalized === urlAgencyNameNormalized;
      
      if (!isAdmin && !isUserHub) {
        router.push('/');
      }
    }
  }, [session, status, router, agencyName]);

  if (status === 'loading') {
    return <div>Loading...</div>;
  }

  // Mock data - replace with actual data from your backend
  const hubData = {
    'riskfree': {
      name: 'Risk Free',
      description: 'Welcome to Risk Free hub!',
      stats: {
        agencies: 1,
        activeUsers: 5,
        projects: 3
      }
    },
    'northregion': {
      name: 'North Region',
      description: 'Welcome to North Region hub!',
      stats: {
        agencies: 3,
        activeUsers: 12,
        projects: 8
      }
    },
    'southregion': {
      name: 'South Region',
      description: 'Welcome to South Region hub!',
      stats: {
        agencies: 2,
        activeUsers: 8,
        projects: 5
      }
    }
  };

  const currentHub = hubData[agencyName.toLowerCase() as keyof typeof hubData];

  // Normalize agency name for comparison
  const normalizedAgencyName = agencyName.trim().toLowerCase().replace(/\/+$/, '');

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold">Hub Dashboard</h1>
      <Card>
        <CardHeader>
          <h2 className="text-xl font-semibold">
            {currentHub?.name || 'Unknown Hub'}
          </h2>
        </CardHeader>
        <CardBody>
          <p className="mb-4">{currentHub?.description}</p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
            <div className="bg-default-50 p-4 rounded-lg">
              <h3 className="font-semibold mb-2">Agencies</h3>
              <p className="text-2xl">{currentHub?.stats.agencies}</p>
            </div>
            <div className="bg-default-50 p-4 rounded-lg">
              <h3 className="font-semibold mb-2">Active Users</h3>
              <p className="text-2xl">{currentHub?.stats.activeUsers}</p>
            </div>
            <div className="bg-default-50 p-4 rounded-lg">
              <h3 className="font-semibold mb-2">Projects</h3>
              <p className="text-2xl">{currentHub?.stats.projects}</p>
            </div>
          </div>
          {/* Preventivatore Button */}
          {normalizedAgencyName === 'riskfree' && (
            <div className="flex justify-center mt-4">
              <Link href="/riskfree/energycompanion" className="flex items-center gap-2 bg-[#2C3E50] hover:bg-[#34495E] text-white px-6 py-3 rounded-lg shadow transition-colors font-semibold text-lg">
                <Image src="/preventivatore_logo.png" alt="Preventivatore Logo" width={24} height={24} className="w-6 h-6" />
                Preventivatore
              </Link>
            </div>
          )}
        </CardBody>
      </Card>
    </div>
  );
} 