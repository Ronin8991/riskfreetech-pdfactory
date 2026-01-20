'use client';

import { useSession, signOut } from 'next-auth/react';
import { usePathname } from 'next/navigation';
import { Button, Navbar, NavbarBrand, NavbarContent, NavbarItem, Link, Dropdown, DropdownTrigger, DropdownMenu, DropdownItem } from '@heroui/react';
import Image from 'next/image';
import { UserIcon, MenuIcon } from 'lucide-react';

export default function Navigation() {
  const { data: session } = useSession();
  const pathname = usePathname();
  const isHome = pathname === '/';

  if (isHome) {
    return null;
  }

  const getAgencyUrl = (agencyName: string) => {
    return `/${agencyName.toLowerCase().replace(/\s+/g, '')}`;
  };

  const dropdownMenuClass = "bg-[#1f2937] text-white relative right-[5px]";
  const dropdownItemClass = "text-white hover:bg-gray-600 px-3 py-1.5 rounded-md transition-colors block w-full text-left";

  return (
    <Navbar className="sticky top-0 z-50 bg-[#1f2937] text-white py-2">
      <NavbarBrand>
        <Link href="/" className="font-bold text-inherit flex items-center gap-2 text-white hover:bg-gray-600 px-3 py-1.5 rounded-md transition-colors">
          <Image
            src="/riskfreetech_logo.png"
            alt="RiskFreeTech Logo"
            width={32}
            height={32}
            className="object-contain"
          />
          <span>Risk Free Technologies</span>
        </Link>
      </NavbarBrand>
      <NavbarContent justify="end" className="gap-4">
        {session ? (
          <>
            <Dropdown>
              <DropdownTrigger>
                <Button isIconOnly variant="light" className="text-white">
                  <UserIcon size={24} />
                </Button>
              </DropdownTrigger>
              <DropdownMenu aria-label="User Info" className={dropdownMenuClass}>
                <DropdownItem key="user_info" isReadOnly className="cursor-default">
                  <div className="font-semibold px-3 py-1.5">Utente autenticato come: {session.user?.name}</div>
                  <div className="text-sm px-3 py-1.5">Ruolo: {session.user?.role}</div>
                </DropdownItem>
              </DropdownMenu>
            </Dropdown>
            <Dropdown>
              <DropdownTrigger>
                <Button isIconOnly variant="light" className="text-white">
                  <MenuIcon size={24} />
                </Button>
              </DropdownTrigger>
              <DropdownMenu aria-label="User Actions" className={dropdownMenuClass}>
                {session.user?.role === 'admin' ? (
                  <DropdownItem key="admin_hub">
                    <Link href="/hubs" className={dropdownItemClass}>
                      Admin Hub
                    </Link>
                  </DropdownItem>
                ) : (
                  <DropdownItem key="agency_hub">
                    <Link 
                      href={getAgencyUrl(session.user?.agency?.name || '')} 
                      className={dropdownItemClass}
                    >
                      {session.user?.agency?.name} Hub
                    </Link>
                  </DropdownItem>
                )}
                <DropdownItem key="logout">
                  <Button 
                    variant="light"
                    onClick={() => signOut()}
                    className={dropdownItemClass}
                  >
                    Logout
                  </Button>
                </DropdownItem>
              </DropdownMenu>
            </Dropdown>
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
