import { api } from "./api"; import { ApiResponse } from "../types/invoice"; import { Customer, CreateCustomerPayload } from "../types/customer";
export async function fetchCustomers():Promise<Customer[]>{const {data}=await api.get<ApiResponse<Customer[]>>("/customers");return data.data??[]}
export async function createCustomer(payload:CreateCustomerPayload):Promise<Customer>{const {data}=await api.post<ApiResponse<Customer>>("/customers",payload);if(!data.data)throw new Error("Customer creation did not return data");return data.data}
export async function updateCustomer(id:string,payload:CreateCustomerPayload):Promise<Customer>{const {data}=await api.put<ApiResponse<Customer>>(`/customers/${id}`,payload);if(!data.data)throw new Error("Customer update did not return data");return data.data}
export async function deleteCustomer(id:string):Promise<void>{await api.delete(`/customers/${id}`)}
