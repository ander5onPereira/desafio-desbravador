import { useReposContext } from "@/hooks/repos/useReposContext"
import { useSearchContext } from "@/hooks/search/useSearchContext"
import { useUsersContext } from "@/hooks/users/useUsersContext"
import {
  Pagination,
  PaginationContent,
  PaginationEllipsis,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
} from "../ui/pagination"

export function PaginationRepositories() {
  const { data: reposData, totalCount } = useReposContext()
  const { currentPage, setCurrentPage } = useSearchContext()
  const { data: userData } = useUsersContext()

  const itemsPerPage = 12
  const maxVisiblePages = 10
  const computedTotalPages = Math.max(
    1,
    Math.ceil((totalCount || userData?.public_repos || 0) / itemsPerPage)
  )

  const paginationItems: (number | "ellipsis")[] = []

  if (computedTotalPages <= maxVisiblePages) {
    for (let i = 1; i <= computedTotalPages; i++) paginationItems.push(i)
  } else {
    const leftLimit = Math.max(1, currentPage - 4)
    const rightLimit = Math.min(computedTotalPages, currentPage + 4)

    paginationItems.push(1)

    if (leftLimit > 2) paginationItems.push("ellipsis")

    for (let i = leftLimit; i <= rightLimit; i++) {
      if (i !== 1 && i !== computedTotalPages) paginationItems.push(i)
    }

    if (rightLimit < computedTotalPages - 1) paginationItems.push("ellipsis")

    if (computedTotalPages > 1) paginationItems.push(computedTotalPages)
  }

  return (
    <>
      {reposData && reposData.length > 0 && computedTotalPages > 1 && (
        <div>
          <Pagination>
            <PaginationContent>
              <PaginationItem className={currentPage === 1 ? "disabled" : ""}>
                <PaginationPrevious
                  onClick={() =>
                    currentPage > 1 && setCurrentPage((p) => p - 1)
                  }
                />
              </PaginationItem>

              {paginationItems.map((item, index) => {
                if (item === "ellipsis") {
                  return (
                    <PaginationItem key={`ellipsis-${index}`}>
                      <PaginationEllipsis />
                    </PaginationItem>
                  )
                }

                return (
                  <PaginationItem
                    key={item}
                    className={currentPage === item ? "active" : ""}
                  >
                    <PaginationLink
                      onClick={() => setCurrentPage(item as number)}
                      isActive={currentPage === item}
                    >
                      {item}
                    </PaginationLink>
                  </PaginationItem>
                )
              })}

              <PaginationItem
                className={currentPage === computedTotalPages ? "disabled" : ""}
              >
                <PaginationNext
                  onClick={() =>
                    currentPage < computedTotalPages &&
                    setCurrentPage((p) => p + 1)
                  }
                />
              </PaginationItem>
            </PaginationContent>
          </Pagination>
        </div>
      )}
    </>
  )
}
