import { useParams, useNavigate } from "react-router-dom";
import { FileText } from "lucide-react";
import { PageHeader } from "../components/common/PageHeader";
import { Spinner } from "../components/common/Spinner";
import { EmptyState } from "../components/common/EmptyState";
import { Button } from "../components/common/Button";
import { WorkOrderStatusBadge } from "../components/work-orders/WorkOrderStatusBadge";
import { useWorkOrders, useGenerateInvoice } from "../hooks/useWorkOrders";
import { formatCurrency } from "../utils/formatCurrency";
import { formatDate } from "../utils/formatDate";

export default function WorkOrderDetails() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { data: workOrders, isLoading } = useWorkOrders();
  const generateInvoice = useGenerateInvoice();

  const workOrder = workOrders?.find((wo) => wo._id === id);

  if (isLoading) {
    return <Spinner label="Loading work order..." />;
  }

  if (!workOrder) {
    return (
      <EmptyState
        title="Work order not found"
        description="The work order you're looking for doesn't exist."
        action={<Button onClick={() => navigate("/work-orders")}>Back to Work Orders</Button>}
      />
    );
  }

  return (
    <div>
      <PageHeader
        title={`Work Order ${workOrder._id.slice(-8).toUpperCase()}`}
        description={workOrder.service}
        action={
          workOrder.status === "Completed" && (
            <Button
              onClick={() =>
                generateInvoice.mutate(workOrder._id, {
                  onSuccess: (invoice) => navigate(`/invoices/${invoice._id}`),
                })
              }
              isLoading={generateInvoice.isPending}
            >
              <FileText className="h-4 w-4" />
              Generate Invoice
            </Button>
          )
        }
      />

      <div className="max-w-2xl rounded-lg border border-ink-200 bg-white p-6">
        <div className="flex items-center justify-between border-b border-ink-200 pb-4">
          <span className="text-sm text-ink-500">Status</span>
          <WorkOrderStatusBadge status={workOrder.status} />
        </div>

        <div className="grid grid-cols-2 gap-4 py-4 text-sm">
          <div>
            <p className="text-ink-500">Customer</p>
            <p className="font-medium text-ink-900">{workOrder.customer.name}</p>
          </div>
          <div>
            <p className="text-ink-500">Service Date</p>
            <p className="font-medium text-ink-900">{formatDate(workOrder.serviceDate)}</p>
          </div>
          <div>
            <p className="text-ink-500">Quantity</p>
            <p className="font-medium text-ink-900">{workOrder.quantity}</p>
          </div>
          <div>
            <p className="text-ink-500">Unit Price</p>
            <p className="font-medium text-ink-900">{formatCurrency(workOrder.unitPrice)}</p>
          </div>
          <div className="col-span-2">
            <p className="text-ink-500">Service Address</p>
            <p className="font-medium text-ink-900">{workOrder.serviceAddress}</p>
          </div>
          <div className="col-span-2">
            <p className="text-ink-500">Billing Address</p>
            <p className="font-medium text-ink-900">{workOrder.billingAddress}</p>
          </div>
        </div>

        <div className="flex items-center justify-between border-t border-ink-200 pt-4 text-base font-semibold text-ink-900">
          <span>Total Amount</span>
          <span>{formatCurrency(workOrder.totalAmount)}</span>
        </div>
      </div>
    </div>
  );
}
