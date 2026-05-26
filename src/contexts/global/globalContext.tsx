import type { CrudContextTypes } from "@/hooks/global/types"
import { createContext } from "react"

export const GlobalContext = createContext<CrudContextTypes | undefined>(
  undefined
)
