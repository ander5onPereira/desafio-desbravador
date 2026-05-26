import { useEffect, useState } from "react"

export function useGlobal() {
  const [userName, setUserName] = useState("")

  const [isMobileOpen, setIsMobileOpen] = useState(false)

  const [isCollapsed, setIsCollapsed] = useState(() => {
    return localStorage.getItem("sidebar-collapsed") === "true"
  })

  const [theme, setTheme] = useState<"light" | "dark">(() => {
    return localStorage.getItem("theme") === "dark" ? "dark" : "light"
  })

  useEffect(() => {
    document.documentElement.classList.toggle("dark", theme === "dark")

    localStorage.setItem("theme", theme)
  }, [theme])

  useEffect(() => {
    localStorage.setItem("sidebar-collapsed", String(isCollapsed))
  }, [isCollapsed])

  function handleTheme(isDark: boolean) {
    localStorage.setItem("theme", isDark ? "dark" : "light")
    setTheme(isDark ? "dark" : "light")
  }

  const toggleCollapse = () =>
    setIsCollapsed((prev) => {
      localStorage.setItem("sidebar-collapsed", String(!prev))
      return !prev
    })

  const toggleMobile = () =>
    setIsMobileOpen((prev) => {
      localStorage.setItem("sidebar-mobile", String(!prev))
      return !prev
    })

  function handleSetUserName(name: string) {
    setUserName(name)
  }
  /* ---------------------- EXPORT ---------------------- */

  return {
    theme,
    handleTheme,

    isCollapsed,
    toggleCollapse,

    isMobileOpen,
    toggleMobile,
    setIsMobileOpen,
    userName,
    handleSetUserName,
  }
}
