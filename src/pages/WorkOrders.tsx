import { Plus } from "lucide-react";
import { useNavigate } from "react-router-dom";

import { Button } from "../components/common/Button";
import { EmptyState } from "../components/common/EmptyState";
import { PageHeader } from "../components/common/PageHeader";
import { Spinner } from "../components/common/Spinner";
import { WorkOrderTable } from "../components/work-orders/WorkOrderTable";

import { useWorkOrders } from "../hooks/useWorkOrders";

export default function WorkOrders() {
    const navigate = useNavigate();

    const { data, isLoading } = useWorkOrders();

    return (
        <div>
            <PageHeader
                title="Work Orders"
                description="Track and manage work orders"
                action={
                    <Button onClick={() => navigate("/work-orders/new")}>
                        <Plus className="h-4 w-4" />
                        Create Work Order
                    </Button>
                }
            />

            {isLoading ? (
                <Spinner label="Loading work orders..." />
            ) : !data || data.length === 0 ? (
                <EmptyState
                    title="No work orders yet"
                    description="Create a work order for one of your customers."
                    action={
                        <Button onClick={() => navigate("/work-orders/new")}>
                            Create Work Order
                        </Button>
                    }
                />
            ) : (
                <WorkOrderTable workOrders={data} />
            )}
        </div>
    );
}