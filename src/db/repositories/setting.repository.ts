export type SettingValue = string | number | boolean | null;

export type SettingRecord = {
  key: string;
  value: SettingValue;
  updatedAt: string;
};

export type SettingRepository = {
  get: (key: string) => Promise<SettingRecord | null>;
  set: (key: string, value: SettingValue) => Promise<void>;
  listByPrefix: (prefix: string) => Promise<SettingRecord[]>;
};
