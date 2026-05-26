import { CardGit } from "@/components/cardGit"
import { CardUser } from "@/components/cardUser"
import { HeaderHome } from "@/components/header/headerHome"
import { PaginationRepositories } from "@/components/pagination"
import { SelectOrder } from "@/components/selectOrder"
import { Separator } from "@/components/ui/separator"
import { useReposContext } from "@/hooks/repos/useReposContext"
import { useUsersContext } from "@/hooks/users/useUsersContext"
import type { GithubRepositoryModel } from "@/services/repos"
import { Loader2 } from "lucide-react"

export default function HomePage() {
  const { data, isSearchingUser, isSearching } = useUsersContext()

  const { isLoading, data: reposData } = useReposContext()

  if (isSearchingUser || isLoading) {
    return (
      <div className="flex h-screen w-full items-center justify-center">
        <Loader2 className="h-5 w-5 animate-spin" />
      </div>
    )
  }
  if (!data && !!isSearching) {
    return (
      <div className="flex w-full flex-col items-center justify-center gap-2 py-4 md:px-0">
        <HeaderHome />
        <p className="text-center">Usuário não encontrado.</p>
      </div>
    )
  }
  return (
    <div className="flex w-full flex-col items-center justify-center gap-2 px-4 md:px-0">
      <HeaderHome />
      <div className="flex flex-col gap-4 px-2 pb-4 md:px-10">
        {data && (
          <>
            <CardUser />
            <SelectOrder />
            <Separator className="container mb-4" />
          </>
        )}
        {reposData && reposData.length === 0 ? (
          <p className="text-center">Nenhum repositório encontrado.</p>
        ) : (
          <div className="container grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
            {reposData?.map((repo: GithubRepositoryModel) => (
              <CardGit key={repo.id} repo={repo} />
            ))}
          </div>
        )}
        <PaginationRepositories />
      </div>
    </div>
  )
}
