import { formatNumber } from "@/lib/utils"
import type { GithubRepositoryModel } from "@/services/repos"
import { Star } from "lucide-react"
import { Link } from "react-router-dom"
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from "../ui/card"
interface Props {
  repo: GithubRepositoryModel
}
export function CardGit({ repo }: Props) {
  return (
    <article
      className="col-md-6 col-lg-4 col-12 mb-3"
      key={repo.id}
      aria-labelledby={`repo-${repo.id}`}
    >
      <Link
        to={`/${repo.full_name}`}
        aria-label={`Abrir repositório ${repo.full_name}`}
        title={`Abrir repositório ${repo.full_name}`}
      >
        <Card className="w-100 cursor-pointer shadow-sm" role="group">
          <CardHeader>
            <CardTitle id={`repo-${repo.id}`}>{repo.name}</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-truncate mb-2">{repo.description}</p>
          </CardContent>
          <CardFooter className="d-flex align-items-center justify-content-between">
            <p className="d-flex align-items-center mb-0 gap-2" aria-hidden>
              <Star className="me-1" />{" "}
              {formatNumber(repo?.stargazers_count || 0)}
            </p>
            <span aria-label={`Linguagem: ${repo.language || "Desconhecida"}`}>
              {repo.language || "—"}
            </span>
          </CardFooter>
        </Card>
      </Link>
    </article>
  )
}
