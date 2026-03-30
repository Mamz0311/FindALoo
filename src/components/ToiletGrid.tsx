"use client";

import { SearchX } from "lucide-react";
import { Skeleton } from "@/components/ui/skeleton";
import ToiletCard, { type ToiletData } from "./ToiletCard";

interface ToiletGridProps {
  toilets: ToiletData[];
  loading: boolean;
  onToiletClick: (toilet: ToiletData) => void;
  searchQuery: string;
}

function ToiletCardSkeleton() {
  return (
    <div className="rounded-lg border p-4 space-y-3">
      <div className="flex items-start justify-between">
        <Skeleton className="h-5 w-48" />
        <Skeleton className="h-5 w-12 rounded-full" />
      </div>
      <Skeleton className="h-4 w-36" />
      <Skeleton className="h-4 w-24" />
      <div className="flex items-center gap-3">
        <Skeleton className="h-4 w-16" />
        <Skeleton className="h-5 w-16 rounded-full" />
      </div>
      <Skeleton className="h-4 w-24" />
      <div className="flex gap-2">
        <Skeleton className="h-7 w-7 rounded-md" />
        <Skeleton className="h-7 w-7 rounded-md" />
        <Skeleton className="h-7 w-7 rounded-md" />
      </div>
    </div>
  );
}

export default function ToiletGrid({
  toilets,
  loading,
  onToiletClick,
  searchQuery,
}: ToiletGridProps) {
  if (loading) {
    return (
      <div className="container mx-auto px-4 pb-12">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {Array.from({ length: 6 }).map((_, i) => (
            <ToiletCardSkeleton key={i} />
          ))}
        </div>
      </div>
    );
  }

  if (toilets.length === 0) {
    return (
      <div className="container mx-auto px-4 py-16">
        <div className="flex flex-col items-center justify-center text-center">
          <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-secondary">
            <SearchX className="h-8 w-8 text-muted-foreground" />
          </div>
          <h3 className="mb-2 text-lg font-semibold">No toilets found</h3>
          <p className="max-w-sm text-sm text-muted-foreground">
            {searchQuery
              ? `No results for "${searchQuery}". Try a different search term or adjust your filters.`
              : "No toilets match your current filters. Try adjusting the state, city, or area filter."}
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 pb-12">
      <div className="mb-4 flex items-center justify-between">
        <p className="text-sm text-muted-foreground">
          <span className="font-semibold text-foreground">{toilets.length}</span>{" "}
          toilet{toilets.length !== 1 ? "s" : ""} found
          {toilets[0]?.distance !== undefined && (
            <span className="ml-1">near you</span>
          )}
        </p>
      </div>
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {toilets.map((toilet) => (
          <ToiletCard
            key={toilet.id}
            toilet={toilet}
            onClick={onToiletClick}
          />
        ))}
      </div>
    </div>
  );
}
