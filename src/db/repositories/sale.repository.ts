import type { EntityId, ISODateString } from "../../shared/types/common.types";
import type { Sale } from "../../features/sales/types/sale.types";

export type SaleFilters = {
  from?: ISODateString;
  to?: ISODateString;
  cashierId?: EntityId;
  terminalId?: EntityId;
};

export type SaleRepository = {
  findById: (id: EntityId) => Promise<Sale | null>;
  findByIdempotencyKey: (idempotencyKey: string) => Promise<Sale | null>;
  listCompleted: (filters?: SaleFilters) => Promise<Sale[]>;
  saveCompletedSale: (sale: Sale) => Promise<void>;
  markSyncedToZood: (saleId: EntityId, zoodSaleId: string) => Promise<void>;
};
