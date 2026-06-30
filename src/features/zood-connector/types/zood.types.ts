export type ZoodConnectionMode = "standalone" | "connected";

export type ZoodConnection = {
  mode: ZoodConnectionMode;
  baseUrl?: string;
  terminalId?: string;
  branchId?: string;
  connectedAt?: string;
};
