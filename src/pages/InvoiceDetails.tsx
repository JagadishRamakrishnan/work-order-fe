import { useParams, useNavigate } from "react-router-dom";
import { PageHeader } from "../components/common/PageHeader";
import { Spinner } from "../components/common/Spinner";
import { EmptyState } from "../components/common/EmptyState";
import { Button } from "../components/common/Button";
import { InvoicePreview } from "../components/invoices/InvoicePreview";
import { InvoiceActions } from "../components/invoices/InvoiceActions";
import { useInvoice } from "../hooks/useInvoices";

export default function InvoiceDetails() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { data, isLoading, isError } = useInvoice(id);

  if (isLoading) {
    return <Spinner label="Loading invoice..." />;
  }

  if (isError || !data) {
    return (
      <EmptyState
        title="Invoice not found"
        description="The invoice you're looking for doesn't exist."
        action={<Button onClick={() => navigate("/invoices")}>Back to Invoices</Button>}
      />
    );
  }

  return (
    <div>
      <PageHeader
        title={data.invoice.invoiceNumber}
        description="Invoice details"
        action={<InvoiceActions invoiceId={data.invoice._id} invoiceNumber={data.invoice.invoiceNumber} />}
      />

      <InvoicePreview data={data} />
    </div>
  );
}
