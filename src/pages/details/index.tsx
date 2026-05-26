import { HeaderDetail } from "@/components/header/headerDetail"
import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card"
import { Separator } from "@/components/ui/separator"
import { useReposContext } from "@/hooks/repos/useReposContext"
import { formatNumber } from "@/lib/utils"
import { Link, Loader2, Star } from "lucide-react"
import { useEffect } from "react"
import { useParams } from "react-router-dom"

export default function DetailsPage() {
  const { owner, repo } = useParams()
  const { reposData, handleSetFullName, reposLoading } = useReposContext()
  useEffect(() => {
    handleSetFullName(`${owner}/${repo}`)
  }, [owner, repo])

  if (reposLoading) {
    return (
      <div className="flex h-screen w-full items-center justify-center">
        <Loader2 className="h-5 w-5 animate-spin" />
      </div>
    )
  }
  if (!reposData) {
    return (
      <div className="flex w-full flex-col items-center justify-center gap-2 px-8 md:px-0">
        <HeaderDetail />
        <p className="text-center">Repositório não encontrado.</p>
      </div>
    )
  }

  return (
    <div className="flex w-full flex-col items-center justify-center gap-2 px-8 md:px-0">
      <HeaderDetail title={reposData?.name} />
      <Card className="flex min-h-80 w-2/3 flex-col">
        <CardHeader className="flex flex-col items-center gap-4">
          <h2 className="text-center text-3xl">{reposData?.name}</h2>
        </CardHeader>
        <Separator className="container my-1" />
        <CardContent className="flex-1">
          <p className="text-center text-lg">{reposData?.description}</p>
        </CardContent>
        <CardFooter className="flex items-center justify-between">
          <p className="flex items-center gap-1">
            <Star className="size-4" />{" "}
            {formatNumber(reposData?.stargazers_count || 0)}
          </p>
          <p>
            Language: <strong>{reposData?.language}</strong>
          </p>
          <a
            href={reposData?.html_url}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 hover:text-primary"
          >
            <Link className="size-4" /> Link GitHub
          </a>
        </CardFooter>
      </Card>
    </div>
  )
}
