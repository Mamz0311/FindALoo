"use client";

import { Toilet } from "lucide-react";

export default function Header() {
  return (
    <header className="sticky top-0 z-50 w-full border-b bg-card/80 backdrop-blur-md">
      <div className="container mx-auto flex h-16 items-center justify-between px-4">
        <div className="flex items-center gap-3">
          <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary">
            <Toilet className="h-5 w-5 text-primary-foreground" />
          </div>
          <div>
            <h1 className="text-xl font-bold tracking-tight text-primary">
              FindALoo
            </h1>
          </div>
        </div>
        <p className="hidden text-sm text-muted-foreground md:block">
          Nature calls, FindALoo answers. Find toilets across India.
        </p>
      </div>
    </header>
  );
}
