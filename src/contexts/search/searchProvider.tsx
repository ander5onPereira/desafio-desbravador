import { useSearch } from "@/hooks/search/useSearch"
import { type ReactNode } from "react"
import { SearchContext } from "./searchContext"

interface Props {
  children: ReactNode
}

export function SearchProvider({ children }: Props) {
  const search = useSearch()
  return (
    <SearchContext.Provider value={search}>{children}</SearchContext.Provider>
  )
}
