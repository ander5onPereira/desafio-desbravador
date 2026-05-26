import { ThemeContext } from "@/contexts/theme/themeContext"
import { useContext } from "react"

export function useThemeContext() {
  const ctx = useContext(ThemeContext)
  if (!ctx) throw new Error("useThemeContext must be inside <ThemeProvider>")
  return ctx
}
