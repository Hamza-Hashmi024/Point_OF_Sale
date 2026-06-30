import type { EntityId, ISODateString } from "../../../shared/types/common.types";

export type SyncEntityType = "product" | "sale" | "payment" | "invoice";

export type SyncOperation = "pull" | "create" | "update" | "void";

export type SyncStatus = "pending" | "processing" | "synced" | "failed";

export type SyncQueueItem<TPayload = unknown> = {
  id: EntityId;
  entityType: SyncEntityType;
  entityId: EntityId;
  operation: SyncOperation;
  payload: TPayload;
  status: SyncStatus;
  attempts: number;
  maxAttempts: number;
  idempotencyKey: string;
  lastError?: string;
  nextRetryAt?: ISODateString;
  createdAt: ISODateString;
  updatedAt: ISODateString;
};
