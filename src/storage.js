const KEY = "wagashi-sessions"

export function loadSessions() {
    const text = localStorage.getItem(KEY)
    if (text === null) return []
    return JSON.parse(text)
}

export function saveSessions(sessions) {
    localStorage.setItem(KEY, JSON.stringify(sessions))
}