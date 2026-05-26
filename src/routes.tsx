import { Loader2 } from "lucide-react"
import { lazy, Suspense } from "react"
import { createBrowserRouter } from "react-router-dom"

const HomePage = lazy(() => import("./pages/home"))
const DetailsPage = lazy(() => import("./pages/details"))
export const router = createBrowserRouter([
  {
    path: "/",
    element: (
      <Suspense
        fallback={
          <div>
            <Loader2 className="h-5 w-5 animate-spin" />
          </div>
        }
      >
        <HomePage />
      </Suspense>
    ),
  },
  {
    path: "/:owner/:repo",
    element: (
      <Suspense
        fallback={
          <div>
            <Loader2 className="h-5 w-5 animate-spin" />
          </div>
        }
      >
        <DetailsPage />
      </Suspense>
    ),
  },
])
