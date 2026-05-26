import type { GithubRepositoryModel } from "@/services/repos"

export interface CrudContextTypes {
  data: GithubRepositoryModel[] | undefined
  isLoading: boolean
  reposData: GithubRepositoryModel | undefined
  reposLoading: boolean
  handleSetFullName: (name: string) => void
  isError: boolean
  error: Error | null
  totalCount: number
}
