'use client';

import Link from 'next/link';
import { PawPrint, Plus, Search } from 'lucide-react';
import { Button } from '@/components/ui/button';

export function Header() {
  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-16 items-center justify-between">
        <Link href="/" className="flex items-center gap-2">
          <PawPrint className="h-8 w-8 text-primary" />
          <span className="text-xl font-bold">Rescuer</span>
        </Link>

        <nav className="flex items-center gap-2">
          <Button variant="outline" size="sm" asChild>
            <Link href="/">
              <Search className="mr-2 h-4 w-4" />
              Carte
            </Link>
          </Button>

          <Button variant="lost" size="sm" asChild>
            <Link href="/report/lost">
              <Plus className="mr-2 h-4 w-4" />
              Animal perdu
            </Link>
          </Button>

          <Button variant="found" size="sm" asChild>
            <Link href="/report/found">
              <Plus className="mr-2 h-4 w-4" />
              Animal trouvé
            </Link>
          </Button>
        </nav>
      </div>
    </header>
  );
}
