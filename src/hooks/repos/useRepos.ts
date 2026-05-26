import reposApi from "@/services/repos"
import { useQuery } from "@tanstack/react-query"
import { useState } from "react"
import { useSearchContext } from "../search/useSearchContext"
import { useUsersContext } from "../users/useUsersContext"

export function useRepos() {
  const [fullName, setFullName] = useState("")
  const { currentPage, order } = useSearchContext()
  const { data: userData } = useUsersContext()

  const { data: reposResponse, isLoading, isError, error } = useQuery({
    queryKey: ["repositories", userData?.login, currentPage, order],
    queryFn: () =>
      reposApi.listReposByUser(userData?.login || "", {
        page: currentPage,
        order: order,
        sort: "stars",
        per_page: 12,
      }),
    staleTime: 60000,
    enabled: !!userData?.login,
  })
  const { data: reposData, isLoading: reposLoading } = useQuery({
    queryKey: ["repositories-detail", fullName],
    queryFn: () => reposApi.getRepos(fullName),
    staleTime: 60000,
    enabled: !!fullName,
  })
  function handleSetFullName(name: string) {
    setFullName(name)
  }

  return {
    data: reposResponse?.items || [],
    totalCount: reposResponse?.total_count || 0,
    isLoading,
    isError,
    error: error as Error | null,
    reposData,
    reposLoading,
    handleSetFullName,
  }
}
