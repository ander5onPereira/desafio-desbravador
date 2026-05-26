import { HeaderDetail } from "@/components/header/headerDetail"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Separator } from "@/components/ui/separator"
import { formatNumber } from "@/lib/utils"
import { useUser } from "@/hooks/users/useUser"
import { UsersRound } from "lucide-react"
import { Link, useParams } from "react-router-dom"

export default function UserPage() {
  const { username } = useParams()

  const { data, isLoading, isError } = useUser(username)

  if (isLoading) {
    return (
      <div className="d-flex vh-100 align-items-center justify-content-center w-100">
        <span className="spinner-border" role="status" aria-hidden="true" />
      </div>
    )
  }

  if (isError || !data) {
    return (
      <div className="container py-4 text-center">
        <p>Usuário não encontrado.</p>
        <Link to="/">Voltar ao início</Link>
      </div>
    )
  }

  return (
    <div className="container py-3">
      <HeaderDetail title={data.name || data.login} />
      <Card className="mx-auto mt-4 w-75">
        <CardHeader>
          <CardTitle>{data.name || data.login}</CardTitle>
        </CardHeader>
        <Separator />
        <CardContent>
          <div className="d-flex flex-column gap-3">
            <img
              src={data.avatar_url}
              alt={`Avatar de ${data.login}`}
              className="mx-auto rounded"
              style={{ width: 192, height: 192, objectFit: "cover" }}
            />
            <p>{data.bio}</p>
            <p className="d-flex align-items-center mb-0 gap-2">
              <UsersRound aria-hidden /> {formatNumber(data?.followers || 0)}{" "}
              seguidores
            </p>

            <p className="mb-0">{`${formatNumber(data?.following || 0)} seguindo`}</p>
            <a
              href={data.html_url}
              target="_blank"
              rel="noopener noreferrer"
              className="text-primary"
            >
              Abrir no GitHub
            </a>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
