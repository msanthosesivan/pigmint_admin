import { createHmac, timingSafeEqual } from "crypto";
import { cookies } from "next/headers";

export const COOKIE = "pg_admin";
const password = () => process.env.ADMIN_PASSWORD || "pigmint-admin";
const secret = () => process.env.AUTH_SECRET || "pigmint-dev-secret";
export const usingDefaultPassword = () => !process.env.ADMIN_PASSWORD;

export function tokenFor(pw: string) {
  return createHmac("sha256", secret()).update(pw).digest("hex");
}
function same(a: string, b: string) {
  const x = Buffer.from(a), y = Buffer.from(b);
  return x.length === y.length && timingSafeEqual(x, y);
}
export function checkPassword(pw: string) {
  return same(tokenFor(pw), tokenFor(password()));
}
export function isAdmin() {
  const t = cookies().get(COOKIE)?.value || "";
  return !!t && same(t, tokenFor(password()));
}
