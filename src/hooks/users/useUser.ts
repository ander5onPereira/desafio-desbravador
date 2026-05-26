import usersApi, { type GithubUserModel } from "@/services/users"
import { useQuery } from "@tanstack/react-query"

export function useUser(username?: string) {
  return useQuery<GithubUserModel, Error>({
    queryKey: ["user", username],
    queryFn: () => usersApi.getUser(username || ""),
    enabled: !!username,
    staleTime: 120000,
  })
}
