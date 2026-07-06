import { useState } from 'react'
import { isSupabaseConfigured } from './lib/supabase'
import { AuthProvider, useAuth } from './auth/AuthContext'
import { AuthScreen } from './auth/AuthScreen'
import { DataProvider, useData } from './data/store'
import { ConfigScreen } from './screens/ConfigScreen'
import { Loading } from './screens/Loading'
import { Welcome } from './screens/Welcome'
import App from './App'

function DataGate() {
  const { loading, empty } = useData()
  const [startEmpty, setStartEmpty] = useState(false)
  if (loading) return <Loading />
  if (empty && !startEmpty) return <Welcome onStartEmpty={() => setStartEmpty(true)} />
  return <App />
}

function AuthGate() {
  const { loading, session } = useAuth()
  if (loading) return <Loading />
  if (!session) return <AuthScreen />
  return (
    <DataProvider>
      <DataGate />
    </DataProvider>
  )
}

export default function Root() {
  if (!isSupabaseConfigured) return <ConfigScreen />
  return (
    <AuthProvider>
      <AuthGate />
    </AuthProvider>
  )
}
