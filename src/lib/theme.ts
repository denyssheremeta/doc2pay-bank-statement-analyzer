export type Theme = "light" | "dark";

export const themeCookieName = "bank-statement-theme";

export function isTheme(value: string | undefined): value is Theme {
  return value === "light" || value === "dark";
}
