const users = "/users"
const repos = "/repos"
export const urls = {
  user: `${users}/{{username}}`,
  userRepos: `${users}/{{username}}${repos}`,
  repo: `${repos}/{{fullName}}`,
  searchRepos: `/search/repositories?q=user:{{username}}`,
}
