import type { EntityId } from "../../shared/types/common.types";
import type {
  SyncQueueItem,
  SyncStatus,
} from "../../features/sync/types/sync.types";

export type SyncQueueRepository = {
  enqueue: <TPayload>(item: SyncQueueItem<TPayload>) => Promise<void>;
  findById: (id: EntityId) => Promise<SyncQueueItem | null>;
  findReadyItems: (limit: number) => Promise<SyncQueueItem[]>;
  update: <TPayload>(item: SyncQueueItem<TPayload>) => Promise<void>;
  countByStatus: (status: SyncStatus) => Promise<number>;
};
