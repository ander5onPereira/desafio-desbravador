import { useRepos } from "@/hooks/repos/useRepos"
import { type ReactNode } from "react"
import { ReposContext } from "./reposContext"

interface Props {
  children: ReactNode
}

export function ReposProvider({ children }: Props) {
  const repos = useRepos()
  return <ReposContext.Provider value={repos}>{children}</ReposContext.Provider>
}
