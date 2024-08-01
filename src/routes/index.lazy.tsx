import { createLazyFileRoute } from '@tanstack/react-router'

function Index() {
    return (
      <div className="content">
              <h1>naftusdev</h1>
              <p>Web developer, software developer</p>
          </div>
    )
  }

export const Route = createLazyFileRoute('/')({
  component: Index,
})
