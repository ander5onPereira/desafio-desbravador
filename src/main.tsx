import { StrictMode } from "react"
import { createRoot } from "react-dom/client"

import { RouterProvider } from "react-router-dom"
import { GlobalProvider } from "./contexts/global/globalProvider.tsx"
import { QueryProvider } from "./contexts/reactQuery/queryProvider.tsx"
import { ReposProvider } from "./contexts/repos/reposProvider.tsx"
import { SearchProvider } from "./contexts/search/searchProvider.tsx"
import { ThemeProvider } from "./contexts/theme/themeProvider.tsx"
import { UsersProvider } from "./contexts/users/usersProvider.tsx"
import "./index.css"
import { router } from "./routes.tsx"

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <QueryProvider>
      <ThemeProvider>
        <GlobalProvider>
          <UsersProvider>
            <SearchProvider>
              <ReposProvider>
                <RouterProvider router={router} />
              </ReposProvider>
            </SearchProvider>
          </UsersProvider>
        </GlobalProvider>
      </ThemeProvider>
    </QueryProvider>
  </StrictMode>
)
