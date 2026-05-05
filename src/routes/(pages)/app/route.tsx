import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/(pages)/app')({
  component: App,
})

function App() {
  return <div>Hello "/(pages)/app"!</div>
}
