import { useUsersContext } from "@/hooks/users/useUsersContext"
import { formatNumber } from "@/lib/utils"
import { Mail, SquareArrowOutUpRight, UsersRound } from "lucide-react"
import type { JSX } from "react"
import { Link } from "react-router-dom"

export function CardUser(): JSX.Element | null {
  const { data, isSearchingUser } = useUsersContext()

  if (isSearchingUser) {
    return (
      <div
        className="d-flex align-items-center justify-content-center py-2"
        aria-live="polite"
      >
        <span className="spinner-border" role="status" aria-hidden="true" />
        <span className="visually-hidden">Carregando usuário...</span>
      </div>
    )
  }

  if (!data) return null

  const { id, login, avatar_url, name, bio, followers, following, email } = data

  return (
    <article
      className="d-flex align-items-center gap-3 p-3"
      aria-labelledby={`user-${id}`}
    >
      <Link to={`/user/${login}`} aria-label={`Ver usuário ${login}`}>
        <img
          referrerPolicy="no-referrer"
          src={avatar_url}
          alt={`Avatar de ${login}`}
          className="rounded"
          style={{ width: 96, height: 96, objectFit: "cover" }}
          loading="lazy"
        />
      </Link>

      <div className="flex-grow-1">
        <Link
          to={`/user/${login}`}
          aria-label={`Ver usuário ${login}`}
          className="text-decoration-none d-flex align-items-center gap-1"
        >
          <h1 id={`user-${id}`} className="h4 text-dark mb-1">
            {name || login}
          </h1>
          <SquareArrowOutUpRight aria-hidden className="text-muted" />
        </Link>

        {bio && <p className="mb-2">{bio}</p>}

        <div className="d-flex flex-wrap gap-3">
          <p
            className="d-flex align-items-center mb-0 gap-2"
            aria-label={`${followers} seguidores`}
          >
            <UsersRound aria-hidden /> {formatNumber(followers || 0)} seguidores
            • {formatNumber(following || 0)} seguindo
          </p>

          <p className="d-flex align-items-center mb-0 gap-2">
            <Mail aria-hidden /> {email || "--"}
          </p>
        </div>
      </div>
    </article>
  )
}
