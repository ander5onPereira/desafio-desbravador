import usersApi, { type GithubUserModel } from "@/services/users"
import { useMutation } from "@tanstack/react-query"
import { useState } from "react"

export function useUsers() {
  const [data, setData] = useState<GithubUserModel | undefined>(undefined)
  const [isSearching, setIsSearching] = useState(false)

  const { mutate: handleSearchUser, isPending: isSearchingUser } = useMutation({
    mutationFn: async (userName: string): Promise<GithubUserModel> => {
      return await usersApi.getUser(userName)
    },
    onSuccess: async (response: GithubUserModel | undefined) => {
      setData(response)
      setIsSearching(false)
    },
    onError: () => {
      setData(undefined)
      setIsSearching(true)
    },
  })

  return {
    data,
    isSearchingUser,
    handleSearchUser,
    isSearching
  }
}
