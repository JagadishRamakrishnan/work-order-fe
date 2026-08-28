import { Badge } from "../common/Badge";
import { WorkOrderStatus } from "../../types/workOrder";

interface WorkOrderStatusBadgeProps {
  status: WorkOrderStatus;
}

export function WorkOrderStatusBadge({
  status,
}: WorkOrderStatusBadgeProps) {
  return (
    <Badge
      tone={status === "Completed" ? "success" : "warning"}
    >
      {status}
    </Badge>
  );
}