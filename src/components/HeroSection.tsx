"use client";

import { Search, MapPin, Locate } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

interface HeroSectionProps {
  searchQuery: string;
  onSearchChange: (value: string) => void;
  onSearch: () => void;
  onDetectLocation: () => void;
  detectingLocation: boolean;
  userCity?: string;
}

export default function HeroSection({
  searchQuery,
  onSearchChange,
  onSearch,
  onDetectLocation,
  detectingLocation,
  userCity,
}: HeroSectionProps) {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-primary to-primary/85 px-4 py-16 md:py-24">
      {/* Background pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute -left-20 -top-20 h-72 w-72 rounded-full bg-white" />
        <div className="absolute -bottom-10 -right-10 h-96 w-96 rounded-full bg-white" />
        <div className="absolute left-1/2 top-1/3 h-48 w-48 rounded-full bg-white" />
      </div>

      <div className="container relative mx-auto max-w-3xl text-center">
        <div className="mb-2 inline-flex items-center gap-2 rounded-full bg-white/20 px-4 py-1.5 text-sm text-white/90 backdrop-blur-sm">
          <MapPin className="h-3.5 w-3.5" />
          {userCity ? `Near ${userCity}` : "Find toilets across India"}
        </div>

        <h2 className="mb-3 text-4xl font-extrabold tracking-tight text-white md:text-5xl">
          Find a Toilet
          <br />
          <span className="text-white/80">Near You</span>
        </h2>

        <p className="mb-8 text-lg text-white/75">
          Search public and paid toilets across India. Detect your location
          to find the nearest ones instantly.
        </p>

        <div className="mx-auto flex max-w-xl gap-2">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <Input
              placeholder="Search by name, city, state, or area..."
              className="h-12 bg-white pl-10 pr-4 text-base shadow-lg"
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && onSearch()}
            />
          </div>
          <Button
            onClick={onSearch}
            className="h-12 bg-white px-6 text-primary shadow-lg hover:bg-white/90"
            size="lg"
          >
            <Search className="mr-2 h-4 w-4" />
            Search
          </Button>
        </div>

        {/* Detect Location Button */}
        <div className="mt-4">
          <Button
            variant="ghost"
            size="sm"
            onClick={onDetectLocation}
            disabled={detectingLocation}
            className="gap-2 text-white/80 hover:text-white hover:bg-white/10"
          >
            <Locate className={`h-4 w-4 ${detectingLocation ? "animate-pulse" : ""}`} />
            {detectingLocation
              ? "Detecting your location..."
              : userCity
                ? `Near ${userCity} — click to refresh`
                : "Detect my location"}
          </Button>
        </div>
      </div>
    </section>
  );
}
