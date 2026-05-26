import { Loader2, Mail, UsersRound } from "lucide-react"
import { Card } from "../ui/card"
import { formatNumber } from "@/lib/utils"
import { useUsersContext } from "@/hooks/users/useUsersContext"

export function CardUser() {
  const { data, isSearchingUser } = useUsersContext()
  if (isSearchingUser) {
    return <Loader2 className="h-5 w-5 animate-spin" />
  }
  return (
    <Card className="container flex flex-row p-4">
      <div className="flex">
        <img
          referrerPolicy="no-referrer"
          src={data?.avatar_url}
          alt="Avatar"
          className="h-24 w-24 rounded-lg"
        />
      </div>
      <div className="flex flex-col gap-2">
        <h1 className="w-full text-2xl font-medium">
          {data?.name ? `Repositórios ${data.name}` : ""}
        </h1>
        <p>{data?.bio}</p>

        <div className="flex gap-4">
          <p className="flex items-center gap-1">
            <UsersRound className="size-4" />{" "}
            {formatNumber(data?.followers || 0)} seguidores
            {` • ${formatNumber(data?.following || 0)} seguindo`}
          </p>
          <p className="flex items-center gap-1">
            <Mail className="size-4" /> {data?.email || "--"}
          </p>
        </div>
      </div>
    </Card>
  )
}
