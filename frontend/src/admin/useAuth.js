import { useEffect, useState } from 'react'
import { supabase } from '../lib/supabaseClient'

// Hook sederhana untuk mengetahui status login admin.
export function useAuth() {
  const [user, setUser] = useState(undefined) // undefined = masih dicek, null = belum login

  useEffect(() => {
    supabase.auth.getSession().then(({ data }) => setUser(data.session?.user || null))
    const { data: sub } = supabase.auth.onAuthStateChange((_event, session) => {
      setUser(session?.user || null)
    })
    return () => sub.subscription.unsubscribe()
  }, [])

  return user
}
