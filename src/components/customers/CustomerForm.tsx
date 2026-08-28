import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";

import { Input } from "../common/Input";
import { Textarea } from "../common/Textarea";
import { Button } from "../common/Button";
import { CreateCustomerPayload } from "../../types/customer";

const schema = z.object({
    name: z.string().min(1, "Name is required"),
    email: z.string().email("Enter a valid email"),
    phone: z.string().min(1, "Phone number is required"),
    address: z.string().min(1, "Customer address is required"),
    billingAddress: z.string().min(1, "Billing address is required"),
});

type Values = z.infer<typeof schema>;

interface CustomerFormProps {
    onSubmit: (values: CreateCustomerPayload) => void;
    onCancel: () => void;
    isSubmitting?: boolean;
    defaultValues?: Partial<CreateCustomerPayload>;
    mode?: "create" | "edit";
}

export function CustomerForm({
    onSubmit,
    onCancel,
    isSubmitting,
    defaultValues,
    mode = "create",
}: CustomerFormProps) {
    const {
        register,
        handleSubmit,
        formState: { errors },
    } = useForm<Values>({
        resolver: zodResolver(schema),
        defaultValues,
    });

    return (
        <form
            onSubmit={handleSubmit(onSubmit)}
            className="space-y-7"
        >
            <div>
                <h3 className="mb-4 text-sm font-bold text-ink-900">
                    Customer Information
                </h3>

                <div className="grid gap-4 sm:grid-cols-2">
                    <Input
                        label="Name"
                        placeholder="Jane Doe"
                        {...register("name")}
                        error={errors.name?.message}
                    />

                    <Input
                        label="Email"
                        type="email"
                        placeholder="jane@example.com"
                        {...register("email")}
                        error={errors.email?.message}
                    />

                    <Input
                        label="Phone"
                        placeholder="+1 555 123 4567"
                        {...register("phone")}
                        error={errors.phone?.message}
                    />
                </div>
            </div>

            <div>
                <h3 className="mb-4 text-sm font-bold text-ink-900">
                    Address Information
                </h3>

                <div className="grid gap-4 sm:grid-cols-2">
                    <Textarea
                        label="Customer Address"
                        placeholder="123 Main St"
                        {...register("address")}
                        error={errors.address?.message}
                    />

                    <Textarea
                        label="Billing Address"
                        placeholder="Same as customer address"
                        {...register("billingAddress")}
                        error={errors.billingAddress?.message}
                    />
                </div>
            </div>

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
                        ? "Update Customer"
                        : "Create Customer"}
                </Button>
            </div>
        </form>
    );
}