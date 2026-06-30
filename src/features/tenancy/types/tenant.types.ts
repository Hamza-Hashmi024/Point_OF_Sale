import type {
  CurrencyCode,
  EntityId,
  ISODateString,
} from "../../../shared/types/common.types";

export type ConnectionMode = "standalone" | "nathmny_connected";

export type Tenant = {
  id: EntityId;
  companyId: EntityId;
  businessName: string;
  businessNameAr?: string;
  vatNumber: string;
  currency: CurrencyCode;
  countryCode: "SA";
  connectionMode: ConnectionMode;
  createdAt: ISODateString;
  updatedAt: ISODateString;
};

export type Branch = {
  id: EntityId;
  tenantId: EntityId;
  companyId: EntityId;
  name: string;
  code?: string;
  address?: string;
  isActive: boolean;
  createdAt: ISODateString;
  updatedAt: ISODateString;
};

export type Terminal = {
  id: EntityId;
  tenantId: EntityId;
  companyId: EntityId;
  branchId: EntityId;
  name: string;
  code: string;
  isActive: boolean;
  createdAt: ISODateString;
  updatedAt: ISODateString;
};

export type Cashier = {
  id: EntityId;
  tenantId: EntityId;
  companyId: EntityId;
  branchId: EntityId;
  name: string;
  email?: string;
  isActive: boolean;
  createdAt: ISODateString;
  updatedAt: ISODateString;
};

export type TenantScope = {
  tenantId: EntityId;
  companyId: EntityId;
  branchId: EntityId;
  terminalId: EntityId;
  cashierId: EntityId;
};

export type ActiveTenantContext = TenantScope & {
  businessName: string;
  businessNameAr?: string;
  vatNumber: string;
  currency: CurrencyCode;
  countryCode: "SA";
  connectionMode: ConnectionMode;
};