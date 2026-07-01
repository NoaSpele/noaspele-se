/** Only allow redirects to protected admin pages (not external URLs). */
export function getSafeAdminRedirect(from: string | null | undefined): string {
  if (!from || !from.startsWith("/admin")) {
    return "/admin";
  }

  if (from.includes("://") || from.startsWith("//")) {
    return "/admin";
  }

  return from;
}
