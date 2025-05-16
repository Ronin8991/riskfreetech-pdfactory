'use client';

import { useSession, signOut } from 'next-auth/react';
import { Button, Navbar, NavbarBrand, NavbarContent, NavbarItem, Link } from '@nextui-org/react';
import Image from 'next/image';

export default function Navigation() {
  const { data: session } = useSession();

  const getAgencyUrl = (agencyName: string) => {
    return `/${agencyName.toLowerCase().replace(/\s+/g, '')}`;
  };

  return (
    <Navbar className="sticky top-0 z-50 bg-[#2C3E50] text-white py-2">
      <NavbarBrand>
        <Link href="/" className="font-bold text-inherit flex items-center gap-2 text-white hover:bg-gray-600 px-3 py-1.5 rounded-md transition-colors">
          <Image
            src="/riskfreetech_logo.png"
            alt="RiskFreeTech Logo"
            width={32}
            height={32}
            className="object-contain"
          />
          <span>Home</span>
        </Link>
      </NavbarBrand>
      <NavbarContent justify="end" className="gap-4">
        {session ? (
          <>
            <NavbarItem>
              <span className="text-sm text-gray-200">
                Ciao, {session.user?.name}
              </span>
            </NavbarItem>
            {session.user?.role === 'admin' ? (
              <NavbarItem>
                <Link href="/hubs" className="text-white hover:bg-gray-600 px-3 py-1.5 rounded-md transition-colors">
                  Admin Hub
                </Link>
              </NavbarItem>
            ) : (
              <NavbarItem>
                <Link 
                  href={getAgencyUrl(session.user?.agency?.name || '')} 
                  className="text-white hover:bg-gray-600 px-3 py-1.5 rounded-md transition-colors"
                >
                  {session.user?.agency?.name} Hub
                </Link>
              </NavbarItem>
            )}
            <NavbarItem>
              <Button 
                variant="flat"
                onClick={() => signOut()}
                className="text-white hover:bg-gray-600 px-3 py-1.5 rounded-md transition-colors"
              >
                Logout
              </Button>
            </NavbarItem>
          </>
        ) : (
          <NavbarItem>
            <Link href="/login" className="text-white hover:bg-gray-600 px-3 py-1.5 rounded-md transition-colors">
              Login
            </Link>
          </NavbarItem>
        )}
      </NavbarContent>
    </Navbar>
  );
} 