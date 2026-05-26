import { HeaderDetail } from "@/components/header/headerDetail"
import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card"
import { Separator } from "@/components/ui/separator"
import { useReposContext } from "@/hooks/repos/useReposContext"
import { formatNumber } from "@/lib/utils"
import { Link, Star } from "lucide-react"
import { useEffect } from "react"
import { useParams } from "react-router-dom"

export default function DetailsPage() {
  const { owner, repo } = useParams()
  const { reposData, handleSetFullName, reposLoading } = useReposContext()
  useEffect(() => {
    handleSetFullName(`${owner}/${repo}`)
  }, [owner, repo])

  useEffect(() => {
    if (reposData) {
      document.title = `${reposData.name} — Repositório | Desafio Desbravador`
      const meta = document.querySelector('meta[name="description"]')
      const description =
        reposData.description || `${reposData.name} repositório do GitHub`
      if (meta) {
        meta.setAttribute("content", description)
      } else {
        const m = document.createElement("meta")
        m.name = "description"
        m.content = description
        document.head.appendChild(m)
      }
    }
    return () => {}
  }, [reposData])

  if (reposLoading) {
    return (
      <div className="d-flex vh-100 align-items-center justify-content-center w-100">
        <span className="spinner-border" role="status" aria-hidden="true" />
      </div>
    )
  }
  if (!reposData) {
    return (
      <div className="container py-4 text-center">
        <HeaderDetail />
        <p className="mt-3">Repositório não encontrado.</p>
      </div>
    )
  }

  return (
    <div className="container py-3">
      <HeaderDetail title={reposData?.name} />
      <Card className="d-flex flex-column mx-auto mt-4 w-75">
        <CardHeader className="text-center">
          <h2 className="h3">{reposData?.name}</h2>
        </CardHeader>
        <Separator />
        <CardContent>
          <p className="text-center">{reposData?.description}</p>
        </CardContent>
        <CardFooter className="d-flex align-items-center justify-content-between">
          <p className="d-flex align-items-center mb-0 gap-2">
            <Star /> {formatNumber(reposData?.stargazers_count || 0)}
          </p>
          <p className="mb-0">
            Language: <strong>{reposData?.language}</strong>
          </p>
          <a
            href={reposData?.html_url}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Abrir ${reposData?.full_name} no GitHub`}
            className="text-decoration-none d-flex align-items-center gap-1"
          >
            <Link aria-hidden /> Link GitHub
          </a>
        </CardFooter>
      </Card>
    </div>
  )
}
