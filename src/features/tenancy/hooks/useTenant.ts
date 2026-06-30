import { useTenantStore } from "../stores/tenant.store";

export function useTenant() {
  const activeTenant = useTenantStore((state) => state.activeTenant);
  const activeBranch = useTenantStore((state) => state.activeBranch);
  const activeTerminal = useTenantStore((state) => state.activeTerminal);
  const activeCashier = useTenantStore((state) => state.activeCashier);
  const getActiveContext = useTenantStore((state) => state.getActiveContext);
  const setBusinessProfile = useTenantStore((state) => state.setBusinessProfile);
  const setBranchTerminalCashier = useTenantStore(
    (state) => state.setBranchTerminalCashier,
  );
  const setConnectionMode = useTenantStore((state) => state.setConnectionMode);

  return {
    activeTenant,
    activeBranch,
    activeTerminal,
    activeCashier,
    context: getActiveContext(),
    setBusinessProfile,
    setBranchTerminalCashier,
    setConnectionMode,
  };
}