import { api } from "./api";
import { ApiResponse, Invoice, InvoiceWithRelations } from "../types/invoice";

export async function fetchInvoices(): Promise<Invoice[]> {
  const { data } = await api.get<ApiResponse<Invoice[]>>("/invoices");
  return data.data ?? [];
}

export async function fetchInvoiceById(id: string): Promise<InvoiceWithRelations> {
  const { data } = await api.get<ApiResponse<InvoiceWithRelations>>(`/invoices/${id}`);
  if (!data.data) {
    throw new Error("Invoice fetch did not return data");
  }
  return data.data;
}

export async function downloadInvoicePdf(id: string, invoiceNumber: string): Promise<void> {
  const response = await api.get(`/invoices/${id}/pdf`, { responseType: "blob" });
  const url = window.URL.createObjectURL(new Blob([response.data], { type: "application/pdf" }));
  const link = document.createElement("a");
  link.href = url;
  link.setAttribute("download", `${invoiceNumber}.pdf`);
  document.body.appendChild(link);
  link.click();
  link.remove();
  window.URL.revokeObjectURL(url);
}

export async function sendInvoiceEmail(id: string): Promise<void> {
  await api.post<ApiResponse<null>>(`/invoices/${id}/send-email`);
}
