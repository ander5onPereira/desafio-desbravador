import { formatNumber } from "@/lib/utils"
import type { GithubRepositoryModel } from "@/services/repos"
import { Star } from "lucide-react"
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
    <div className="col-span-1" key={repo.id}>
      <a href={`/${repo.full_name}`} rel="noopener noreferrer">
        <Card className="w-full cursor-pointer border-2 shadow-lg transition-all hover:border-primary hover:shadow-2xl">
          <CardHeader>
            <CardTitle>{repo.name}</CardTitle>
          </CardHeader>
          <CardContent>{repo.description}</CardContent>
          <CardFooter className="flex items-center justify-between">
            <p className="flex items-center gap-1">
              <Star className="size-4" />{" "}
              {formatNumber(repo?.stargazers_count || 0)}
            </p>
            {repo.language}
          </CardFooter>
        </Card>
      </a>
    </div>
  )
}
