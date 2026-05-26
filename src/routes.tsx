import { lazy, Suspense } from "react"
import { createBrowserRouter } from "react-router-dom"

const HomePage = lazy(() => import("./pages/home"))
const DetailsPage = lazy(() => import("./pages/details"))
const UserPage = lazy(() => import("./pages/user"))
export const router = createBrowserRouter([
  {
    path: "/",
    element: (
      <Suspense
        fallback={
          <div className="d-flex align-items-center justify-content-center py-5">
            <span className="spinner-border" role="status" aria-hidden="true" />
          </div>
        }
      >
        <HomePage />
      </Suspense>
    ),
  },
  {
    path: "/user/:username",
    element: (
      <Suspense
        fallback={
          <div className="d-flex align-items-center justify-content-center py-5">
            <span className="spinner-border" role="status" aria-hidden="true" />
          </div>
        }
      >
        <UserPage />
      </Suspense>
    ),
  },
  {
    path: "/:owner/:repo",
    element: (
      <Suspense
        fallback={
          <div className="d-flex align-items-center justify-content-center py-5">
            <span className="spinner-border" role="status" aria-hidden="true" />
          </div>
        }
      >
        <DetailsPage />
      </Suspense>
    ),
  },
])
