export interface Customer {
  _id: string;
  name: string;
  email: string;
  phone: string;
  address: string;
  billingAddress: string;
  createdAt: string;
  updatedAt: string;
}

export interface CreateCustomerPayload {
  name: string;
  email: string;
  phone: string;
  address: string;
  billingAddress: string;
}
