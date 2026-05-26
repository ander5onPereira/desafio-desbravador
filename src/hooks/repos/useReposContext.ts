import { ReposContext } from "@/contexts/repos/reposContext"
import { useContext } from "react"

export function useReposContext() {
  const ctx = useContext(ReposContext)
  if (!ctx) throw new Error("useReposContext must be inside <ReposProvider>")
  return ctx
}
