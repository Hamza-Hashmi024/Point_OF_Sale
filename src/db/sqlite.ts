import type { TenantScope } from "../features/tenancy/types/tenant.types";

export type SqliteTransaction = {
  execute: (sql: string, params?: unknown[]) => Promise<void>;
};

export type SqliteConnection = {
  query: <TRow>(sql: string, params?: unknown[]) => Promise<TRow[]>;
  execute: (sql: string, params?: unknown[]) => Promise<void>;
  transaction: <TResult>(
    callback: (transaction: SqliteTransaction) => Promise<TResult>,
  ) => Promise<TResult>;
};

export type LocalRepositoryContext = {
  db: SqliteConnection;
  scope: TenantScope;
};