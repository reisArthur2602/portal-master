import { createFileRoute } from '@tanstack/react-router'
import { AuthForm } from './-components/auth-form'

export const Route = createFileRoute('/(pages)/admin/auth')({
  component: Auth,
})

function Auth() {
  return (
    <main className="flex-1 flex items-center justify-center">
      <AuthForm />
    </main>
  )
}
