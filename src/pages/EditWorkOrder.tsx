import { useNavigate, useParams } from "react-router-dom";

import { Button } from "../components/common/Button";
import { EmptyState } from "../components/common/EmptyState";
import { PageHeader } from "../components/common/PageHeader";
import { Spinner } from "../components/common/Spinner";
import { WorkOrderForm } from "../components/work-orders/WorkOrderForm";

import { useCustomers } from "../hooks/useCustomers";
import {
    useUpdateWorkOrder,
    useWorkOrders,
} from "../hooks/useWorkOrders";

import { CreateWorkOrderPayload } from "../types/workOrder";

export default function EditWorkOrder() {
    const { id } = useParams<{ id: string }>();
    const navigate = useNavigate();

    const {
        data: customers,
        isLoading: isCustomersLoading,
    } = useCustomers();

    const {
        data: orders,
        isLoading: isOrdersLoading,
    } = useWorkOrders();

    const update = useUpdateWorkOrder();

    const order = orders?.find((workOrder) => workOrder._id === id);

    if (isCustomersLoading || isOrdersLoading) {
        return <Spinner label="Loading work order..." />;
    }

    if (!order || !customers) {
        return (
            <EmptyState
                title="Work order not found"
                description="The work order you're looking for doesn't exist."
                action={
                    <Button onClick={() => navigate("/work-orders")}>
                        Back to Work Orders
                    </Button>
                }
            />
        );
    }

    const defaultValues = {
        customer: order.customer._id,
        service: order.service,
        quantity: order.quantity,
        unitPrice: order.unitPrice,
        serviceAddress: order.serviceAddress,
        billingAddress: order.billingAddress,
        serviceDate: new Date(order.serviceDate)
            .toISOString()
            .slice(0, 10),
    };

    const handleSubmit = (values: CreateWorkOrderPayload) => {
        update.mutate(
            {
                id: order._id,
                payload: values,
            },
            {
                onSuccess: () => {
                    navigate(`/work-orders/${order._id}`);
                },
            }
        );
    };

    return (
        <div>
            <PageHeader
                title="Edit Work Order"
                description="Update work order information"
            />

            <div className="rounded-2xl border border-ink-200 bg-white p-5 shadow-sm sm:p-7">
                <WorkOrderForm
                    mode="edit"
                    defaultValues={defaultValues}
                    customers={customers}
                    onSubmit={handleSubmit}
                    onCancel={() =>
                        navigate(`/work-orders/${order._id}`)
                    }
                    isSubmitting={update.isPending}
                />
            </div>
        </div>
    );
}