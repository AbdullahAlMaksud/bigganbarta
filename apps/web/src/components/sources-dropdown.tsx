'use client';

import { Newspaper, ChevronDown } from 'lucide-react';
import { newsSources } from '@ai-news/shared';
import { Button } from '@/components/ui/button';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuLabel, DropdownMenuSeparator, DropdownMenuTrigger } from '@/components/ui/dropdown-menu';

export function SourcesDropdown() {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="ghost" aria-label="সংবাদমাধ্যম" className="h-16 w-10 border-r border-foreground px-0 md:w-auto md:px-4">
          <Newspaper className="!size-5 md:hidden" aria-hidden="true" /><span className="hidden text-base md:inline">সংবাদমাধ্যম</span><ChevronDown className="hidden md:block" aria-hidden="true" />
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="w-60 border-foreground" data-lenis-prevent>
        <DropdownMenuLabel className="text-base">মূল সংবাদমাধ্যম</DropdownMenuLabel><DropdownMenuSeparator />
        {newsSources.map((source) => <DropdownMenuItem key={source.domain} asChild><a lang="en" className="min-h-10 cursor-pointer text-sm" href={'https://' + source.domain} target="_blank" rel="noopener noreferrer">{source.name}</a></DropdownMenuItem>)}
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
