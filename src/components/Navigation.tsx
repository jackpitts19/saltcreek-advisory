'use client';

import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';

export default function Navigation() {
  const pathname = usePathname();

  const navItems = [
    { name: 'Home', href: '/' },
    { name: 'About', href: '/about' },
    { name: 'Our Process', href: '/our-process' },
    { name: 'Contact', href: '/contact' },
  ];

  return (
    <nav className="bg-[#161616] text-[#f7f7f7] shadow-lg border-b border-[#2a2a2a]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          <div className="flex items-center">
            <Link href="/" className="flex items-center space-x-3 hover:opacity-90 transition-opacity">
              <Image
                src="/logo.png"
                alt="Salt Creek Advisory"
                width={180}
                height={40}
                className="h-10 w-auto"
                priority
              />
            </Link>
          </div>
          <div className="flex space-x-1">
            {navItems.map((item) => (
              <Link
                key={item.name}
                href={item.href}
                className={`px-4 py-2 rounded-md text-sm font-medium transition-all ${
                  pathname === item.href
                    ? 'bg-[#2a2a2a] text-[#f7f5f2]'
                    : 'text-[#a4a4a4] hover:bg-[#2a2a2a] hover:text-[#f7f7f7]'
                }`}
              >
                {item.name}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </nav>
  );
}
