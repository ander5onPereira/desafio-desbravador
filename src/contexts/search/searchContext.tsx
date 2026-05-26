import type { CrudContextTypes } from "@/hooks/search/types"
import { createContext } from "react"

export const SearchContext = createContext<CrudContextTypes | undefined>(
  undefined
)
