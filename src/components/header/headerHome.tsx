import { useGlobalContext } from "@/hooks/global/useGlobalContext"
import { useUsersContext } from "@/hooks/users/useUsersContext"
import { Search } from "lucide-react"
import { Input } from "../ui/input"
import { Button } from "../ui/button"
import { ThemeToggle } from "../themeToggle"

export function HeaderHome() {
  const { handleSetUserName, userName } = useGlobalContext()
  const { handleSearchUser } = useUsersContext()

  return (
    <div className="mb-2 flex h-14 w-full items-center justify-between gap-4 border-b border-border px-8">
      <h1 className="text-center text-sm font-medium md:text-2xl">
        Desafio Desbravador
      </h1>
      <div className="w-8xs flex flex-row gap-2">
        <Input
          placeholder="Digite o seu username"
          className="mt-2 w-full"
          value={userName}
          onChange={(e) => handleSetUserName(e.target.value)}
        />

        <Button
          className="mt-2 md:max-w-xs"
          onClick={() => {
            handleSearchUser(userName)
          }}
        >
          <Search /> Buscar
        </Button>
      </div>
      <div>
        <ThemeToggle disableLable={true} />
      </div>
    </div>
  )
}
