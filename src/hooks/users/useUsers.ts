import usersApi, { type GithubUserModel } from "@/services/users"
import { useMutation } from "@tanstack/react-query"
import { useState } from "react"

export function useUsers() {
  const [data, setData] = useState<GithubUserModel | undefined>(undefined)
  const [isSearching, setIsSearching] = useState(false)

  const mutation = useMutation({
    mutationFn: async (userName: string): Promise<GithubUserModel> => {
      return await usersApi.getUser(userName)
    },
    onMutate: () => {
      setIsSearching(true)
    },
    onSuccess: async (response: GithubUserModel | undefined) => {
      setData(response)
      setIsSearching(false)
    },
    onError: () => {
      setData(undefined)
      setIsSearching(false)
    },
  })

  function handleSearchUser(userName: string) {
    if (!userName || userName.trim().length === 0) return
    mutation.mutate(userName.trim())
  }

  return {
    data,
    isSearchingUser: mutation.isPending,
    handleSearchUser,
    isSearching,
    isError: mutation.isError,
    error: mutation.error as Error | null,
  }
}
