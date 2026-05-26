import { useGlobal } from "@/hooks/global/useGlobal"
import { type ReactNode } from "react"
import { GlobalContext } from "./globalContext"

interface Props {
  children: ReactNode
}

export function GlobalProvider({ children }: Props) {
  const global = useGlobal()
  return (
    <GlobalContext.Provider value={global}>{children}</GlobalContext.Provider>
  )
}
