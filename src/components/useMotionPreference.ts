import { useSyncExternalStore } from 'react'

const preference = typeof window === 'undefined' ? null : window.matchMedia('(prefers-reduced-motion: reduce)')

function subscribe(onChange: () => void) {
  preference?.addEventListener('change', onChange)
  return () => preference?.removeEventListener('change', onChange)
}

const snapshot = () => preference?.matches ?? false
const serverSnapshot = () => true

export default function useMotionPreference() {
  return useSyncExternalStore(subscribe, snapshot, serverSnapshot)
}
