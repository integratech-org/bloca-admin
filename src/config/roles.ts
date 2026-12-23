export const ROLE_LABELS: Record<string, string> = {
  system_admin: "System Admin",
  admin: "Admin",
  operator: "Operator",
}

export const getRoleLabel = (role: string): string => ROLE_LABELS[role] ?? role
