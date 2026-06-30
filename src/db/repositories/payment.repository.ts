import type { EntityId } from "../../shared/types/common.types";
import type { Payment } from "../../features/payments/types/payment.types";

export type PaymentRepository = {
  findById: (id: EntityId) => Promise<Payment | null>;
  listBySaleId: (saleId: EntityId) => Promise<Payment[]>;
  saveMany: (payments: Payment[]) => Promise<void>;
  markSyncedToZood: (
    paymentId: EntityId,
    zoodPaymentId: string,
  ) => Promise<void>;
};
