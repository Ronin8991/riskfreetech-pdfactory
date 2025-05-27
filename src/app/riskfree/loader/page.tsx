'use client';

import { useSession } from 'next-auth/react';
import { useRouter } from 'next/navigation';
import { useEffect, useState, useCallback } from 'react';
import { Card, CardBody, CardHeader, Button, Chip, Divider } from '@heroui/react';
import { useSales2App } from '@/contexts/Sales2AppContext';
import { sales2AppAPI } from '@/lib/sales2app';

export default function LoaderPage() {
  const { data: session, status } = useSession();
  const router = useRouter();
  const {
    isAuthenticated: sales2AppAuthenticated,
    user: sales2AppUser,
    isLoading: sales2AppLoading,
    error: sales2AppError,
    sessionTimeRemaining,
    login: sales2AppLogin,
    logout: sales2AppLogout,
  } = useSales2App();

  const [activities, setActivities] = useState<unknown[]>([]);
  const [customers, setCustomers] = useState<unknown[]>([]);
  const [loadingData, setLoadingData] = useState(false);

  useEffect(() => {
    if (status === 'unauthenticated') {
      router.push('/login');
    } else if (status === 'authenticated') {
      // Allow access if user is admin or if the hub matches their agency
      const isAdmin = session?.user?.role === 'admin';
      const sessionAgencyNameNormalized = session?.user?.agency?.name?.toLowerCase().replace(/\s+/g, '');
      const isRiskFreeUser = sessionAgencyNameNormalized === 'riskfree';
      
      if (!isAdmin && !isRiskFreeUser) {
        router.push('/');
      }
    }
  }, [session, status, router]);

  const handleSales2AppLogin = async () => {
    const success = await sales2AppLogin();
    if (success) {
      loadInitialData();
    }
  };

  const loadInitialData = useCallback(async () => {
    if (!sales2AppAuthenticated) return;
    
    setLoadingData(true);
    try {
      const [activitiesData, customersData] = await Promise.all([
        sales2AppAPI.getActivities({ start: 0, length: 10 }),
        sales2AppAPI.getCustomers({ start: 0, length: 10 })
      ]);
      
      setActivities(activitiesData.activities || []);
      setCustomers(customersData.customers || []);
    } catch (error) {
      console.error('Error loading data:', error);
    } finally {
      setLoadingData(false);
    }
  }, [sales2AppAuthenticated]);

  useEffect(() => {
    if (sales2AppAuthenticated) {
      loadInitialData();
    }
  }, [sales2AppAuthenticated, loadInitialData]);

  if (status === 'loading' || sales2AppLoading) {
    return <div>Loading...</div>;
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold">Sales Loader</h1>
        <Button 
          as="a" 
          href="/riskfree" 
          variant="light" 
          size="sm"
        >
          ← Back to Hub
        </Button>
      </div>

      {/* Sales2App Authentication Status */}
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between w-full">
            <h2 className="text-xl font-semibold">Sales2App Connection</h2>
            {sales2AppAuthenticated && (
              <Chip color="success" variant="flat">
                Session: {sessionTimeRemaining}
              </Chip>
            )}
          </div>
        </CardHeader>
        <CardBody>
          {!sales2AppAuthenticated ? (
            <div className="text-center space-y-4">
              <p className="text-default-600">Connect to Sales2App to access your sales data</p>
              {sales2AppError && (
                <p className="text-red-500 text-sm">{sales2AppError}</p>
              )}
              <Button 
                color="primary" 
                onClick={handleSales2AppLogin}
                isLoading={sales2AppLoading}
              >
                Connect to Sales2App
              </Button>
            </div>
          ) : (
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-success">✓ Connected to Sales2App</p>
                  {sales2AppUser && (
                    <p className="text-sm text-default-600">
                      Logged in as: {JSON.stringify(sales2AppUser, null, 2)}
                    </p>
                  )}
                </div>
                <Button 
                  color="danger" 
                  variant="light" 
                  onClick={sales2AppLogout}
                  size="sm"
                >
                  Disconnect
                </Button>
              </div>
            </div>
          )}
        </CardBody>
      </Card>

      {/* Data Display */}
      {sales2AppAuthenticated && (
        <>
          <Divider />
          
          {/* Activities Section */}
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between w-full">
                <h3 className="text-lg font-semibold">Recent Activities</h3>
                <Button 
                  size="sm" 
                  variant="light" 
                  onClick={loadInitialData}
                  isLoading={loadingData}
                >
                  Refresh
                </Button>
              </div>
            </CardHeader>
            <CardBody>
              {loadingData ? (
                <p>Loading activities...</p>
              ) : activities.length > 0 ? (
                <div className="space-y-2">
                  {activities.map((activity, index) => (
                    <div key={index} className="p-3 bg-default-50 rounded-lg">
                      <pre className="text-sm overflow-x-auto">
                        {JSON.stringify(activity, null, 2)}
                      </pre>
                    </div>
                  ))}
                </div>
              ) : (
                <p className="text-default-600">No activities found</p>
              )}
            </CardBody>
          </Card>

          {/* Customers Section */}
          <Card>
            <CardHeader>
              <h3 className="text-lg font-semibold">Recent Customers</h3>
            </CardHeader>
            <CardBody>
              {loadingData ? (
                <p>Loading customers...</p>
              ) : customers.length > 0 ? (
                <div className="space-y-2">
                  {customers.map((customer, index) => (
                    <div key={index} className="p-3 bg-default-50 rounded-lg">
                      <pre className="text-sm overflow-x-auto">
                        {JSON.stringify(customer, null, 2)}
                      </pre>
                    </div>
                  ))}
                </div>
              ) : (
                <p className="text-default-600">No customers found</p>
              )}
            </CardBody>
          </Card>
        </>
      )}
    </div>
  );
} 