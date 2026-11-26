"use server";

import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { createSessionCookie, destroySessionCookie, verifyPassword } from "@/lib/auth";
import { findUserByEmail } from "@/lib/queries";
import { clientIp, rateLimit } from "@/lib/rate-limit";
import { loginSchema } from "@/lib/validation";

export type LoginState = { error: string };

// Compared against when the email does not exist, so response time does not
// reveal whether an account is registered.
const DUMMY_HASH = "$2b$10$CwTycUXWue0Thq9StjUM0uJ8Q5ZCqQ0m8i3r5w1p8R2v2h7o8H1jS";

export async function loginAction(
  _previous: LoginState,
  formData: FormData,
): Promise<LoginState> {
  const parsed = loginSchema.safeParse({
    email: formData.get("email"),
    password: formData.get("password"),
  });

  if (!parsed.success) {
    return { error: "Revisa el correo y la contraseña." };
  }

  const requestHeaders = await headers();
  const ip = clientIp(requestHeaders);

  if (rateLimit(`login:${parsed.data.email}:${ip}`, 5, 10 * 60_000)) {
    return { error: "Demasiados intentos. Espera unos minutos." };
  }

  const user = await findUserByEmail(parsed.data.email.toLowerCase());
  const valid = await verifyPassword(parsed.data.password, user?.password_hash ?? DUMMY_HASH);

  if (!user || !valid) {
    return { error: "Correo o contraseña incorrectos." };
  }

  await createSessionCookie({
    userId: user.id,
    tenantId: user.tenant_id,
    tenantSlug: user.tenant_slug,
    role: user.role,
    name: user.name,
    email: user.email,
  });

  redirect("/app");
}

export async function logoutAction(): Promise<void> {
  await destroySessionCookie();
  redirect("/login");
}
