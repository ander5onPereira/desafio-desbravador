import { api } from "."
import { urls } from "./url"

export interface GithubUserModel {
  login: string
  id: number
  node_id: string
  avatar_url: string
  gravatar_id: string
  url: string
  html_url: string
  followers_url: string
  following_url: string
  gists_url: string
  starred_url: string
  subscriptions_url: string
  organizations_url: string
  repos_url: string
  events_url: string
  received_events_url: string
  type: "User" | "Organization"
  user_view_type: string
  site_admin: boolean
  name: string | null
  company: string | null
  blog: string
  location: string | null
  email: string | null
  hireable: boolean | null
  bio: string | null
  twitter_username: string | null
  public_repos: number
  public_gists: number
  followers: number
  following: number
  created_at: string
  updated_at: string
}
export async function getUser(username: string): Promise<GithubUserModel> {
  try {
    const url = urls.user.replace("{{username}}", String(username))
    const response = await api.get(url)
    return response.data
  } catch {
    throw new Error("Error ao buscar usuário")
  }
}

const usersApi = {
  getUser,
}

export default usersApi
