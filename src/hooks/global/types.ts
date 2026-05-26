import type { Dispatch, SetStateAction } from "react"

export interface CrudContextTypes {
  toggleCollapse: () => void
  toggleMobile: () => void

  isCollapsed: boolean | null
  isMobileOpen: boolean

  setIsMobileOpen: Dispatch<SetStateAction<boolean>>

  handleTheme: (value: boolean) => void

  theme: "light" | "dark"

  handleSetUserName: (name: string) => void
  userName: string
}
