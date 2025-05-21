'use client';

import { useState, useEffect, Suspense } from 'react';
import { signIn, useSession } from 'next-auth/react';
import { useRouter, useSearchParams } from 'next/navigation';
import { Card, CardBody, CardHeader, Input, Button } from '@heroui/react';

// New component to handle searchParams
function LoginForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const { data: session, status } = useSession();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    if (status === 'authenticated' && session) {
      const callbackUrl = searchParams.get('from') || '/';
      router.push(callbackUrl);
    }
  }, [status, session, router, searchParams]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setIsLoading(true);

    try {
      const result = await signIn('credentials', {
        email,
        password,
        redirect: false,
        callbackUrl: searchParams.get('from') || '/'
      });

      if (result?.error) {
        setError('Invalid email or password');
      } else if (result?.url) {
        router.push(result.url);
      }
    } catch {
      setError('An error occurred. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  if (status === 'loading') {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-white">Loading...</div>
      </div>
    );
  }

  if (status === 'authenticated') {
    return null;
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-transparent py-12 px-4 sm:px-6 lg:px-8">
      <Card className="w-full max-w-md bg-transparent shadow-none">
        <CardHeader className="flex flex-col items-center space-y-2">
          <h2 className="text-2xl font-bold text-white">Sign in to your account</h2>
        </CardHeader>
        <CardBody>
          <form onSubmit={handleSubmit} className="space-y-6">
            {error && (
              <div className="text-red-500 text-sm text-center">{error}</div>
            )}
            <div className="space-y-2">
              <label className="block text-sm font-medium text-white">Email</label>
              <Input
                type="email"
                value={email}
                onChange={(e: React.ChangeEvent<HTMLInputElement>) => setEmail(e.target.value)}
                required
                fullWidth
                classNames={{
                  input: "text-white",
                  inputWrapper: "bg-gray-700/50 border-none shadow-none",
                }}
              />
            </div>
            <div className="space-y-2">
              <label className="block text-sm font-medium text-white">Password</label>
              <Input
                type="password"
                value={password}
                onChange={(e: React.ChangeEvent<HTMLInputElement>) => setPassword(e.target.value)}
                required
                fullWidth
                classNames={{
                  input: "text-white",
                  inputWrapper: "bg-gray-700/50 border-none shadow-none",
                }}
              />
            </div>
            <Button
              type="submit"
              color="primary"
              fullWidth
              isLoading={isLoading}
              className="bg-[#2C3E50] text-white hover:bg-[#34495E]"
            >
              Sign in
            </Button>
          </form>
        </CardBody>
      </Card>
    </div>
  );
}

export default function LoginPage() {
  return (
    <Suspense fallback={<div>Loading page...</div>}>
      <LoginForm />
    </Suspense>
  );
} 