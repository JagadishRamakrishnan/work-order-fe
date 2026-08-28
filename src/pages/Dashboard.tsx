import { useNavigate } from "react-router-dom";
import {
  ArrowRight,
  CalendarDays,
  CheckCircle2,
  ClipboardList,
  Download,
  Eye,
  FileText,
  Plus,
  Users,
} from "lucide-react";
import { Button } from "../components/common/Button";
import { EmptyState } from "../components/common/EmptyState";
import { Spinner } from "../components/common/Spinner";
import { WorkOrderStatusBadge } from "../components/work-orders/WorkOrderStatusBadge";
import { useCustomers } from "../hooks/useCustomers";
import { useInvoices, useDownloadInvoicePdf } from "../hooks/useInvoices";
import { useWorkOrders } from "../hooks/useWorkOrders";
import { formatCurrency } from "../utils/formatCurrency";
import { formatDate } from "../utils/formatDate";

const cardStyles = [
  "#8B5CF6", // Violet
  "#F59E0B", // Amber
  "#10B981", // Emerald
  "#0EA5E9", // Sky
];

const icons = [Users, ClipboardList, CheckCircle2, FileText];

export default function Dashboard() {
  const navigate = useNavigate();
  const { data: customers, isLoading: loadingCustomers } = useCustomers();
  const { data: workOrders, isLoading: loadingWorkOrders } = useWorkOrders();
  const { data: invoices, isLoading: loadingInvoices } = useInvoices();
  const downloadInvoice = useDownloadInvoicePdf();

  const isLoading = loadingCustomers || loadingWorkOrders || loadingInvoices;

  if (isLoading) {
    return <Spinner label="Loading dashboard..." />;
  }

  const pendingCount = workOrders?.filter((workOrder) => workOrder.status === "Pending").length ?? 0;
  const completedCount = workOrders?.filter((workOrder) => workOrder.status === "Completed").length ?? 0;
  const recentWorkOrders = workOrders?.slice(0, 5) ?? [];
  const recentInvoices = invoices?.slice(0, 5) ?? [];

  const summaryCards = [
    { label: "Total Customers", value: customers?.length ?? 0 },
    { label: "Pending Work Orders", value: pendingCount },
    { label: "Completed Work Orders", value: completedCount },
    { label: "Total Invoices", value: invoices?.length ?? 0 },
  ];

  return (
    <div className="space-y-7">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-ink-900">Dashboard</h1>
          <p className="mt-1.5 text-sm text-ink-500">
            Welcome back, Admin! Here's what's happening with your business.
          </p>
        </div>
        <div className="flex items-center gap-2 text-sm font-medium text-ink-500">
          <CalendarDays className="h-4 w-4" />
          {new Date().toLocaleDateString(undefined, {
            month: "short",
            day: "2-digit",
            year: "numeric",
          })}
          <span>(Today)</span>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-4">
        {summaryCards.map(({ label, value }, index) => {
          const Icon = icons[index];
          return (
            <div key={label} className="rounded-2xl border border-ink-200 bg-white p-5 shadow-sm">
              <div
                className="flex h-14 w-14 items-center justify-center rounded-2xl text-white shadow-lg"
                style={{ backgroundColor: cardStyles[index] }}
              >
                <Icon className="h-7 w-7" />
              </div>
              <p className="mt-4 text-sm font-semibold text-ink-700">{label}</p>
              <p className="mt-1 text-3xl font-bold text-ink-900">{value}</p>
              <p className="mt-2 text-xs text-ink-500">Live data from your database</p>
            </div>
          );
        })}
      </div>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-4">
        <Button variant="ghost" className="h-14 justify-start px-5 bg-[#8B5CF6] text-white hover:bg-[#7C3AED]" onClick={() => navigate("/customers/new")}>
          <Plus className="h-5 w-5" />
          Add Customer
        </Button>
        <Button
        variant="ghost"
          className="h-14 justify-start bg-[#F59E0B] px-5 text-white hover:bg-[#D97706]"
          onClick={() => navigate("/work-orders/new")}
        >
          <Plus className="h-5 w-5" />
          Create Work Order
        </Button>
        <Button
variant="ghost"
          className="h-14 justify-start bg-[#10B981] px-5 text-white hover:bg-[#059669]"
          onClick={() => navigate("/work-orders")}
        >
          <ClipboardList className="h-5 w-5" />
          View Work Orders
        </Button>
        <Button
        variant="ghost"
          className="h-14 justify-start bg-[#3B82F6] px-5 text-white hover:bg-[#2563EB]"
          onClick={() => navigate("/invoices")}
        >
          <FileText className="h-5 w-5" />
          View Invoices
        </Button>
      </div>

      <div className="grid grid-cols-1 gap-5 xl:grid-cols-[1.45fr_1fr]">
        <section className="overflow-hidden rounded-2xl border border-ink-200 bg-white shadow-sm">
          <div className="flex items-center justify-between border-b border-ink-100 px-5 py-4">
            <h2 className="font-bold text-ink-900">Recent Work Orders</h2>
            <button
              onClick={() => navigate("/work-orders")}
              className="flex items-center gap-1 text-sm font-semibold text-brand-600 hover:text-brand-700"
            >
              View all <ArrowRight className="h-4 w-4" />
            </button>
          </div>
          {recentWorkOrders.length === 0 ? (
            <div className="p-5">
              <EmptyState title="No work orders yet" description="Create a work order to get started." />
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-surface-muted">
                  <tr>
                    {["Work Order ID", "Customer", "Service", "Total Amount", "Status"].map(
                      (heading) => (
                        <th
                          key={heading}
                          className="px-4 py-3 text-left text-[11px] font-bold uppercase tracking-wider text-ink-500"
                        >
                          {heading}
                        </th>
                      )
                    )}
                  </tr>
                </thead>
                <tbody className="divide-y divide-ink-100">
                  {recentWorkOrders.map((workOrder) => (
                    <tr key={workOrder._id} className="hover:bg-brand-50/30">
                      <td className="px-4 py-4 text-sm font-semibold text-brand-700">
                        WO-{workOrder._id.slice(-8).toUpperCase()}
                      </td>
                      <td className="px-4 py-4 text-sm font-semibold text-ink-900">
                        {workOrder.customer.name}
                      </td>
                      <td className="px-4 py-4 text-sm text-ink-700">{workOrder.service}</td>
                      <td className="px-4 py-4 text-sm font-semibold text-ink-900">
                        {formatCurrency(workOrder.totalAmount)}
                      </td>
                      <td className="px-4 py-4">
                        <WorkOrderStatusBadge status={workOrder.status} />
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </section>

        <section className="overflow-hidden rounded-2xl border border-ink-200 bg-white shadow-sm">
          <div className="flex items-center justify-between border-b border-ink-100 px-5 py-4">
            <h2 className="font-bold text-ink-900">Recent Invoices</h2>
            <button
              onClick={() => navigate("/invoices")}
              className="flex items-center gap-1 text-sm font-semibold text-brand-600 hover:text-brand-700"
            >
              View all <ArrowRight className="h-4 w-4" />
            </button>
          </div>
          {recentInvoices.length === 0 ? (
            <div className="p-5">
              <EmptyState
                title="No invoices yet"
                description="Generate an invoice from a completed work order."
              />
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-surface-muted">
                  <tr>
                    {["Invoice No", "Customer", "Date", "Amount",].map((heading) => (
                      <th
                        key={heading}
                        className="px-4 py-3 text-left text-[11px] font-bold uppercase tracking-wider text-ink-500"
                      >
                        {heading}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-ink-100">
                  {recentInvoices.map((invoice) => {
                    const customer = invoice.customer as any;
                    const workOrder = invoice.workOrder as any;

                    return (
                      <tr key={invoice._id} className="hover:bg-brand-50/30">
                        <td className="px-4 py-4 text-sm font-semibold text-brand-700">
                          {invoice.invoiceNumber}
                        </td>
                        <td className="px-4 py-4 text-sm font-semibold text-ink-900">
                          {customer?.name ?? workOrder?.customer?.name ?? "—"}
                        </td>
                        <td className="px-4 py-4 text-sm text-ink-700">
                          {formatDate(invoice.createdAt)}
                        </td>
                        <td className="px-4 py-4 text-sm font-semibold text-ink-900">
                          {formatCurrency(invoice.grandTotal)}
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          )}
        </section>
      </div>
    </div>
  );
}
