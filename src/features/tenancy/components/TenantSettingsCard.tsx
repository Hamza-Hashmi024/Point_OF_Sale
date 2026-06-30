import { Building2, Cable, Monitor, UserRound } from "lucide-react";
import { useState } from "react";
import { Badge } from "../../../shared/components/ui/badge";
import { Button } from "../../../shared/components/ui/button";
import { Card, CardContent, CardHeader } from "../../../shared/components/ui/card";
import { useTenant } from "../hooks/useTenant";

export function TenantSettingsCard() {
  const {
    activeBranch,
    activeCashier,
    activeTenant,
    activeTerminal,
    setBranchTerminalCashier,
    setBusinessProfile,
    setConnectionMode,
  } = useTenant();

  const [businessName, setBusinessName] = useState(activeTenant.businessName);
  const [businessNameAr, setBusinessNameAr] = useState(
    activeTenant.businessNameAr ?? "",
  );
  const [vatNumber, setVatNumber] = useState(activeTenant.vatNumber);
  const [branchName, setBranchName] = useState(activeBranch.name);
  const [terminalName, setTerminalName] = useState(activeTerminal.name);
  const [cashierName, setCashierName] = useState(activeCashier.name);

  function handleSave() {
    setBusinessProfile({
      businessName: businessName.trim(),
      businessNameAr: businessNameAr.trim() || undefined,
      vatNumber: vatNumber.trim(),
    });

    setBranchTerminalCashier({
      branchName: branchName.trim(),
      terminalName: terminalName.trim(),
      cashierName: cashierName.trim(),
    });
  }

  return (
    <Card className="lg:col-span-3">
      <CardHeader>
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-md bg-emerald-100 text-emerald-800">
              <Building2 className="h-5 w-5" aria-hidden="true" />
            </div>
            <div>
              <h2 className="text-sm font-semibold text-stone-950">
                Tenant / Company Context
              </h2>
              <p className="text-xs text-stone-500">
                Every product, sale, invoice, and sync item will use this scope.
              </p>
            </div>
          </div>

          <Badge
            tone={
              activeTenant.connectionMode === "nathmny_connected"
                ? "success"
                : "warning"
            }
          >
            {activeTenant.connectionMode === "nathmny_connected"
              ? "Nathmny connected"
              : "Standalone"}
          </Badge>
        </div>
      </CardHeader>

      <CardContent>
        <div className="grid gap-4 lg:grid-cols-3">
          <label className="space-y-1 text-sm">
            <span className="font-medium text-stone-700">Business name</span>
            <input
              className="h-10 w-full rounded-md border border-stone-300 px-3 text-sm outline-none focus:border-emerald-700"
              value={businessName}
              onChange={(event) => setBusinessName(event.currentTarget.value)}
            />
          </label>

          <label className="space-y-1 text-sm">
            <span className="font-medium text-stone-700">Arabic name</span>
            <input
              className="h-10 w-full rounded-md border border-stone-300 px-3 text-sm outline-none focus:border-emerald-700"
              value={businessNameAr}
              onChange={(event) => setBusinessNameAr(event.currentTarget.value)}
            />
          </label>

          <label className="space-y-1 text-sm">
            <span className="font-medium text-stone-700">VAT number</span>
            <input
              className="h-10 w-full rounded-md border border-stone-300 px-3 text-sm outline-none focus:border-emerald-700"
              value={vatNumber}
              onChange={(event) => setVatNumber(event.currentTarget.value)}
            />
          </label>

          <label className="space-y-1 text-sm">
            <span className="flex items-center gap-2 font-medium text-stone-700">
              <Building2 className="h-4 w-4" aria-hidden="true" /> Branch
            </span>
            <input
              className="h-10 w-full rounded-md border border-stone-300 px-3 text-sm outline-none focus:border-emerald-700"
              value={branchName}
              onChange={(event) => setBranchName(event.currentTarget.value)}
            />
          </label>

          <label className="space-y-1 text-sm">
            <span className="flex items-center gap-2 font-medium text-stone-700">
              <Monitor className="h-4 w-4" aria-hidden="true" /> Terminal
            </span>
            <input
              className="h-10 w-full rounded-md border border-stone-300 px-3 text-sm outline-none focus:border-emerald-700"
              value={terminalName}
              onChange={(event) => setTerminalName(event.currentTarget.value)}
            />
          </label>

          <label className="space-y-1 text-sm">
            <span className="flex items-center gap-2 font-medium text-stone-700">
              <UserRound className="h-4 w-4" aria-hidden="true" /> Cashier
            </span>
            <input
              className="h-10 w-full rounded-md border border-stone-300 px-3 text-sm outline-none focus:border-emerald-700"
              value={cashierName}
              onChange={(event) => setCashierName(event.currentTarget.value)}
            />
          </label>
        </div>

        <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-stone-200 pt-4">
          <div className="text-xs text-stone-500">
            <p>Tenant ID: {activeTenant.id}</p>
            <p>Company ID: {activeTenant.companyId}</p>
          </div>

          <div className="flex flex-wrap gap-2">
            <Button
              type="button"
              variant="secondary"
              onClick={() => setConnectionMode("standalone")}
            >
              <Cable className="h-4 w-4" aria-hidden="true" /> Standalone
            </Button>

            <Button
              type="button"
              variant="secondary"
              onClick={() => setConnectionMode("nathmny_connected")}
            >
              <Cable className="h-4 w-4" aria-hidden="true" /> Nathmny mode
            </Button>

            <Button type="button" onClick={handleSave}>
              Save tenant context
            </Button>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}