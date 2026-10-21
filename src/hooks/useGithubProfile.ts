import { useEffect, useState } from 'react'

export interface GithubProfile {
  publicRepos: number
  followers: number
  avatarUrl: string
}

type State =
  | { status: 'loading' }
  | { status: 'success'; data: GithubProfile }
  | { status: 'error' }

const CACHE_KEY = 'gh-profile-v1'
const CACHE_MS = 60 * 60 * 1000

function readCache(): GithubProfile | null {
  try {
    const cached = sessionStorage.getItem(CACHE_KEY)
    if (!cached) return null
    const { at, data } = JSON.parse(cached) as { at: number; data: GithubProfile }
    return Date.now() - at < CACHE_MS ? data : null
  } catch {
    return null // storage unavailable or malformed
  }
}

/** Live public stats from the GitHub REST API (unauthenticated, cached for an hour per session). */
export function useGithubProfile(username: string): State {
  const [state, setState] = useState<State>(() => {
    const cached = readCache()
    return cached ? { status: 'success', data: cached } : { status: 'loading' }
  })
  const needsFetch = state.status === 'loading'

  useEffect(() => {
    if (!needsFetch) return
    const controller = new AbortController()
    fetch(`https://api.github.com/users/${encodeURIComponent(username)}`, {
      signal: controller.signal,
      headers: { Accept: 'application/vnd.github+json' },
    })
      .then((res) => {
        if (!res.ok) throw new Error(String(res.status))
        return res.json() as Promise<{ public_repos: number; followers: number; avatar_url: string }>
      })
      .then((json) => {
        const data = { publicRepos: json.public_repos, followers: json.followers, avatarUrl: json.avatar_url }
        setState({ status: 'success', data })
        try {
          sessionStorage.setItem(CACHE_KEY, JSON.stringify({ at: Date.now(), data }))
        } catch {
          /* ignore */
        }
      })
      .catch((err: Error) => {
        if (err.name !== 'AbortError') setState({ status: 'error' })
      })

    return () => controller.abort()
  }, [username, needsFetch])

  return state
}
