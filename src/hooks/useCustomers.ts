import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import {
  fetchCustomers,
  createCustomer,
  updateCustomer,
  deleteCustomer,
} from "../services/customerService";
import { extractErrorMessage } from "../services/api";
import { QUERY_KEYS } from "../utils/constants";
import { CreateCustomerPayload } from "../types/customer";

export function useCustomers() {
  return useQuery({ queryKey: QUERY_KEYS.customers, queryFn: fetchCustomers });
}

export function useCreateCustomer() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (payload: CreateCustomerPayload) => createCustomer(payload),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: QUERY_KEYS.customers });
      toast.success("Customer created successfully");
    },
    onError: (error) => toast.error(extractErrorMessage(error, "Unable to create customer")),
  });
}

export function useUpdateCustomer() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ id, payload }: { id: string; payload: CreateCustomerPayload }) =>
      updateCustomer(id, payload),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: QUERY_KEYS.customers });
      queryClient.invalidateQueries({ queryKey: QUERY_KEYS.workOrders });
      toast.success("Customer updated successfully");
    },
    onError: (error) => toast.error(extractErrorMessage(error, "Unable to update customer")),
  });
}

export function useDeleteCustomer() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (id: string) => deleteCustomer(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: QUERY_KEYS.customers });
      toast.success("Customer deleted successfully");
    },
    onError: (error) => toast.error(extractErrorMessage(error, "Unable to delete customer")),
  });
}
