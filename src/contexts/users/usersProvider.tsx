import { type ReactNode } from "react"
import { UsersContext } from "./usersContext"
import { useUsers } from "@/hooks/users/useUsers"

interface Props {
  children: ReactNode
}

export function UsersProvider({ children }: Props) {
  const users = useUsers()
  return <UsersContext.Provider value={users}>{children}</UsersContext.Provider>
}
