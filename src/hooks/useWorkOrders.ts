import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import {
  fetchWorkOrders,
  createWorkOrder,
  updateWorkOrder,
  deleteWorkOrder,
  generateInvoice,
} from "../services/workOrderService";
import { extractErrorMessage } from "../services/api";
import { QUERY_KEYS } from "../utils/constants";
import { CreateWorkOrderPayload, UpdateWorkOrderPayload } from "../types/workOrder";

export function useWorkOrders() {
  return useQuery({ queryKey: QUERY_KEYS.workOrders, queryFn: fetchWorkOrders });
}

export function useCreateWorkOrder() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (payload: CreateWorkOrderPayload) => createWorkOrder(payload),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: QUERY_KEYS.workOrders });
      toast.success("Work order created successfully");
    },
    onError: (error) => toast.error(extractErrorMessage(error, "Unable to create work order")),
  });
}

export function useUpdateWorkOrder() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ id, payload }: { id: string; payload: UpdateWorkOrderPayload }) =>
      updateWorkOrder(id, payload),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: QUERY_KEYS.workOrders });
      queryClient.invalidateQueries({ queryKey: QUERY_KEYS.invoices });
      toast.success("Work order updated successfully");
    },
    onError: (error) => toast.error(extractErrorMessage(error, "Unable to update work order")),
  });
}

export function useDeleteWorkOrder() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (id: string) => deleteWorkOrder(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: QUERY_KEYS.workOrders });
      toast.success("Work order deleted successfully");
    },
    onError: (error) => toast.error(extractErrorMessage(error, "Unable to delete work order")),
  });
}

export function useGenerateInvoice() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (id: string) => generateInvoice(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: QUERY_KEYS.workOrders });
      queryClient.invalidateQueries({ queryKey: QUERY_KEYS.invoices });
      toast.success("Invoice generated successfully");
    },
    onError: (error) => toast.error(extractErrorMessage(error, "Unable to generate invoice")),
  });
}
