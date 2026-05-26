import { useGlobalContext } from "@/hooks/global/useGlobalContext"
import { useUsersContext } from "@/hooks/users/useUsersContext"
import { Search } from "lucide-react"
import { Input } from "../ui/input"
import { Button } from "../ui/button"

export function HeaderHome() {
  const { handleSetUserName, userName } = useGlobalContext()
  const { handleSearchUser, isSearchingUser } = useUsersContext()

  function onKeyDown(e: React.KeyboardEvent<HTMLInputElement>) {
    if (e.key === "Enter") {
      handleSearchUser(userName)
    }
  }

  return (
    <header className="container-fluid border-bottom py-2">
      <div className="row align-items-center">
        <div className="col-md-4 d-flex align-items-center col-12">
          <h1 className="h5 m-0">Desafio Desbravador</h1>
        </div>

        <div className="col-md-6 mt-md-0 col-12 mt-2">
          <form
            className="d-flex"
            onSubmit={(e) => {
              e.preventDefault()
              handleSearchUser(userName)
            }}
            role="search"
            aria-label="Buscar usuário"
          >
            <Input
              placeholder="Digite o seu username"
              className="me-2"
              value={userName}
              onChange={(e) => handleSetUserName(e.target.value)}
              onKeyDown={onKeyDown}
            />

            <Button
              type="submit"
              onClick={() => handleSearchUser(userName)}
              disabled={
                isSearchingUser || !userName || userName.trim().length === 0
              }
              className="d-flex align-items-center"
            >
              <Search className="me-1" />{" "}
              {isSearchingUser ? "Buscando..." : "Buscar"}
            </Button>
          </form>
        </div>

        <div className="col-md-2 d-flex justify-content-end mt-md-0 col-12 mt-2"></div>
      </div>
    </header>
  )
}
