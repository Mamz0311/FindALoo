"use client";

import {
  MapPin,
  Star,
  Clock,
  Droplets,
  Baby,
  Accessibility,
  ChevronRight,
  Navigation,
} from "lucide-react";
import { Card, CardContent, CardFooter } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

export interface ToiletData {
  id: string;
  name: string;
  state: string;
  city: string;
  area: string;
  address: string;
  type: string;
  lat: number;
  lng: number;
  openTime: string;
  closeTime: string;
  isOpen: boolean;
  rating: number;
  facilities: string;
  contact: string | null;
  description: string | null;
  image: string | null;
  distance?: number;
}

interface ToiletCardProps {
  toilet: ToiletData;
  onClick: (toilet: ToiletData) => void;
}

const facilityIcons: Record<string, { icon: React.ElementType; label: string }> = {
  wheelchair: { icon: Accessibility, label: "Wheelchair Access" },
  water: { icon: Droplets, label: "Water" },
  "baby-changing": { icon: Baby, label: "Baby Changing" },
};

export default function ToiletCard({ toilet, onClick }: ToiletCardProps) {
  const facilities: string[] = JSON.parse(toilet.facilities || "[]");
  const displayFacilities = facilities
    .filter((f) => facilityIcons[f])
    .slice(0, 3);

  return (
    <Card
      className="group cursor-pointer transition-all duration-200 hover:shadow-lg hover:-translate-y-0.5 border-border/60"
      onClick={() => onClick(toilet)}
    >
      <CardContent className="p-4">
        {/* Header */}
        <div className="mb-3 flex items-start justify-between gap-2">
          <h3 className="font-semibold text-base leading-tight line-clamp-1">
            {toilet.name}
          </h3>
          <Badge
            variant={toilet.type === "free" ? "default" : "secondary"}
            className={
              toilet.type === "free"
                ? "shrink-0 bg-teal-100 text-teal-700 hover:bg-teal-100"
                : "shrink-0 bg-cyan-100 text-cyan-700 hover:bg-cyan-100"
            }
          >
            {toilet.type.toUpperCase()}
          </Badge>
        </div>

        {/* Location */}
        <div className="mb-1 flex items-center gap-1.5 text-sm text-muted-foreground">
          <MapPin className="h-3.5 w-3.5 shrink-0" />
          <span className="truncate">{toilet.area}, {toilet.city}</span>
        </div>
        <div className="mb-3 text-xs text-muted-foreground pl-5 truncate">
          {toilet.state}
        </div>

        {/* Distance badge */}
        {toilet.distance !== undefined && (
          <div className="mb-3">
            <Badge variant="outline" className="gap-1 border-teal-200 text-teal-700 bg-teal-50">
              <Navigation className="h-3 w-3" />
              {toilet.distance} km away
            </Badge>
          </div>
        )}

        {/* Rating + Status */}
        <div className="mb-3 flex items-center gap-3">
          <div className="flex items-center gap-1">
            <Star className="h-3.5 w-3.5 fill-amber-400 text-amber-400" />
            <span className="text-sm font-semibold">{toilet.rating.toFixed(1)}</span>
          </div>
          <div
            className={`flex items-center gap-1 rounded-full px-2 py-0.5 text-xs font-medium ${
              toilet.isOpen
                ? "bg-teal-50 text-teal-600"
                : "bg-red-50 text-red-600"
            }`}
          >
            <div
              className={`h-1.5 w-1.5 rounded-full ${
                toilet.isOpen ? "bg-teal-500" : "bg-red-500"
              }`}
            />
            {toilet.isOpen ? "Open" : "Closed"}
          </div>
        </div>

        {/* Timings */}
        <div className="mb-3 flex items-center gap-1.5 text-xs text-muted-foreground">
          <Clock className="h-3.5 w-3.5" />
          <span>
            {toilet.openTime} – {toilet.closeTime}
          </span>
        </div>

        {/* Facilities */}
        {displayFacilities.length > 0 && (
          <div className="flex items-center gap-2">
            {displayFacilities.map((f) => {
              const facility = facilityIcons[f];
              if (!facility) return null;
              const IconComp = facility.icon;
              return (
                <div
                  key={f}
                  className="flex h-7 w-7 items-center justify-center rounded-md bg-secondary text-secondary-foreground"
                  title={facility.label}
                >
                  <IconComp className="h-3.5 w-3.5" />
                </div>
              );
            })}
            {facilities.length > 3 && (
              <span className="text-xs text-muted-foreground">
                +{facilities.length - 3} more
              </span>
            )}
          </div>
        )}
      </CardContent>

      <CardFooter className="border-t px-4 py-2.5">
        <button className="flex w-full items-center justify-between text-sm text-primary font-medium">
          View Details
          <ChevronRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
        </button>
      </CardFooter>
    </Card>
  );
}
