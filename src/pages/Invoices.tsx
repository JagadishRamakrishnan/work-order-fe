import { PageHeader } from "../components/common/PageHeader";
import { Spinner } from "../components/common/Spinner";
import { EmptyState } from "../components/common/EmptyState";
import { InvoiceTable } from "../components/invoices/InvoiceTable";
import { useInvoices } from "../hooks/useInvoices";

export default function Invoices() {
  const { data: invoices, isLoading } = useInvoices();

  return (
    <div>
      <PageHeader title="Invoices" description="View and manage generated invoices" />

      {isLoading ? (
        <Spinner label="Loading invoices..." />
      ) : !invoices || invoices.length === 0 ? (
        <EmptyState
          title="No invoices yet"
          description="Invoices generated from completed work orders will appear here."
        />
      ) : (
        <InvoiceTable invoices={invoices} />
      )}
    </div>
  );
}
