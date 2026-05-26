import { ArrowLeft } from "lucide-react"
import { useNavigate } from "react-router-dom"
import { ThemeToggle } from "../themeToggle"
interface Props {
  title?: string
}
export function HeaderDetail({ title }: Props) {
  const navigate = useNavigate()

  return (
    <div className="mb-2 flex h-14 w-full items-center justify-between gap-4 border-b border-border px-8">
      <ArrowLeft className="cursor-pointer" onClick={() => navigate("/")} />
      <h1 className="text-center text-2xl font-medium">
        {title || "Desafio Desbravador"}
      </h1>

      <div>
        <ThemeToggle disableLable={true} />
      </div>
    </div>
  )
}
