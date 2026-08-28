import { Controller, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";

import { Button } from "../common/Button";
import { Input } from "../common/Input";
import { Select } from "../common/Select";
import { Textarea } from "../common/Textarea";

import { Customer } from "../../types/customer";
import { CreateWorkOrderPayload } from "../../types/workOrder";

import { WorkOrderSummary } from "./WorkOrderSummary";

const schema = z.object({
    customer: z.string().min(1, "Customer is required"),
    service: z.string().min(1, "Service is required"),
    quantity: z.coerce
        .number()
        .min(1, "Quantity must be at least 1"),
    unitPrice: z.coerce
        .number()
        .min(0, "Unit price cannot be negative"),
    serviceAddress: z
        .string()
        .min(1, "Service address is required"),
    billingAddress: z
        .string()
        .min(1, "Billing address is required"),
    serviceDate: z
        .string()
        .min(1, "Service date is required"),
});

type Values = z.infer<typeof schema>;

interface WorkOrderFormProps {
    customers: Customer[];
    onSubmit: (values: CreateWorkOrderPayload) => void;
    onCancel: () => void;
    isSubmitting?: boolean;
    defaultValues?: Partial<Values>;
    mode?: "create" | "edit";
}

export function WorkOrderForm({
    customers,
    onSubmit,
    onCancel,
    isSubmitting,
    defaultValues,
    mode = "create",
}: WorkOrderFormProps) {
    const {
        register,
        handleSubmit,
        control,
        watch,
        formState: { errors },
    } = useForm<Values>({
        resolver: zodResolver(schema),
        defaultValues: {
    customer: "",
    service: "",
    quantity: 1,
    unitPrice: 0,
    serviceAddress: "",
    billingAddress: "",
    serviceDate: "",
    ...defaultValues,
},
    });

    const quantity = watch("quantity");
    const unitPrice = watch("unitPrice");

    const options = customers.map((customer) => ({
        label: customer.name,
        value: customer._id,
    }));

    return (
        <form
            onSubmit={handleSubmit(onSubmit)}
            className="space-y-7"
        >
            <div>
                <h3 className="mb-4 text-sm font-bold text-ink-900">
                    Customer Information
                </h3>

                <Controller
                    control={control}
                    name="customer"
                    render={({ field }) => (
                        <Select
                            label="Customer"
                            placeholder="Select a customer"
                            options={options}
                            error={errors.customer?.message}
                            {...field}
                        />
                    )}
                />
            </div>

            <div>
                <h3 className="mb-4 text-sm font-bold text-ink-900">
                    Service Information
                </h3>

                <div className="grid gap-4 sm:grid-cols-2">
                    <div className="sm:col-span-2">
                        <Input
                            label="Service"
                            placeholder="AC Repair"
                            {...register("service")}
                            error={errors.service?.message}
                        />
                    </div>

                    <Input
                        label="Quantity"
                        type="number"
                        min={1}
                        step={1}
                        {...register("quantity")}
                        error={errors.quantity?.message}
                    />

                    <Input
                        label="Unit Price"
                        type="number"
                        min={0}
                        step={0.01}
                        {...register("unitPrice")}
                        error={errors.unitPrice?.message}
                    />

                    <Input
                        label="Service Date"
                        type="date"
                        {...register("serviceDate")}
                        error={errors.serviceDate?.message}
                    />
                </div>
            </div>

            <div>
                <h3 className="mb-4 text-sm font-bold text-ink-900">
                    Address Information
                </h3>

                <div className="grid gap-4 sm:grid-cols-2">
                    <Textarea
                        label="Service Address"
                        {...register("serviceAddress")}
                        error={errors.serviceAddress?.message}
                    />

                    <Textarea
                        label="Billing Address"
                        {...register("billingAddress")}
                        error={errors.billingAddress?.message}
                    />
                </div>
            </div>

            <WorkOrderSummary
                quantity={Number(quantity)}
                unitPrice={Number(unitPrice)}
            />

            <div className="flex justify-end gap-3 border-t border-ink-100 pt-5">
                <Button
                    type="button"
                    variant="secondary"
                    onClick={onCancel}
                    disabled={isSubmitting}
                >
                    Cancel
                </Button>

                <Button
                    type="submit"
                    isLoading={isSubmitting}
                >
                    {mode === "edit"
                        ? "Update Work Order"
                        : "Create Work Order"}
                </Button>
            </div>
        </form>
    );
}