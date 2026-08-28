import { useMemo, useState } from "react";
import { Plus, Search } from "lucide-react";
import { useNavigate } from "react-router-dom";

import { Button } from "../components/common/Button";
import { EmptyState } from "../components/common/EmptyState";
import { PageHeader } from "../components/common/PageHeader";
import { Spinner } from "../components/common/Spinner";
import { CustomerTable } from "../components/customers/CustomerTable";

import { useCustomers } from "../hooks/useCustomers";

export default function Customers() {
    const navigate = useNavigate();

    const { data, isLoading } = useCustomers();
    const [search, setSearch] = useState("");

    const filtered = useMemo(() => {
        const term = search.trim().toLowerCase();

        if (!term) {
            return data ?? [];
        }

        return (data ?? []).filter((customer) =>
            `${customer.name} ${customer.email} ${customer.phone}`
                .toLowerCase()
                .includes(term)
        );
    }, [data, search]);

    return (
        <div>
            <PageHeader
                title="Customers"
                description="Manage your customer directory"
                action={
                    <Button onClick={() => navigate("/customers/new")}>
                        <Plus className="h-4 w-4" />
                        Add Customer
                    </Button>
                }
            />

            <div className="mb-5 rounded-2xl border border-ink-200 bg-white p-3 shadow-sm">
                <div className="relative max-w-md">
                    <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-500" />

                    <input
                        value={search}
                        onChange={(event) => setSearch(event.target.value)}
                        placeholder="Search customers..."
                        className="h-11 w-full rounded-xl border border-ink-200 bg-surface-muted pl-10 pr-4 text-sm outline-none focus:border-brand-500 focus:ring-4 focus:ring-brand-500/10"
                    />
                </div>
            </div>

            {isLoading ? (
                <Spinner label="Loading customers..." />
            ) : filtered.length === 0 ? (
                <EmptyState
                    title="No customers found"
                    description="Add your first customer to start creating work orders."
                    action={
                        <Button onClick={() => navigate("/customers/new")}>
                            Add Customer
                        </Button>
                    }
                />
            ) : (
                <CustomerTable customers={filtered} />
            )}
        </div>
    );
}