import { Customer } from "./customer";
import { WorkOrder } from "./workOrder";

export interface Invoice {
  _id: string;
  invoiceNumber: string;
  workOrder: string | WorkOrder;
  customer: string | Customer;
  subtotal: number;
  gstRate: number;
  gstAmount: number;
  grandTotal: number;
  createdAt: string;
  updatedAt: string;
}

export interface InvoiceWithRelations {
  invoice: Invoice;
  workOrder: WorkOrder;
  customer: Customer;
}

export interface ApiResponse<T> {
  success: boolean;
  message: string;
  data?: T;
}

export interface ApiError {
  success: false;
  message: string;
}
