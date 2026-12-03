"use client";

import { ArrowUpRight, Gauge, MapPin, Shield } from "lucide-react";
import { OwnershipBadge } from "@/components/OwnershipBadge";
import type { Vehicle } from "@/data/vehicles";
import { useVehicleOwnership } from "@/hooks/useVehicleOwnership";
import { formatMileage, shortenAddress } from "@/lib/format";

interface VehicleCardProps {
  vehicle: Vehicle;
  onInspect: (vehicle: Vehicle) => void;
  onPurchase: (vehicle: Vehicle) => void;
}

export function VehicleCard({ vehicle, onInspect, onPurchase }: VehicleCardProps) {
  const ownership = useVehicleOwnership(vehicle);

  return (
    <article className="group flex flex-col overflow-hidden rounded-2xl border border-zinc-800/90 bg-zinc-900/45 transition duration-200 hover:border-zinc-700 hover:bg-zinc-900/75">
      <div className="relative aspect-[16/9] w-full overflow-hidden border-b border-zinc-800/80 bg-zinc-950">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={vehicle.imageUrl}
          alt={`${vehicle.year} ${vehicle.make} ${vehicle.model}`}
          className="h-full w-full object-cover transition duration-300 group-hover:scale-[1.03]"
        />
        <div className="absolute top-3 left-3 flex items-center gap-1.5">
          <span className="rounded-md border border-zinc-700/70 bg-zinc-950/80 px-2 py-0.5 text-[11px] font-medium text-zinc-200 backdrop-blur-md">
            {vehicle.year}
          </span>
          <span className="rounded-md border border-zinc-700/70 bg-zinc-950/80 px-2 py-0.5 text-[11px] font-medium text-zinc-300 backdrop-blur-md">
            {vehicle.category}
          </span>
        </div>
        <div className="absolute top-3 right-3">
          <span className="rounded-md border border-sky-500/30 bg-zinc-950/85 px-2 py-0.5 font-mono text-[11px] font-medium text-sky-300 backdrop-blur-md">
            Token #{vehicle.tokenId}
          </span>
        </div>
      </div>

      <div className="flex flex-1 flex-col p-4 sm:p-5">
        <div className="flex items-start justify-between gap-3">
          <div>
            <p className="text-xs font-medium tracking-wider text-sky-400 uppercase">
              {vehicle.make}
            </p>
            <h2 className="mt-0.5 text-lg font-semibold tracking-tight text-zinc-100">
              {vehicle.model}
            </h2>
            <p className="text-xs text-zinc-400">{vehicle.trim}</p>
          </div>

          <div className="text-right">
            <p className="font-mono text-lg font-semibold text-zinc-100">
              {vehicle.priceEth} <span className="text-xs text-zinc-400">ETH</span>
            </p>
            <p className="font-mono text-[11px] text-zinc-500">
              {vehicle.reservationDepositEth} ETH deposit
            </p>
          </div>
        </div>

        <div className="mt-3.5 grid grid-cols-2 gap-2 rounded-xl border border-zinc-800/70 bg-zinc-950/60 p-2.5 text-xs text-zinc-300">
          <div className="flex items-center gap-1.5">
            <Gauge className="h-3.5 w-3.5 text-zinc-500" />
            <span>{formatMileage(vehicle.mileage)}</span>
          </div>
          <div className="flex items-center gap-1.5">
            <MapPin className="h-3.5 w-3.5 text-zinc-500" />
            <span className="truncate">{vehicle.location}</span>
          </div>
        </div>

        <div className="mt-3.5 flex flex-col gap-1.5">
          <div className="flex items-center justify-between text-[11px] text-zinc-500">
            <span className="inline-flex items-center gap-1">
              <Shield className="h-3 w-3 text-zinc-500" />
              Registry
            </span>
            <span className="font-mono">{shortenAddress(vehicle.contractAddress)}</span>
          </div>
          <OwnershipBadge ownership={ownership} />
        </div>

        <div className="mt-auto flex items-center gap-2 pt-4">
          <button
            type="button"
            onClick={() => onInspect(vehicle)}
            className="inline-flex h-9 flex-1 items-center justify-center gap-1.5 rounded-xl border border-zinc-700/80 bg-zinc-900 px-3 text-xs font-medium text-zinc-200 transition hover:border-zinc-600 hover:bg-zinc-800"
          >
            <span>Inspect Specs</span>
            <ArrowUpRight className="h-3.5 w-3.5" />
          </button>
          <button
            type="button"
            onClick={() => onPurchase(vehicle)}
            className="inline-flex h-9 flex-1 items-center justify-center rounded-xl bg-sky-500 px-3 text-xs font-semibold text-zinc-950 transition hover:bg-sky-400"
          >
            Reserve / Buy
          </button>
        </div>
      </div>
    </article>
  );
}
