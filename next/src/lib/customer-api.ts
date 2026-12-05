import type { Customer } from "@/domain/customer";
import { authenticatedFetch } from "./api";

export type NewCustomerInput = Omit<Customer, "id">;

export async function getCustomers(search = ""): Promise<Customer[]> {
  const query = new URLSearchParams();

  if (search.trim()) {
    query.set("search", search.trim());
  }

  const suffix = query.size ? `?${query.toString()}` : "";
  const response = await authenticatedFetch(`/api/customers${suffix}`);

  if (!response.ok) {
    throw new Error("Could not load customers");
  }

  const data = (await response.json()) as { customers: Customer[] };
  return data.customers;
}

export async function addCustomer(input: NewCustomerInput): Promise<Customer> {
  const response = await authenticatedFetch("/api/customers", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(input),
  });

  if (!response.ok) {
    const data = (await response.json().catch(() => null)) as {
      message?: string;
    } | null;

    throw new Error(data?.message ?? "Could not add customer");
  }

  const data = (await response.json()) as { customer: Customer };
  return data.customer;
}
