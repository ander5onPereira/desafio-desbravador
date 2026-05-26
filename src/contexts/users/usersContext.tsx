import type { CrudContextTypes } from "@/hooks/users/types"
import { createContext } from "react"

export const UsersContext = createContext<CrudContextTypes | undefined>(
  undefined
)
