export const GST_RATE_PERCENT = 9;

export const WORK_ORDER_STATUSES = ["Pending", "Completed"] as const;

export const QUERY_KEYS = {
  customers: ["customers"] as const,
  workOrders: ["workOrders"] as const,
  invoices: ["invoices"] as const,
  invoice: (id: string) => ["invoices", id] as const,
};
