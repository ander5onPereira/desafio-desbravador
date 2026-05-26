import type { CrudContextTypes } from "@/hooks/theme/types"
import { createContext } from "react"

export const ThemeContext = createContext<CrudContextTypes | undefined>(
  undefined
)
