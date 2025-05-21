'use client';

import { useSession } from 'next-auth/react';
import { useRouter } from 'next/navigation';
import { useEffect } from 'react';
import { Card, CardBody, CardHeader, Button } from '@heroui/react';
import Link from 'next/link';

export default function HubsPage() {
  const { data: session, status } = useSession();
  const router = useRouter();

  useEffect(() => {
    if (status === 'unauthenticated') {
      router.push('/login');
    } else if (status === 'authenticated' && session?.user?.role !== 'admin') {
      router.push('/');
    }
  }, [session, status, router]);

  if (status === 'loading') {
    return <div>Loading...</div>;
  }

  // Only render the content if the user is authenticated and is an admin
  if (status !== 'authenticated' || session?.user?.role !== 'admin') {
    return null;
  }

  // Mock data - replace with actual data from your backend
  const hubs = [
    { id: 'hub1', name: 'Risk Free', agencyCount: 1 },
    { id: 'hub2', name: 'North Region', agencyCount: 3 },
    { id: 'hub3', name: 'South Region', agencyCount: 2 },
  ];

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold">Manage Hubs</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {hubs.map((hub) => (
          <Link key={hub.id} href={`/${hub.name.toLowerCase().replace(/\s+/g, '')}`} prefetch>
            <Card className="hover:scale-105 transition-transform cursor-pointer">
              <CardHeader className="flex justify-between items-center">
                <h2 className="text-xl font-semibold">{hub.name}</h2>
                <Button 
                  color="primary" 
                  size="sm"
                  onClick={(e: React.MouseEvent) => {
                    e.preventDefault();
                    e.stopPropagation();
                    router.push(`/${hub.name.toLowerCase().replace(/\s+/g, '')}/manage`);
                  }}
                >
                  Manage
                </Button>
              </CardHeader>
              <CardBody className="cursor-pointer">
                <p>Agencies: {hub.agencyCount}</p>
              </CardBody>
            </Card>
          </Link>
        ))}
      </div>
    </div>
  );
} 