const KEY = "wagashi-sessions"
const PLANKEY = "wagashi-plans"

export function loadSessions() {
    const text = localStorage.getItem(KEY)
    if (text === null) return []
    return JSON.parse(text)
}

export function saveSessions(sessions) {
    localStorage.setItem(KEY, JSON.stringify(sessions))
}

export function loadPlans() {
    const text = localStorage.getItem(PLANKEY)
    if (text === null) return []
    return JSON.parse(text)
}

export function savePlans(plans) {
    localStorage.setItem(PLANKEY, JSON.stringify(plans))
}