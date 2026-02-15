'use client';

import { usePathname, useRouter, useSearchParams } from 'next/navigation';
import { Input } from '@/components/ui/input';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Button } from '@/components/ui/button';
import { Search, X } from 'lucide-react';
import { useTransition } from 'react';

type EventFiltersProps = {
  categories: string[];
  locations: string[];
};

export function EventFilters({ categories, locations }: EventFiltersProps) {
  const searchParams = useSearchParams();
  const pathname = usePathname();
  const router = useRouter();
  const [isPending, startTransition] = useTransition();

  const handleFilterChange = (
    key: 'search' | 'category' | 'location',
    value: string
  ) => {
    const params = new URLSearchParams(searchParams.toString());
    if (value && value !== 'all') {
      params.set(key, value);
    } else {
      params.delete(key);
    }
    startTransition(() => {
      router.replace(`${pathname}?${params.toString()}`);
    });
  };

  const clearFilters = () => {
    startTransition(() => {
      router.replace(pathname);
    });
  };

  const hasFilters =
    searchParams.has('search') ||
    searchParams.has('category') ||
    searchParams.has('location');

  return (
    <div className="flex flex-col gap-4 rounded-lg border bg-card p-4 md:flex-row">
      <div className="relative flex-grow">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
        <Input
          placeholder="Search events..."
          className="pl-10"
          onChange={(e) => handleFilterChange('search', e.target.value)}
          defaultValue={searchParams.get('search') || ''}
        />
      </div>
      <Select
        onValueChange={(value) => handleFilterChange('category', value)}
        defaultValue={searchParams.get('category') || 'all'}
      >
        <SelectTrigger className="w-full md:w-[180px]">
          <SelectValue placeholder="All Categories" />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="all">All Categories</SelectItem>
          {categories.map((cat) => (
            <SelectItem key={cat} value={cat}>
              {cat}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
      <Select
        onValueChange={(value) => handleFilterChange('location', value)}
        defaultValue={searchParams.get('location') || 'all'}
      >
        <SelectTrigger className="w-full md:w-[180px]">
          <SelectValue placeholder="All Locations" />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="all">All Locations</SelectItem>
          {locations.map((loc) => (
            <SelectItem key={loc} value={loc}>
              {loc}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
      {hasFilters && (
        <Button variant="ghost" onClick={clearFilters} disabled={isPending}>
          <X className="mr-2 h-4 w-4" /> Clear
        </Button>
      )}
    </div>
  );
}
