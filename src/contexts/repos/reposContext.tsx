import type { CrudContextTypes } from "@/hooks/repos/types"
import { createContext } from "react"

export const ReposContext = createContext<CrudContextTypes | undefined>(
  undefined
)
