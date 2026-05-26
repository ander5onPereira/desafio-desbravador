export interface CrudContextTypes {
  handleSetUserName: (name: string) => void
  userName: string,
  currentPage: number,
  setCurrentPage: React.Dispatch<React.SetStateAction<number>>,
  paginationItems: (number | "ellipsis")[],
  totalPages: number,
  order: 'asc' | 'desc',
  setOrder: React.Dispatch<React.SetStateAction<'asc' | 'desc'>>
}
