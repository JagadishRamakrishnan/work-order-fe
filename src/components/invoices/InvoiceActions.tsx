import { Download, Send } from "lucide-react";
import { Button } from "../common/Button";
import { useDownloadInvoicePdf, useSendInvoiceEmail } from "../../hooks/useInvoices";

interface InvoiceActionsProps {
  invoiceId: string;
  invoiceNumber: string;
}

export function InvoiceActions({ invoiceId, invoiceNumber }: InvoiceActionsProps) {
  const downloadPdf = useDownloadInvoicePdf();
  const sendEmail = useSendInvoiceEmail();

  return (
    <div className="flex gap-2">
      <Button
        variant="secondary"
        onClick={() => downloadPdf.mutate({ id: invoiceId, invoiceNumber })}
        isLoading={downloadPdf.isPending}
      >
        <Download className="h-4 w-4" />
        Download PDF
      </Button>
      <Button onClick={() => sendEmail.mutate(invoiceId)} isLoading={sendEmail.isPending}>
        <Send className="h-4 w-4" />
        Send Invoice
      </Button>
    </div>
  );
}
