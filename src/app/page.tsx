"use client";

import { useState, useEffect, useCallback } from "react";
import Header from "@/components/Header";
import HeroSection from "@/components/HeroSection";
import FilterBar from "@/components/FilterBar";
import ToiletGrid from "@/components/ToiletGrid";
import ToiletDetail from "@/components/ToiletDetail";
import Footer from "@/components/Footer";
import type { ToiletData } from "@/components/ToiletCard";

interface StateInfo {
  state: string;
  count: number;
}

interface CityInfo {
  city: string;
  state: string;
  count: number;
}

export default function Home() {
  const [toilets, setToilets] = useState<ToiletData[]>([]);
  const [states, setStates] = useState<StateInfo[]>([]);
  const [cities, setCities] = useState<CityInfo[]>([]);
  const [areas, setAreas] = useState<string[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState("");
  const [activeSearch, setActiveSearch] = useState("");
  const [selectedState, setSelectedState] = useState("all");
  const [selectedCity, setSelectedCity] = useState("all");
  const [selectedArea, setSelectedArea] = useState("all");
  const [selectedType, setSelectedType] = useState("all");
  const [selectedToilet, setSelectedToilet] = useState<ToiletData | null>(null);
  const [detailOpen, setDetailOpen] = useState(false);
  const [userLat, setUserLat] = useState<number | null>(null);
  const [userLng, setUserLng] = useState<number | null>(null);
  const [userCity, setUserCity] = useState<string>("");
  const [detectingLocation, setDetectingLocation] = useState(false);

  // Fetch states (once)
  useEffect(() => {
    async function fetchStates() {
      try {
        const res = await fetch("/api/toilets/states");
        if (res.ok) {
          const data = await res.json();
          setStates(data);
        }
      } catch {
        // silent
      }
    }
    fetchStates();
  }, []);

  // Fetch cities based on selected state
  useEffect(() => {
    async function fetchCities() {
      try {
        const params = new URLSearchParams();
        if (selectedState && selectedState !== "all") params.set("state", selectedState);
        const res = await fetch(`/api/toilets/cities?${params.toString()}`);
        if (res.ok) {
          const data = await res.json();
          setCities(data);
        }
      } catch {
        // silent
      }
    }
    fetchCities();
  }, [selectedState]);

  // Fetch areas based on selected state
  useEffect(() => {
    async function fetchAreas() {
      try {
        const params = new URLSearchParams();
        if (selectedState && selectedState !== "all") params.set("state", selectedState);
        const res = await fetch(`/api/toilets/areas?${params.toString()}`);
        if (res.ok) {
          const data = await res.json();
          setAreas(data);
        }
      } catch {
        // silent
      }
    }
    fetchAreas();
  }, [selectedState]);

  // Fetch toilets with all filters
  const fetchToilets = useCallback(async () => {
    setLoading(true);
    try {
      const params = new URLSearchParams();
      if (activeSearch) params.set("search", activeSearch);
      if (selectedState && selectedState !== "all") params.set("state", selectedState);
      if (selectedCity && selectedCity !== "all") params.set("city", selectedCity);
      if (selectedArea && selectedArea !== "all") params.set("area", selectedArea);
      if (selectedType && selectedType !== "all") params.set("type", selectedType);
      if (userLat && userLng) {
        params.set("lat", userLat.toString());
        params.set("lng", userLng.toString());
        params.set("radius", "100"); // 100 km radius
      }

      const res = await fetch(`/api/toilets?${params.toString()}`);
      if (res.ok) {
        const data = await res.json();
        setToilets(data);
      }
    } catch {
      // silent
    } finally {
      setLoading(false);
    }
  }, [activeSearch, selectedState, selectedCity, selectedArea, selectedType, userLat, userLng]);

  useEffect(() => {
    fetchToilets();
  }, [fetchToilets]);

  // Detect user's location
  const detectLocation = useCallback(() => {
    if (!navigator.geolocation) {
      alert("Geolocation is not supported by your browser.");
      return;
    }

    setDetectingLocation(true);
    navigator.geolocation.getCurrentPosition(
      (position) => {
        const lat = position.coords.latitude;
        const lng = position.coords.longitude;
        setUserLat(lat);
        setUserLng(lng);

        // Reverse geocode to get city name (using free API)
        fetch(`https://nominatim.openstreetmap.org/reverse?lat=${lat}&lon=${lng}&format=json`)
          .then((res) => res.json())
          .then((data) => {
            const city = data.address?.city || data.address?.town || data.address?.state || "your location";
            setUserCity(city);
          })
          .catch(() => {
            setUserCity("your location");
          });

        setDetectingLocation(false);
      },
      (error) => {
        console.error("Geolocation error:", error);
        alert("Could not detect your location. Please allow location access or use the search filters instead.");
        setDetectingLocation(false);
      },
      { enableHighAccuracy: false, timeout: 10000 }
    );
  }, []);

  const handleSearch = () => {
    setActiveSearch(searchQuery.trim());
  };

  const handleClearFilters = () => {
    setSearchQuery("");
    setActiveSearch("");
    setSelectedState("all");
    setSelectedCity("all");
    setSelectedArea("all");
    setSelectedType("all");
    setUserLat(null);
    setUserLng(null);
    setUserCity("");
  };

  const handleStateChange = (value: string) => {
    setSelectedState(value);
    setSelectedCity("all");
    setSelectedArea("all");
  };

  const hasActiveFilters =
    activeSearch !== "" ||
    selectedState !== "all" ||
    selectedCity !== "all" ||
    selectedArea !== "all" ||
    selectedType !== "all" ||
    userLat !== null;

  const handleToiletClick = (toilet: ToiletData) => {
    setSelectedToilet(toilet);
    setDetailOpen(true);
  };

  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      <HeroSection
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        onSearch={handleSearch}
        onDetectLocation={detectLocation}
        detectingLocation={detectingLocation}
        userCity={userCity}
      />
      <FilterBar
        states={states}
        cities={cities}
        areas={areas}
        selectedState={selectedState}
        selectedCity={selectedCity}
        selectedArea={selectedArea}
        selectedType={selectedType}
        onStateChange={handleStateChange}
        onCityChange={setSelectedCity}
        onAreaChange={setSelectedArea}
        onTypeChange={setSelectedType}
        onClearFilters={handleClearFilters}
        hasActiveFilters={hasActiveFilters}
      />
      <main className="flex-1">
        <ToiletGrid
          toilets={toilets}
          loading={loading}
          onToiletClick={handleToiletClick}
          searchQuery={activeSearch}
        />
      </main>
      <Footer />
      <ToiletDetail
        toilet={selectedToilet}
        open={detailOpen}
        onOpenChange={setDetailOpen}
      />
    </div>
  );
}
