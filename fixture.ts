export type Plan = "basic" | "pro" | "pro_max";

export function canUseRadar(plan: Plan, expiresAt: number | null, now: number): boolean {
  return plan === "pro_max" || (expiresAt !== null && expiresAt > now);
}
