import { useNavigate } from "react-router-dom";
import { PageHeader } from "../components/common/PageHeader";
import { CustomerForm } from "../components/customers/CustomerForm";
import { useCreateCustomer } from "../hooks/useCustomers";
export default function CreateCustomer() {
    const navigate = useNavigate();
    const create = useCreateCustomer();
    return (
        <div>
            <PageHeader
                title="Add Customer"
                description="Create a new customer record"
            />
            <div className="w-full rounded-2xl border border-ink-200 bg-white p-5 shadow-sm sm:p-7">
                <CustomerForm
                    onSubmit={(v) =>
                        create.mutate(v, { onSuccess: () => navigate("/customers") })
                    }
                    onCancel={() => navigate("/customers")}
                    isSubmitting={create.isPending}
                />
            </div>
        </div>
    );
}
