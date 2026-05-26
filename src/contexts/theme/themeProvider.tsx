import type { Theme } from "@/hooks/theme/types"
import { useTheme } from "@/hooks/theme/useTheme"
import { ThemeContext } from "./themeContext"

type Props = {
  children: React.ReactNode
  defaultTheme?: Theme
  storageKey?: string
  disableTransitionOnChange?: boolean
}

export function ThemeProvider({
  children,
  defaultTheme = "system",
  storageKey = "theme",
  disableTransitionOnChange = true,
  ...props
}: Props) {
  const theme = useTheme({
    defaultTheme: "system",
    storageKey: "theme",
    disableTransitionOnChange: true,
    ...props,
  })
  return (
    <ThemeContext.Provider {...props} value={theme}>
      {children}
    </ThemeContext.Provider>
  )
}
