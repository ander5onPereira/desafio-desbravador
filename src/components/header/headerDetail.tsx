import { ArrowLeft } from "lucide-react"
import { useNavigate } from "react-router-dom"

interface Props {
  title?: string
}

export function HeaderDetail({ title }: Props) {
  const navigate = useNavigate()

  return (
    <header className="container-fluid border-bottom py-2">
      <div className="d-flex align-items-center justify-content-between">
        <div className="d-flex align-items-center">
          <ArrowLeft
            className="me-2"
            size={20}
            onClick={() => navigate("/")}
            style={{ cursor: "pointer" }}
          />
          <h1 className="m-0">{title || "Desafio Desbravador"}</h1>
        </div>
        <div />
      </div>
    </header>
  )
}
