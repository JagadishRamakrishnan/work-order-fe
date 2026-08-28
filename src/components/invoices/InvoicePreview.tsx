import { InvoiceWithRelations } from "../../types/invoice";
import { InvoiceSummary } from "./InvoiceSummary";
import { formatCurrency } from "../../utils/formatCurrency";
import { formatDate } from "../../utils/formatDate";

interface InvoicePreviewProps {
  data: InvoiceWithRelations;
}

export function InvoicePreview({ data }: InvoicePreviewProps) {
  const { invoice, workOrder, customer } = data;

  return (
    <div className="mx-auto max-w-3xl rounded-lg border border-ink-200 bg-white p-8">
      <div className="flex items-start justify-between border-b border-ink-200 pb-6">
        <div>
          <h2 className="text-2xl font-semibold tracking-tight text-ink-900">INVOICE</h2>
          <p className="mt-1 text-sm text-ink-500">Invoice Number: {invoice.invoiceNumber}</p>
          <p className="text-sm text-ink-500">Date: {formatDate(invoice.createdAt)}</p>
        </div>
      </div>

      <div className="mt-6 grid grid-cols-1 gap-8 sm:grid-cols-2">
        <div>
          <h3 className="mb-2 text-xs font-semibold uppercase tracking-wide text-ink-500">
            Customer Information
          </h3>
          <p className="text-sm font-medium text-ink-900">{customer.name}</p>
          <p className="text-sm text-ink-700">{customer.email}</p>
          <p className="text-sm text-ink-700">{customer.phone}</p>
          <p className="mt-1 text-sm text-ink-700">{customer.address}</p>
          <p className="mt-1 text-sm text-ink-500">Billing: {customer.billingAddress}</p>
        </div>

        <div>
          <h3 className="mb-2 text-xs font-semibold uppercase tracking-wide text-ink-500">
            Work Order Information
          </h3>
          <p className="text-sm text-ink-700">Work Order ID: {workOrder._id.slice(-8).toUpperCase()}</p>
          <p className="text-sm text-ink-700">Service: {workOrder.service}</p>
          <p className="text-sm text-ink-700">Service Date: {formatDate(workOrder.serviceDate)}</p>
        </div>
      </div>

      <div className="mt-8">
        <table className="min-w-full">
          <thead>
            <tr className="border-b border-ink-200 text-left text-xs font-semibold uppercase tracking-wide text-ink-500">
              <th className="pb-2">Service</th>
              <th className="pb-2">Qty</th>
              <th className="pb-2">Unit Price</th>
              <th className="pb-2 text-right">Amount</th>
            </tr>
          </thead>
          <tbody>
            <tr className="border-b border-ink-200 text-sm text-ink-900">
              <td className="py-3">{workOrder.service}</td>
              <td className="py-3">{workOrder.quantity}</td>
              <td className="py-3">{formatCurrency(workOrder.unitPrice)}</td>
              <td className="py-3 text-right">{formatCurrency(workOrder.totalAmount)}</td>
            </tr>
          </tbody>
        </table>
      </div>

      <div className="mt-6">
        <InvoiceSummary invoice={invoice} />
      </div>
    </div>
  );
}
