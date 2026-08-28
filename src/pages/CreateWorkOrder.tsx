import { useNavigate } from "react-router-dom";
import { PageHeader } from "../components/common/PageHeader";
import { WorkOrderForm } from "../components/work-orders/WorkOrderForm";
import { Spinner } from "../components/common/Spinner";
import { useCustomers } from "../hooks/useCustomers";
import { useCreateWorkOrder } from "../hooks/useWorkOrders";
export default function CreateWorkOrder() {
  const navigate = useNavigate();
  const { data: customers, isLoading } = useCustomers();
  const create = useCreateWorkOrder();
  if (isLoading) return <Spinner label="Loading customers..." />;
  return (
    <div>
      <PageHeader
        title="Create Work Order"
        description="Create a new work order for a customer"
      />
      <div className=" rounded-2xl border border-ink-200 bg-white p-5 shadow-sm sm:p-7">
        {customers && (
          <WorkOrderForm
            customers={customers}
            onSubmit={(v) =>
              create.mutate(v, { onSuccess: () => navigate("/work-orders") })
            }
            onCancel={() => navigate("/work-orders")}
            isSubmitting={create.isPending}
          />
        )}
      </div>
    </div>
  );
}
