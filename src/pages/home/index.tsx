import { CardGit } from "@/components/cardGit"
import { CardUser } from "@/components/cardUser"
import { HeaderHome } from "@/components/header/headerHome"
import { PaginationRepositories } from "@/components/pagination"
import { SelectOrder } from "@/components/selectOrder"
import { Separator } from "@/components/ui/separator"
import { useReposContext } from "@/hooks/repos/useReposContext"
import { useUsersContext } from "@/hooks/users/useUsersContext"
import type { GithubRepositoryModel } from "@/services/repos"
export default function HomePage() {
  const { data, isSearchingUser, isSearching } = useUsersContext()

  const {
    isLoading,
    data: reposData,
    isError: reposError,
    error: reposErrorObj,
  } = useReposContext()

  if (isSearchingUser || isLoading) {
    return (
      <div className="d-flex vh-100 align-items-center justify-content-center w-100">
        <span className="spinner-border" role="status" aria-hidden="true" />
      </div>
    )
  }
  if (!data && !!isSearching) {
    return (
      <div className="container py-4 text-center">
        <HeaderHome />
        <p className="mt-3">Usuário não encontrado.</p>
      </div>
    )
  }
  if (reposError) {
    return (
      <div className="container py-4 text-center">
        <HeaderHome />
        <p className="mt-3">
          Erro ao buscar repositórios: {reposErrorObj?.message}
        </p>
      </div>
    )
  }
  return (
    <div className="container py-3">
      <HeaderHome />
      <div className="py-3">
        {data && (
          <>
            <CardUser />
            <div className="d-flex justify-content-end mb-3">
              <SelectOrder />
            </div>
            <Separator />
          </>
        )}

        {reposData && reposData.length === 0 ? (
          <p className="text-center">Nenhum repositório encontrado.</p>
        ) : (
          <div className="row">
            {reposData?.map((repo: GithubRepositoryModel) => (
              <CardGit key={repo.id} repo={repo} />
            ))}
          </div>
        )}

        <div className="mt-3">
          <PaginationRepositories />
        </div>
      </div>
    </div>
  )
}
