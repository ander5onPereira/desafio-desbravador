export type Theme = "dark" | "light" | "system"
export type ResolvedTheme = "dark" | "light"
export interface CrudContextTypes {
  theme: Theme
  setTheme: (theme: Theme) => void
}
