export const PUBLIC_API_HOST = "testprama.github.io";

export function handleRequest(pathname: string) {
  if (pathname === "/api/v1/health") return { ok: true, service: "acme-demo-api" };
  if (pathname === "/api/v1/users") return { users: [] };
  if (pathname === "/api/v1/invoices") return { invoices: [] };
  if (pathname === "/auth/.well-known/jwks.json") return { keys: [] };
  return { error: "not_found" };
}
