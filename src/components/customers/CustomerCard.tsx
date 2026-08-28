import { Mail, Phone, MapPin } from "lucide-react";
import { Customer } from "../../types/customer";

interface CustomerCardProps {
  customer: Customer;
}

export function CustomerCard({ customer }: CustomerCardProps) {
  return (
    <div className="rounded-lg border border-ink-200 bg-white p-4">
      <p className="text-sm font-semibold text-ink-900">{customer.name}</p>
      <div className="mt-3 flex flex-col gap-1.5 text-sm text-ink-700">
        <div className="flex items-center gap-2">
          <Mail className="h-3.5 w-3.5 text-ink-500" />
          <span>{customer.email}</span>
        </div>
        <div className="flex items-center gap-2">
          <Phone className="h-3.5 w-3.5 text-ink-500" />
          <span>{customer.phone}</span>
        </div>
        <div className="flex items-start gap-2">
          <MapPin className="mt-0.5 h-3.5 w-3.5 flex-shrink-0 text-ink-500" />
          <span>{customer.address}</span>
        </div>
      </div>
    </div>
  );
}
