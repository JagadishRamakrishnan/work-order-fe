import { formatCurrency } from "../../utils/formatCurrency";

interface WorkOrderSummaryProps {
  quantity: number;
  unitPrice: number;
}

export function WorkOrderSummary({ quantity, unitPrice }: WorkOrderSummaryProps) {
  const total = (quantity || 0) * (unitPrice || 0);

  return (
    <div className="rounded-md border border-ink-200 bg-surface-muted p-4">
      <h3 className="mb-3 text-sm font-semibold text-ink-900">Order Summary</h3>
      <div className="flex items-center justify-between text-sm text-ink-700">
        <span>Quantity</span>
        <span>{quantity || 0}</span>
      </div>
      <div className="mt-1.5 flex items-center justify-between text-sm text-ink-700">
        <span>Unit Price</span>
        <span>{formatCurrency(unitPrice || 0)}</span>
      </div>
      <div className="mt-3 flex items-center justify-between border-t border-ink-200 pt-3 text-sm font-semibold text-ink-900">
        <span>Total</span>
        <span>{formatCurrency(total)}</span>
      </div>
    </div>
  );
}
