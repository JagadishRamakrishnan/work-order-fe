import { formatCurrency } from "../../utils/formatCurrency";
import { Invoice } from "../../types/invoice";

interface InvoiceSummaryProps {
  invoice: Invoice;
}

export function InvoiceSummary({ invoice }: InvoiceSummaryProps) {
  return (
    <div className="ml-auto w-full max-w-xs">
      <div className="flex items-center justify-between py-1.5 text-sm text-ink-700">
        <span>Subtotal</span>
        <span>{formatCurrency(invoice.subtotal)}</span>
      </div>
      <div className="flex items-center justify-between py-1.5 text-sm text-ink-700">
        <span>GST ({(invoice.gstRate * 100).toFixed(0)}%)</span>
        <span>{formatCurrency(invoice.gstAmount)}</span>
      </div>
      <div className="mt-1 flex items-center justify-between border-t border-ink-200 py-2 text-base font-semibold text-ink-900">
        <span>Grand Total</span>
        <span>{formatCurrency(invoice.grandTotal)}</span>
      </div>
    </div>
  );
}
