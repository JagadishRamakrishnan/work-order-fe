import { useNavigate, useParams } from "react-router-dom";

import { Button } from "../components/common/Button";
import { EmptyState } from "../components/common/EmptyState";
import { PageHeader } from "../components/common/PageHeader";
import { Spinner } from "../components/common/Spinner";
import { CustomerForm } from "../components/customers/CustomerForm";

import {
    useCustomers,
    useUpdateCustomer,
} from "../hooks/useCustomers";

import { CreateCustomerPayload } from "../types/customer";

export default function EditCustomer() {
    const { id } = useParams<{ id: string }>();
    const navigate = useNavigate();

    const { data, isLoading } = useCustomers();
    const update = useUpdateCustomer();

    const customer = data?.find((customer) => customer._id === id);

    if (isLoading) {
        return <Spinner label="Loading customer..." />;
    }

    if (!customer) {
        return (
            <EmptyState
                title="Customer not found"
                description="The customer you're looking for doesn't exist."
                action={
                    <Button onClick={() => navigate("/customers")}>
                        Back to Customers
                    </Button>
                }
            />
        );
    }

    const handleSubmit = (values: CreateCustomerPayload) => {
        update.mutate(
            {
                id: customer._id,
                payload: values,
            },
            {
                onSuccess: () => {
                    navigate("/customers");
                },
            }
        );
    };

    return (
        <div>
            <PageHeader
                title="Edit Customer"
                description="Update customer information"
            />

            <div className="rounded-2xl border border-ink-200 bg-white p-5 shadow-sm sm:p-7">
                <CustomerForm
                    mode="edit"
                    defaultValues={customer}
                    onSubmit={handleSubmit}
                    onCancel={() => navigate("/customers")}
                    isSubmitting={update.isPending}
                />
            </div>
        </div>
    );
}