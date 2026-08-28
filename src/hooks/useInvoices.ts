import { useMutation, useQuery } from "@tanstack/react-query";
import { toast } from "sonner";
import {
  fetchInvoices,
  fetchInvoiceById,
  downloadInvoicePdf,
  sendInvoiceEmail,
} from "../services/invoiceService";
import { extractErrorMessage } from "../services/api";
import { QUERY_KEYS } from "../utils/constants";

export function useInvoices() {
  return useQuery({
    queryKey: QUERY_KEYS.invoices,
    queryFn: fetchInvoices,
  });
}

export function useInvoice(id: string | undefined) {
  return useQuery({
    queryKey: QUERY_KEYS.invoice(id ?? ""),
    queryFn: () => fetchInvoiceById(id as string),
    enabled: Boolean(id),
  });
}

export function useDownloadInvoicePdf() {
  return useMutation({
    mutationFn: ({ id, invoiceNumber }: { id: string; invoiceNumber: string }) =>
      downloadInvoicePdf(id, invoiceNumber),
    onSuccess: () => {
      toast.success("Invoice downloaded successfully");
    },
    onError: (error) => {
      toast.error(extractErrorMessage(error, "Unable to download invoice"));
    },
  });
}

export function useSendInvoiceEmail() {
  return useMutation({
    mutationFn: (id: string) => sendInvoiceEmail(id),
    onSuccess: () => {
      toast.success("Invoice sent successfully");
    },
    onError: (error) => {
      toast.error(extractErrorMessage(error, "Unable to send invoice"));
    },
  });
}
