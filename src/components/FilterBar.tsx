"use client";

import { Filter, X, MapPin } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

interface FilterBarProps {
  states: { state: string; count: number }[];
  cities: { city: string; state: string; count: number }[];
  areas: string[];
  selectedState: string;
  selectedCity: string;
  selectedArea: string;
  selectedType: string;
  onStateChange: (value: string) => void;
  onCityChange: (value: string) => void;
  onAreaChange: (value: string) => void;
  onTypeChange: (value: string) => void;
  onClearFilters: () => void;
  hasActiveFilters: boolean;
}

export default function FilterBar({
  states,
  cities,
  areas,
  selectedState,
  selectedCity,
  selectedArea,
  selectedType,
  onStateChange,
  onCityChange,
  onAreaChange,
  onTypeChange,
  onClearFilters,
  hasActiveFilters,
}: FilterBarProps) {
  return (
    <div className="container mx-auto px-4 py-4">
      <div className="flex flex-wrap items-center gap-3">
        <div className="flex items-center gap-2 text-sm font-medium text-muted-foreground">
          <Filter className="h-4 w-4" />
          Filters:
        </div>

        {/* State Dropdown */}
        <Select value={selectedState} onValueChange={onStateChange}>
          <SelectTrigger className="w-[160px]">
            <MapPin className="mr-1 h-3.5 w-3.5 text-primary" />
            <SelectValue placeholder="All States" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All States</SelectItem>
            {states.map((s) => (
              <SelectItem key={s.state} value={s.state}>
                {s.state} ({s.count})
              </SelectItem>
            ))}
          </SelectContent>
        </Select>

        {/* City Dropdown */}
        <Select value={selectedCity} onValueChange={onCityChange}>
          <SelectTrigger className="w-[170px]">
            <MapPin className="mr-1 h-3.5 w-3.5 text-primary" />
            <SelectValue placeholder="All Cities" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Cities</SelectItem>
            {cities.map((c) => (
              <SelectItem key={c.city} value={c.city}>
                {c.city} ({c.count})
              </SelectItem>
            ))}
          </SelectContent>
        </Select>

        {/* Area Dropdown */}
        <Select value={selectedArea} onValueChange={onAreaChange}>
          <SelectTrigger className="w-[160px]">
            <SelectValue placeholder="All Areas" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Areas</SelectItem>
            {areas.map((area) => (
              <SelectItem key={area} value={area}>
                {area}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>

        {/* Type Dropdown */}
        <Select value={selectedType} onValueChange={onTypeChange}>
          <SelectTrigger className="w-[130px]">
            <SelectValue placeholder="All Types" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Types</SelectItem>
            <SelectItem value="free">Free</SelectItem>
            <SelectItem value="paid">Paid</SelectItem>
          </SelectContent>
        </Select>

        {hasActiveFilters && (
          <Button
            variant="ghost"
            size="sm"
            onClick={onClearFilters}
            className="gap-1 text-muted-foreground hover:text-foreground"
          >
            <X className="h-3.5 w-3.5" />
            Clear all
          </Button>
        )}
      </div>
    </div>
  );
}
