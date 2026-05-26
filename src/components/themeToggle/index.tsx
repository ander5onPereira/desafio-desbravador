import { useEffect } from "react"

import { useGlobalContext } from "@/hooks/global/useGlobalContext"
import { cn } from "@/lib/utils"
import { Moon, Sun } from "lucide-react"
import { Label } from "../ui/label"
interface Props {
  disableLable?: boolean
  className?: string
}
export function ThemeToggle({ disableLable = false, className }: Props) {
  const { theme, handleTheme } = useGlobalContext()

  useEffect(() => {
    handleTheme(document.documentElement.classList.contains("dark"))
  }, [])

  function onCheckedChange(value: boolean) {
    const html = document.documentElement
    html.classList.toggle("dark", value)
    handleTheme(value)
  }

  return (
    <div
      className={cn("flex w-full items-center justify-between py-2", className)}
    >
      {!disableLable && <Label>Tema</Label>}

      <button
        type="button"
        onClick={() => onCheckedChange(theme !== "dark")}
        aria-label="Alternar tema"
        className={cn(
          "relative inline-flex h-6 w-11 items-center rounded-full transition-colors",
          theme === "dark" ? "bg-zinc-900" : "bg-zinc-100",
          "border-2 border-border"
        )}
      >
        <span
          className={cn(
            "inline-flex h-5 w-5 transform items-center justify-center rounded-full bg-white shadow transition-transform duration-200",
            theme === "dark" ? "translate-x-5" : "translate-x-0.5"
          )}
        >
          {theme === "dark" ? (
            <Moon className="h-3 w-3 text-zinc-900" />
          ) : (
            <Sun className="h-3 w-3 text-yellow-500" />
          )}
        </span>
      </button>
    </div>
  )
}
