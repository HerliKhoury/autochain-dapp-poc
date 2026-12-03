"use client";

import { RotateCcw, Search, SlidersHorizontal } from "lucide-react";
import {
  VEHICLE_MAKES,
  type PriceRangeKey,
  type SortOrderKey,
  type VehicleFilterState,
} from "@/data/vehicles";

interface VehicleFiltersProps {
  filters: VehicleFilterState;
  totalCount: number;
  filteredCount: number;
  onChange: (next: VehicleFilterState) => void;
  onReset: () => void;
}

const PRICE_RANGE_OPTIONS: { value: PriceRangeKey; label: string }[] = [
  { value: "all", label: "All Price Tiers" },
  { value: "under-0.08", label: "Under 0.08 ETH" },
  { value: "0.08-0.15", label: "0.08 – 0.15 ETH" },
  { value: "over-0.15", label: "0.15+ ETH" },
];

const SORT_OPTIONS: { value: SortOrderKey; label: string }[] = [
  { value: "featured", label: "Token ID (Default)" },
  { value: "price-asc", label: "Price: Low to High" },
  { value: "price-desc", label: "Price: High to Low" },
  { value: "year-desc", label: "Newest Model Year" },
];

export function VehicleFilters({
  filters,
  totalCount,
  filteredCount,
  onChange,
  onReset,
}: VehicleFiltersProps) {
  const hasActiveFilters =
    filters.query.trim() !== "" ||
    filters.make !== "all" ||
    filters.priceRange !== "all" ||
    filters.sortBy !== "featured";

  return (
    <section
      aria-label="Vehicle catalog filters"
      className="rounded-2xl border border-zinc-800/90 bg-zinc-900/50 p-4 backdrop-blur-sm sm:p-5"
    >
      <div className="flex flex-col gap-3 lg:flex-row lg:items-center">
        <div className="relative flex-1">
          <Search className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-zinc-500" />
          <input
            type="search"
            value={filters.query}
            onChange={(e) => onChange({ ...filters, query: e.target.value })}
            placeholder="Search by make, model, VIN, location, or token ID..."
            aria-label="Search vehicles"
            className="h-10 w-full rounded-xl border border-zinc-800 bg-zinc-950/90 pr-3 pl-10 text-sm text-zinc-100 placeholder:text-zinc-500 focus:border-sky-500/60 focus:outline-none"
          />
        </div>

        <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:flex lg:items-center">
          <div className="flex items-center gap-2 rounded-xl border border-zinc-800 bg-zinc-950/90 px-3">
            <SlidersHorizontal className="h-3.5 w-3.5 shrink-0 text-zinc-500" />
            <select
              aria-label="Filter by price range"
              value={filters.priceRange}
              onChange={(e) =>
                onChange({ ...filters, priceRange: e.target.value as PriceRangeKey })
              }
              className="h-10 w-full bg-transparent text-sm text-zinc-200 focus:outline-none"
            >
              {PRICE_RANGE_OPTIONS.map((option) => (
                <option key={option.value} value={option.value} className="bg-zinc-950">
                  {option.label}
                </option>
              ))}
            </select>
          </div>

          <select
            aria-label="Sort vehicles"
            value={filters.sortBy}
            onChange={(e) =>
              onChange({ ...filters, sortBy: e.target.value as SortOrderKey })
            }
            className="h-10 rounded-xl border border-zinc-800 bg-zinc-950/90 px-3 text-sm text-zinc-200 focus:border-sky-500/60 focus:outline-none"
          >
            {SORT_OPTIONS.map((option) => (
              <option key={option.value} value={option.value} className="bg-zinc-950">
                {option.label}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-zinc-800/70 pt-3.5">
        <div className="flex flex-wrap items-center gap-1.5">
          <button
            type="button"
            onClick={() => onChange({ ...filters, make: "all" })}
            className={`rounded-lg px-2.5 py-1 text-xs font-medium transition ${
              filters.make === "all"
                ? "bg-sky-500/20 text-sky-300 ring-1 ring-sky-500/40"
                : "bg-zinc-900 text-zinc-400 hover:bg-zinc-800 hover:text-zinc-200"
            }`}
          >
            All Makes
          </button>
          {VEHICLE_MAKES.map((make) => (
            <button
              key={make}
              type="button"
              onClick={() => onChange({ ...filters, make })}
              className={`rounded-lg px-2.5 py-1 text-xs font-medium transition ${
                filters.make === make
                  ? "bg-sky-500/20 text-sky-300 ring-1 ring-sky-500/40"
                  : "bg-zinc-900 text-zinc-400 hover:bg-zinc-800 hover:text-zinc-200"
              }`}
            >
              {make}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-3 text-xs text-zinc-400">
          <span>
            Showing <strong className="font-semibold text-zinc-200">{filteredCount}</strong> of{" "}
            {totalCount} vehicles
          </span>
          {hasActiveFilters && (
            <button
              type="button"
              onClick={onReset}
              className="inline-flex items-center gap-1 text-sky-400 transition hover:text-sky-300"
            >
              <RotateCcw className="h-3 w-3" />
              <span>Reset</span>
            </button>
          )}
        </div>
      </div>
    </section>
  );
}
