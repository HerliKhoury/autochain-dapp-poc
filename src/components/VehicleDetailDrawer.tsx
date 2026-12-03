"use client";

import { useEffect } from "react";
import {
  Check,
  ExternalLink,
  RefreshCw,
  ShieldCheck,
  X,
} from "lucide-react";
import { OwnershipBadge } from "@/components/OwnershipBadge";
import type { Vehicle } from "@/data/vehicles";
import { useVehicleOwnership } from "@/hooks/useVehicleOwnership";
import {
  etherscanAddressUrl,
  etherscanTokenUrl,
  formatMileage,
  shortenAddress,
} from "@/lib/format";

interface VehicleDetailDrawerProps {
  vehicle: Vehicle | null;
  onClose: () => void;
  onReserveOrBuy: (vehicle: Vehicle) => void;
}

export function VehicleDetailDrawer({
  vehicle,
  onClose,
  onReserveOrBuy,
}: VehicleDetailDrawerProps) {
  useEffect(() => {
    if (!vehicle) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [vehicle, onClose]);

  if (!vehicle) return null;

  return (
    <VehicleDetailDrawerBody
      vehicle={vehicle}
      onClose={onClose}
      onReserveOrBuy={onReserveOrBuy}
    />
  );
}

function VehicleDetailDrawerBody({
  vehicle,
  onClose,
  onReserveOrBuy,
}: {
  vehicle: Vehicle;
  onClose: () => void;
  onReserveOrBuy: (vehicle: Vehicle) => void;
}) {
  const ownership = useVehicleOwnership(vehicle);

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-black/70 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="drawer-vehicle-title"
    >
      <div className="fixed inset-0" onClick={onClose} aria-hidden="true" />

      <aside className="relative z-10 flex h-full w-full max-w-xl flex-col overflow-y-auto border-l border-zinc-800 bg-zinc-950 shadow-2xl">
        <div className="sticky top-0 z-20 flex items-center justify-between border-b border-zinc-800/80 bg-zinc-950/90 px-6 py-4 backdrop-blur-md">
          <div>
            <p className="text-xs font-medium tracking-wider text-sky-400 uppercase">
              {vehicle.year} {vehicle.make}
            </p>
            <h2
              id="drawer-vehicle-title"
              className="text-lg font-semibold text-zinc-100"
            >
              {vehicle.model} · {vehicle.trim}
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close vehicle details"
            className="rounded-lg border border-zinc-800 bg-zinc-900 p-2 text-zinc-400 transition hover:border-zinc-700 hover:text-zinc-100"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="flex-1 space-y-6 p-6">
          <div className="overflow-hidden rounded-2xl border border-zinc-800 bg-zinc-900">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={vehicle.imageUrl}
              alt={`${vehicle.year} ${vehicle.make} ${vehicle.model}`}
              className="aspect-[16/9] w-full object-cover"
            />
          </div>

          <div className="grid grid-cols-3 gap-3">
            <div className="rounded-xl border border-zinc-800 bg-zinc-900/60 p-3">
              <p className="text-[11px] text-zinc-400">List Price</p>
              <p className="mt-1 font-mono text-base font-semibold text-zinc-100">
                {vehicle.priceEth} ETH
              </p>
            </div>
            <div className="rounded-xl border border-zinc-800 bg-zinc-900/60 p-3">
              <p className="text-[11px] text-zinc-400">Reservation</p>
              <p className="mt-1 font-mono text-base font-semibold text-sky-400">
                {vehicle.reservationDepositEth} ETH
              </p>
            </div>
            <div className="rounded-xl border border-zinc-800 bg-zinc-900/60 p-3">
              <p className="text-[11px] text-zinc-400">Mileage</p>
              <p className="mt-1 font-mono text-base font-semibold text-zinc-100">
                {formatMileage(vehicle.mileage)}
              </p>
            </div>
          </div>

          <section className="rounded-2xl border border-zinc-800 bg-zinc-900/50 p-4">
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <ShieldCheck className="h-4 w-4 text-sky-400" />
                <h3 className="text-sm font-semibold text-zinc-100">
                  On-Chain Provenance (Sepolia)
                </h3>
              </div>
              <button
                type="button"
                onClick={() => void ownership.refetch()}
                className="inline-flex items-center gap-1 rounded-lg border border-zinc-800 bg-zinc-950 px-2.5 py-1 text-xs text-zinc-300 transition hover:border-zinc-700 hover:text-zinc-100"
              >
                <RefreshCw className="h-3 w-3" />
                <span>Refresh</span>
              </button>
            </div>

            <div className="mt-3">
              <OwnershipBadge ownership={ownership} />
            </div>

            {ownership.fallbackReason && (
              <p className="mt-2.5 rounded-lg border border-zinc-800 bg-zinc-950/80 px-3 py-2 text-xs text-zinc-400">
                {ownership.fallbackReason}
              </p>
            )}

            <dl className="mt-4 space-y-2.5 text-xs">
              <div className="flex items-center justify-between gap-3">
                <dt className="text-zinc-400">ERC-721 Contract</dt>
                <dd className="flex items-center gap-1.5 font-mono text-zinc-200">
                  <span>{shortenAddress(vehicle.contractAddress)}</span>
                  <a
                    href={etherscanAddressUrl(vehicle.contractAddress)}
                    target="_blank"
                    rel="noreferrer"
                    className="text-sky-400 hover:text-sky-300"
                    aria-label="View contract on Sepolia Etherscan"
                  >
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                </dd>
              </div>
              <div className="flex items-center justify-between gap-3">
                <dt className="text-zinc-400">Token ID</dt>
                <dd className="flex items-center gap-1.5 font-mono text-zinc-200">
                  <span>#{vehicle.tokenId}</span>
                  <a
                    href={etherscanTokenUrl(vehicle.contractAddress, vehicle.tokenId)}
                    target="_blank"
                    rel="noreferrer"
                    className="text-sky-400 hover:text-sky-300"
                    aria-label="View token on Sepolia Etherscan"
                  >
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                </dd>
              </div>
              <div className="flex items-center justify-between gap-3">
                <dt className="text-zinc-400">ownerOf({vehicle.tokenId})</dt>
                <dd className="font-mono text-zinc-200">
                  {shortenAddress(ownership.ownerAddress, 8, 6)}
                </dd>
              </div>
              <div className="flex items-start justify-between gap-3">
                <dt className="shrink-0 text-zinc-400">tokenURI({vehicle.tokenId})</dt>
                <dd className="truncate font-mono text-zinc-300" title={ownership.tokenUri}>
                  {ownership.tokenUri}
                </dd>
              </div>
            </dl>
          </section>

          <section>
            <h3 className="text-sm font-semibold text-zinc-100">Overview</h3>
            <p className="mt-2 text-sm leading-relaxed text-zinc-300">
              {vehicle.description}
            </p>
            <ul className="mt-3 space-y-1.5">
              {vehicle.highlights.map((item) => (
                <li
                  key={item}
                  className="flex items-center gap-2 text-xs text-zinc-300"
                >
                  <Check className="h-3.5 w-3.5 shrink-0 text-emerald-400" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </section>

          <section>
            <h3 className="text-sm font-semibold text-zinc-100">
              Technical Telemetry
            </h3>
            <dl className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-2">
              <div className="rounded-xl border border-zinc-800/80 bg-zinc-900/40 px-3.5 py-2.5">
                <dt className="text-[11px] text-zinc-400">VIN</dt>
                <dd className="mt-0.5 font-mono text-xs text-zinc-200">
                  {vehicle.vin}
                </dd>
              </div>
              <div className="rounded-xl border border-zinc-800/80 bg-zinc-900/40 px-3.5 py-2.5">
                <dt className="text-[11px] text-zinc-400">Output</dt>
                <dd className="mt-0.5 text-xs font-medium text-zinc-200">
                  {vehicle.horsepower} HP · {vehicle.rangeOrEconomy}
                </dd>
              </div>
              <div className="rounded-xl border border-zinc-800/80 bg-zinc-900/40 px-3.5 py-2.5">
                <dt className="text-[11px] text-zinc-400">Exterior</dt>
                <dd className="mt-0.5 text-xs font-medium text-zinc-200">
                  {vehicle.exteriorColor}
                </dd>
              </div>
              <div className="rounded-xl border border-zinc-800/80 bg-zinc-900/40 px-3.5 py-2.5">
                <dt className="text-[11px] text-zinc-400">Location</dt>
                <dd className="mt-0.5 text-xs font-medium text-zinc-200">
                  {vehicle.location}
                </dd>
              </div>
              {vehicle.specs.map((spec) => (
                <div
                  key={spec.label}
                  className="rounded-xl border border-zinc-800/80 bg-zinc-900/40 px-3.5 py-2.5"
                >
                  <dt className="text-[11px] text-zinc-400">{spec.label}</dt>
                  <dd className="mt-0.5 text-xs font-medium text-zinc-200">
                    {spec.value}
                  </dd>
                </div>
              ))}
            </dl>
          </section>
        </div>

        <div className="sticky bottom-0 z-20 flex items-center justify-between gap-3 border-t border-zinc-800 bg-zinc-950/95 px-6 py-4 backdrop-blur-md">
          <div>
            <p className="text-[11px] text-zinc-400">Deposit from</p>
            <p className="font-mono text-sm font-semibold text-zinc-100">
              {vehicle.reservationDepositEth} ETH{" "}
              <span className="text-xs font-normal text-zinc-400">
                (Full: {vehicle.priceEth} ETH)
              </span>
            </p>
          </div>
          <button
            type="button"
            onClick={() => onReserveOrBuy(vehicle)}
            className="inline-flex h-10 items-center justify-center rounded-xl bg-sky-500 px-5 text-sm font-semibold text-zinc-950 transition hover:bg-sky-400"
          >
            Proceed to On-Chain Escrow
          </button>
        </div>
      </aside>
    </div>
  );
}
