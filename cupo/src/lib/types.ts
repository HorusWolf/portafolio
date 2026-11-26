export type Tenant = {
  id: string;
  slug: string;
  name: string;
  timezone: string;
  open_minute: number;
  close_minute: number;
  slot_buffer: number;
};

export type Service = {
  id: string;
  tenant_id: string;
  name: string;
  description: string | null;
  duration: number;
  price_cents: number;
  active: boolean;
};

export type Staff = {
  id: string;
  tenant_id: string;
  name: string;
  title: string | null;
  active: boolean;
};

export type Appointment = {
  id: string;
  tenant_id: string;
  staff_id: string;
  service_id: string;
  starts_at: string;
  ends_at: string;
  status: "pending" | "confirmed" | "cancelled" | "completed";
  customer_name: string;
  customer_phone: string;
  customer_email: string | null;
  notes: string | null;
  service_name: string;
  service_price: number;
  staff_name: string;
};

export type SessionUser = {
  id: string;
  tenant_id: string;
  email: string;
  name: string;
  role: "owner" | "staff";
};
