"use client";

import { useMemo, useState } from "react";
import { Blocks, CarFront, ShieldCheck } from "lucide-react";
import { PurchaseModal } from "@/components/PurchaseModal";
import { VehicleCard } from "@/components/VehicleCard";
import { VehicleDetailDrawer } from "@/components/VehicleDetailDrawer";
import { VehicleFilters } from "@/components/VehicleFilters";
import {
  VEHICLES,
  filterVehicles,
  type Vehicle,
  type VehicleFilterState,
} from "@/data/vehicles";

const INITIAL_FILTERS: VehicleFilterState = {
  query: "",
  make: "all",
  priceRange: "all",
  sortBy: "featured",
};

export function MarketplaceView() {
  const [filters, setFilters] = useState<VehicleFilterState>(INITIAL_FILTERS);
  const [inspectedVehicle, setInspectedVehicle] = useState<Vehicle | null>(null);
  const [purchasingVehicle, setPurchasingVehicle] = useState<Vehicle | null>(null);

  const filteredVehicles = useMemo(
    () => filterVehicles(VEHICLES, filters),
    [filters]
  );

  return (
    <main className="mx-auto w-full max-w-7xl flex-1 px-4 py-8 sm:px-6 lg:px-8">
      <section className="mb-8 flex flex-col justify-between gap-6 border-b border-zinc-800/80 pb-8 lg:flex-row lg:items-end">
        <div className="max-w-2xl">
          <div className="inline-flex items-center gap-2 rounded-full border border-sky-500/30 bg-sky-500/10 px-3 py-1 text-xs font-medium text-sky-300">
            <Blocks className="h-3.5 w-3.5" />
            <span>Hybrid Off-Chain Index + Live ERC-721 Verification</span>
          </div>
          <h1 className="mt-4 text-3xl font-semibold tracking-tight text-zinc-100 sm:text-4xl">
            Tokenized Collector &amp; Performance Vehicles
          </h1>
          <p className="mt-2.5 text-sm leading-relaxed text-zinc-400 sm:text-base">
            Filter inventory off-chain with zero RPC latency, then verify live{" "}
            <code className="rounded bg-zinc-900 px-1.5 py-0.5 font-mono text-xs text-zinc-200">
              ownerOf
            </code>{" "}
            and{" "}
            <code className="rounded bg-zinc-900 px-1.5 py-0.5 font-mono text-xs text-zinc-200">
              tokenURI
            </code>{" "}
            title provenance directly on Ethereum Sepolia.
          </p>
        </div>

        <dl className="grid grid-cols-3 gap-3 sm:gap-4">
          <div className="rounded-xl border border-zinc-800 bg-zinc-900/50 px-4 py-3">
            <dt className="text-[11px] text-zinc-400">Listed Inventory</dt>
            <dd className="mt-1 font-mono text-xl font-semibold text-zinc-100">
              {VEHICLES.length}
            </dd>
          </div>
          <div className="rounded-xl border border-zinc-800 bg-zinc-900/50 px-4 py-3">
            <dt className="text-[11px] text-zinc-400">Target Chain</dt>
            <dd className="mt-1 font-mono text-sm font-semibold text-emerald-400">
              Sepolia
            </dd>
          </div>
          <div className="rounded-xl border border-zinc-800 bg-zinc-900/50 px-4 py-3">
            <dt className="text-[11px] text-zinc-400">Title Standard</dt>
            <dd className="mt-1 flex items-center gap-1 font-mono text-sm font-semibold text-sky-400">
              <ShieldCheck className="h-4 w-4" />
              <span>ERC-721</span>
            </dd>
          </div>
        </dl>
      </section>

      <VehicleFilters
        filters={filters}
        totalCount={VEHICLES.length}
        filteredCount={filteredVehicles.length}
        onChange={setFilters}
        onReset={() => setFilters(INITIAL_FILTERS)}
      />

      {filteredVehicles.length === 0 ? (
        <div className="mt-10 flex flex-col items-center justify-center rounded-2xl border border-dashed border-zinc-800 bg-zinc-900/30 px-6 py-16 text-center">
          <CarFront className="h-10 w-10 text-zinc-600" />
          <h2 className="mt-4 text-base font-semibold text-zinc-200">
            No vehicles match your active filters
          </h2>
          <p className="mt-1 text-sm text-zinc-400">
            Adjust your search query, make selector, or ETH price range.
          </p>
          <button
            type="button"
            onClick={() => setFilters(INITIAL_FILTERS)}
            className="mt-5 rounded-xl bg-sky-500 px-4 py-2 text-xs font-semibold text-zinc-950 transition hover:bg-sky-400"
          >
            Clear All Filters
          </button>
        </div>
      ) : (
        <section
          aria-label="Vehicle inventory"
          className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3"
        >
          {filteredVehicles.map((vehicle) => (
            <VehicleCard
              key={vehicle.id}
              vehicle={vehicle}
              onInspect={setInspectedVehicle}
              onPurchase={setPurchasingVehicle}
            />
          ))}
        </section>
      )}

      <VehicleDetailDrawer
        vehicle={inspectedVehicle}
        onClose={() => setInspectedVehicle(null)}
        onReserveOrBuy={(vehicle) => {
          setInspectedVehicle(null);
          setPurchasingVehicle(vehicle);
        }}
      />

      <PurchaseModal
        vehicle={purchasingVehicle}
        onClose={() => setPurchasingVehicle(null)}
      />
    </main>
  );
}
