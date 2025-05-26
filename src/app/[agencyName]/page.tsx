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
          {/* App Widgets for Risk Free */}
          {normalizedAgencyName === 'riskfree' && (
            <div className="mt-6">
              <h3 className="text-lg font-semibold mb-4">Applications</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {/* Energy Companion Widget */}
                <Link href="/riskfree/energycompanion" className="group">
                  <Card className="h-32 hover:shadow-lg transition-shadow cursor-pointer bg-gradient-to-br from-blue-500 to-blue-600 text-white">
                    <CardBody className="flex flex-col items-center justify-center text-center p-4">
                      <Image 
                        src="/preventivatore_logo.png" 
                        alt="Energy Companion" 
                        width={32} 
                        height={32} 
                        className="w-8 h-8 mb-2 group-hover:scale-110 transition-transform" 
                      />
                      <h4 className="font-semibold text-lg">Energy Companion</h4>
                      <p className="text-sm opacity-90">Preventivatore energetico</p>
                    </CardBody>
                  </Card>
                </Link>

                {/* Sales Loader Widget */}
                <Link href="/riskfree/loader" className="group">
                  <Card className="h-32 hover:shadow-lg transition-shadow cursor-pointer bg-gradient-to-br from-green-500 to-green-600 text-white">
                    <CardBody className="flex flex-col items-center justify-center text-center p-4">
                      <div className="w-8 h-8 mb-2 group-hover:scale-110 transition-transform">
                        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-8 h-8">
                          <path strokeLinecap="round" strokeLinejoin="round" d="M3 16.5v2.25A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75V16.5M16.5 12L12 16.5m0 0L7.5 12m4.5 4.5V3" />
                        </svg>
                      </div>
                      <h4 className="font-semibold text-lg">Sales Loader</h4>
                      <p className="text-sm opacity-90">Gestione vendite</p>
                    </CardBody>
                  </Card>
                </Link>
              </div>
            </div>
          )}
        </CardBody>
      </Card>
    </div>
  );
} 