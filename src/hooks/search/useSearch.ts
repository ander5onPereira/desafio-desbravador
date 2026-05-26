import { useMemo, useState } from "react"
import { useUsersContext } from "../users/useUsersContext"

export function useSearch() {
  const { data } = useUsersContext()
  const [userName, setUserName] = useState("")
  const [order, setOrder] = useState<"asc" | "desc">("desc")

  function handleSetUserName(name: string) {
    setUserName(name)
  }
  const maxVisiblePages = 10
  const itemsPerPage = 12
  const totalPages = Math.ceil((data?.public_repos || 0) / itemsPerPage)
  const [currentPage, setCurrentPage] = useState(1)

  const paginationItems = useMemo(() => {
    const pages: (number | "ellipsis")[] = []

    if (totalPages <= maxVisiblePages) {
      for (let i = 1; i <= totalPages; i++) {
        pages.push(i)
      }

      return pages
    }

    const leftLimit = Math.max(1, currentPage - 4)
    const rightLimit = Math.min(totalPages, currentPage + 4)

    // primeira página
    pages.push(1)

    // ellipsis esquerda
    if (leftLimit > 2) {
      pages.push("ellipsis")
    }

    // páginas centrais
    for (let i = leftLimit; i <= rightLimit; i++) {
      if (i !== 1 && i !== totalPages) {
        pages.push(i)
      }
    }

    // ellipsis direita
    if (rightLimit < totalPages - 1) {
      pages.push("ellipsis")
    }

    // última página
    if (totalPages > 1) {
      pages.push(totalPages)
    }

    return pages
  }, [currentPage, totalPages])

  return {
    userName,
    handleSetUserName,
    currentPage,
    setCurrentPage,
    paginationItems,
    totalPages,
    order,
    setOrder,
  }
}
