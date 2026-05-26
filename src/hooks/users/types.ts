import type { GithubUserModel } from "@/services/users"

export interface CrudContextTypes {
  data: GithubUserModel | undefined
  handleSearchUser: (userName: string) => void
  isSearchingUser: boolean
  isSearching: boolean
  isError: boolean
  error: Error | null
}
