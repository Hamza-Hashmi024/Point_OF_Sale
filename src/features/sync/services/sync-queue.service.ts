import type {
  SyncEntityType,
  SyncOperation,
  SyncQueueItem,
} from "../types/sync.types";
import { canRetry, getNextRetryAt } from "./retry.service";

type CreateSyncQueueItemInput<TPayload> = {
  id: string;
  entityType: SyncEntityType;
  entityId: string;
  operation: SyncOperation;
  payload: TPayload;
  idempotencyKey: string;
  createdAt: string;
};

export function createSyncQueueItem<TPayload>(
  input: CreateSyncQueueItemInput<TPayload>,
): SyncQueueItem<TPayload> {
  return {
    ...input,
    attempts: 0,
    maxAttempts: 10,
    status: "pending",
    updatedAt: input.createdAt,
  };
}

export function markSyncAttemptFailed<TPayload>(
  item: SyncQueueItem<TPayload>,
  errorMessage: string,
): SyncQueueItem<TPayload> {
  const attempts = item.attempts + 1;
  const retryable = canRetry(attempts, item.maxAttempts);
  const now = new Date().toISOString();

  return {
    ...item,
    attempts,
    lastError: errorMessage,
    nextRetryAt: retryable ? getNextRetryAt(attempts) : undefined,
    status: retryable ? "pending" : "failed",
    updatedAt: now,
  };
}

export function markSyncItemProcessing<TPayload>(
  item: SyncQueueItem<TPayload>,
): SyncQueueItem<TPayload> {
  return {
    ...item,
    status: "processing",
    updatedAt: new Date().toISOString(),
  };
}

export function markSyncItemSynced<TPayload>(
  item: SyncQueueItem<TPayload>,
): SyncQueueItem<TPayload> {
  return {
    ...item,
    status: "synced",
    updatedAt: new Date().toISOString(),
  };
}
