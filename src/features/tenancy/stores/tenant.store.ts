import { create } from "zustand";
import { persist } from "zustand/middleware";
import type {
  ActiveTenantContext,
  Branch,
  Cashier,
  ConnectionMode,
  Tenant,
  Terminal,
} from "../types/tenant.types";

const now = "2026-01-01T00:00:00.000Z";

const defaultTenant: Tenant = {
  id: "tenant-local-001",
  companyId: "company-local-001",
  businessName: "Local Standalone Business",
  businessNameAr: "منشأة محلية",
  vatNumber: "300000000000003",
  currency: "SAR",
  countryCode: "SA",
  connectionMode: "standalone",
  createdAt: now,
  updatedAt: now,
};

const defaultBranch: Branch = {
  id: "branch-local-001",
  tenantId: defaultTenant.id,
  companyId: defaultTenant.companyId,
  name: "Main Branch",
  code: "MAIN",
  isActive: true,
  createdAt: now,
  updatedAt: now,
};

const defaultTerminal: Terminal = {
  id: "terminal-local-001",
  tenantId: defaultTenant.id,
  companyId: defaultTenant.companyId,
  branchId: defaultBranch.id,
  name: "Main POS Terminal",
  code: "POS-001",
  isActive: true,
  createdAt: now,
  updatedAt: now,
};

const defaultCashier: Cashier = {
  id: "cashier-local-001",
  tenantId: defaultTenant.id,
  companyId: defaultTenant.companyId,
  branchId: defaultBranch.id,
  name: "Local Cashier",
  isActive: true,
  createdAt: now,
  updatedAt: now,
};

type TenantState = {
  activeTenant: Tenant;
  activeBranch: Branch;
  activeTerminal: Terminal;
  activeCashier: Cashier;
  getActiveContext: () => ActiveTenantContext;
  setBusinessProfile: (input: {
    businessName: string;
    businessNameAr?: string;
    vatNumber: string;
  }) => void;
  setConnectionMode: (connectionMode: ConnectionMode) => void;
  setBranchTerminalCashier: (input: {
    branchName: string;
    terminalName: string;
    cashierName: string;
  }) => void;
};

export const useTenantStore = create<TenantState>()(
  persist(
    (set, get) => ({
      activeTenant: defaultTenant,
      activeBranch: defaultBranch,
      activeTerminal: defaultTerminal,
      activeCashier: defaultCashier,

      getActiveContext: () => {
        const state = get();

        return {
          tenantId: state.activeTenant.id,
          companyId: state.activeTenant.companyId,
          branchId: state.activeBranch.id,
          terminalId: state.activeTerminal.id,
          cashierId: state.activeCashier.id,
          businessName: state.activeTenant.businessName,
          businessNameAr: state.activeTenant.businessNameAr,
          vatNumber: state.activeTenant.vatNumber,
          currency: state.activeTenant.currency,
          countryCode: state.activeTenant.countryCode,
          connectionMode: state.activeTenant.connectionMode,
        };
      },

      setBusinessProfile: ({ businessName, businessNameAr, vatNumber }) => {
        set((state) => ({
          activeTenant: {
            ...state.activeTenant,
            businessName,
            businessNameAr,
            vatNumber,
            updatedAt: new Date().toISOString(),
          },
        }));
      },

      setBranchTerminalCashier: ({ branchName, cashierName, terminalName }) => {
        const updatedAt = new Date().toISOString();

        set((state) => ({
          activeBranch: {
            ...state.activeBranch,
            name: branchName,
            updatedAt,
          },
          activeTerminal: {
            ...state.activeTerminal,
            name: terminalName,
            updatedAt,
          },
          activeCashier: {
            ...state.activeCashier,
            name: cashierName,
            updatedAt,
          },
        }));
      },

      setConnectionMode: (connectionMode) => {
        set((state) => ({
          activeTenant: {
            ...state.activeTenant,
            connectionMode,
            updatedAt: new Date().toISOString(),
          },
        }));
      },
    }),
    {
      name: "zood-pos-active-tenant",
      partialize: (state) => ({
        activeTenant: state.activeTenant,
        activeBranch: state.activeBranch,
        activeTerminal: state.activeTerminal,
        activeCashier: state.activeCashier,
      }),
    },
  ),
);