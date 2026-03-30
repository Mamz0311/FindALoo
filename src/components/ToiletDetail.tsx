"use client";

import {
  MapPin,
  Star,
  Clock,
  Droplets,
  Baby,
  Accessibility,
  Phone,
  Navigation,
  ScanFace,
  SprayCan,
  CircleDot,
  DoorOpen,
} from "lucide-react";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import type { ToiletData } from "./ToiletCard";

interface ToiletDetailProps {
  toilet: ToiletData | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

const facilityMap: Record<
  string,
  { icon: React.ElementType; label: string }
> = {
  wheelchair: { icon: Accessibility, label: "Wheelchair Access" },
  water: { icon: Droplets, label: "Water Available" },
  soap: { icon: Droplets, label: "Soap" },
  sanitizer: { icon: SprayCan, label: "Hand Sanitizer" },
  "baby-changing": { icon: Baby, label: "Baby Changing" },
  mirror: { icon: ScanFace, label: "Mirror" },
  urinal: { icon: CircleDot, label: "Urinal" },
  indian: { icon: DoorOpen, label: "Indian Style" },
  western: { icon: DoorOpen, label: "Western Style" },
};

function RatingStars({ rating }: { rating: number }) {
  const fullStars = Math.floor(rating);
  const hasHalf = rating - fullStars >= 0.3;

  return (
    <div className="flex items-center gap-1">
      {Array.from({ length: 5 }).map((_, i) => (
        <Star
          key={i}
          className={`h-4 w-4 ${
            i < fullStars
              ? "fill-amber-400 text-amber-400"
              : i === fullStars && hasHalf
                ? "fill-amber-400/50 text-amber-400"
                : "text-teal-200"
          }`}
        />
      ))}
      <span className="ml-1 text-sm font-semibold">{rating.toFixed(1)}</span>
    </div>
  );
}

export default function ToiletDetail({
  toilet,
  open,
  onOpenChange,
}: ToiletDetailProps) {
  if (!toilet) return null;

  const facilities: string[] = JSON.parse(toilet.facilities || "[]");
  const googleMapsUrl = `https://www.google.com/maps/dir/?api=1&destination=${toilet.lat},${toilet.lng}`;

  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent className="w-full overflow-y-auto sm:max-w-lg">
        <SheetHeader className="space-y-3 pb-4">
          <div className="flex items-start justify-between gap-2">
            <SheetTitle className="text-xl leading-tight">
              {toilet.name}
            </SheetTitle>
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

          <div className="flex flex-wrap items-center gap-2 text-sm text-muted-foreground">
            <span className="flex items-center gap-1">
              <MapPin className="h-3.5 w-3.5 text-primary" />
              {toilet.area}, {toilet.city}
            </span>
            <span>{toilet.state}</span>
          </div>

          <div className="flex items-center gap-3">
            <div
              className={`flex items-center gap-1.5 rounded-full px-3 py-1 text-sm font-medium ${
                toilet.isOpen
                  ? "bg-teal-50 text-teal-600"
                  : "bg-red-50 text-red-600"
              }`}
            >
              <div
                className={`h-2 w-2 rounded-full ${
                  toilet.isOpen ? "bg-teal-500" : "bg-red-500"
                }`}
              />
              {toilet.isOpen ? "Currently Open" : "Currently Closed"}
            </div>
            {toilet.distance !== undefined && (
              <Badge variant="outline" className="gap-1 border-teal-200 text-teal-700 bg-teal-50">
                <Navigation className="h-3 w-3" />
                {toilet.distance} km away
              </Badge>
            )}
          </div>
        </SheetHeader>

        <div className="space-y-5 pb-8">
          {/* Rating */}
          <div>
            <RatingStars rating={toilet.rating} />
          </div>

          <Separator />

          {/* Address */}
          <div className="space-y-1.5">
            <div className="flex items-center gap-2 text-sm font-medium text-foreground">
              <MapPin className="h-4 w-4 text-primary" />
              Full Address
            </div>
            <p className="text-sm leading-relaxed text-muted-foreground pl-6">
              {toilet.address}
            </p>
          </div>

          {/* Timings */}
          <div className="space-y-1.5">
            <div className="flex items-center gap-2 text-sm font-medium text-foreground">
              <Clock className="h-4 w-4 text-primary" />
              Timings
            </div>
            <p className="text-sm text-muted-foreground pl-6">
              {toilet.openTime} – {toilet.closeTime}
            </p>
          </div>

          {/* Contact */}
          {toilet.contact && (
            <div className="space-y-1.5">
              <div className="flex items-center gap-2 text-sm font-medium text-foreground">
                <Phone className="h-4 w-4 text-primary" />
                Contact
              </div>
              <a
                href={`tel:${toilet.contact}`}
                className="pl-6 text-sm text-primary hover:underline"
              >
                {toilet.contact}
              </a>
            </div>
          )}

          {/* Description */}
          {toilet.description && (
            <div className="space-y-1.5">
              <div className="text-sm font-medium text-foreground">
                About
              </div>
              <p className="text-sm leading-relaxed text-muted-foreground">
                {toilet.description}
              </p>
            </div>
          )}

          <Separator />

          {/* Facilities */}
          <div className="space-y-3">
            <div className="text-sm font-medium text-foreground">
              Available Facilities
            </div>
            <div className="flex flex-wrap gap-2">
              {facilities.map((f) => {
                const facility = facilityMap[f];
                if (!facility) return null;
                const IconComp = facility.icon;
                return (
                  <div
                    key={f}
                    className="flex items-center gap-2 rounded-lg border bg-secondary/50 px-3 py-2"
                  >
                    <IconComp className="h-4 w-4 text-primary" />
                    <span className="text-sm">{facility.label}</span>
                  </div>
                );
              })}
              {facilities.length === 0 && (
                <span className="text-sm text-muted-foreground">
                  No facility information available.
                </span>
              )}
            </div>
          </div>

          <Separator />

          {/* Open in Maps */}
          <Button asChild className="w-full gap-2" size="lg">
            <a href={googleMapsUrl} target="_blank" rel="noopener noreferrer">
              <Navigation className="h-4 w-4" />
              Open in Google Maps
            </a>
          </Button>
        </div>
      </SheetContent>
    </Sheet>
  );
}
